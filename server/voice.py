"""The voice server of the Arcade robot: hears what you say, asks Claude (brain.py), shows the words at once, and speaks them piece by piece. Everything runs on the processor of the home server. No sound and no words are saved.
Settings in the environment: ARCADE_KEY (secret of the robot, hex), BRAIN_URL, BRAIN_KEY, ARCADE_VOICE (a name from VOICES)."""
import asyncio, json, os, re, time, unicodedata
from concurrent.futures import ThreadPoolExecutor
import aiohttp, numpy as np, sherpa_onnx as so
from link import Link
M = os.environ.get('MODELS', '/opt/arcade-voice/models/'); SECRET = bytes.fromhex(os.environ['ARCADE_KEY']); BRAIN, BKEY = os.environ['BRAIN_URL'], os.environ['BRAIN_KEY']; PORT = int(os.environ.get('PORT', '4270')); OUT = 24000; T = int(os.environ.get('THREADS', '6'))
VOICES = {'bella': 1, 'nicole': 2, 'michael': 6, 'emma': 7}   # numbers of the Kokoro voices
P, K = M + 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/', M + 'kokoro-en-v0_19/'
ears = so.OfflineRecognizer.from_transducer(encoder=P + 'encoder.int8.onnx', decoder=P + 'decoder.int8.onnx', joiner=P + 'joiner.int8.onnx', tokens=P + 'tokens.txt', num_threads=T, model_type='nemo_transducer')
mouth = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=K + 'model.onnx', voices=K + 'voices.bin', tokens=K + 'tokens.txt', data_dir=K + 'espeak-ng-data'), num_threads=T)))
one, two = ThreadPoolExecutor(1), ThreadPoolExecutor(1)
def plain(s, n=400):
    s = str(s).translate(str.maketrans({'\u2019': "'", '\u2018': "'", '\u201c': '"', '\u201d': '"', '\u2013': '-', '\u2014': '-', '\u2026': '...'})); a = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().strip()
    return (a if len(a) >= len(s.strip()) * .6 else 'Not in English: ' + a if len(a) > 3 else '(not in English)')[:n]
def hear(pcm):
    x = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768; top = float(np.abs(x).max()) if len(x) else 0
    if len(x) < 4800 or top < .004: return ''
    x = x - x.mean(); x *= min(12, .6 / top); s = ears.create_stream(); s.accept_waveform(16000, np.concatenate([np.zeros(3200, np.float32), x, np.zeros(4800, np.float32)])); ears.decode_stream(s); return s.result.text.strip()
def speak(text, voice):
    a = mouth.generate(text, sid=VOICES.get(voice, 1), speed=1.12); x = np.array(a.samples, np.float32)
    if a.sample_rate != OUT: x = np.interp(np.arange(int(len(x) * OUT / a.sample_rate)) * a.sample_rate / OUT, np.arange(len(x)), x)
    top = float(np.abs(x).max()) if len(x) else 0; loud = np.where(np.abs(x) > .012)[0]; x = x[max(0, loud[0] - 480):loud[-1] + 1900] if len(loud) else x[:0]; return (np.clip(x * min(3, .82 / max(top, .05)), -1, 1) * 32000).astype('<i2').tobytes()
OPENERS = ['Okay.', 'Sure.', 'Let me see.', 'Good question.', 'Of course.', 'Right.', 'Here you go.', 'Got it.']; ready = {}   # sound of the openers, made before it is needed
def say_(text, voice):
    s = ready.get((text, voice)) or speak(text, voice)
    if text in OPENERS: ready[text, voice] = s
    return s
CHARS = str.maketrans({'\u2019': "'", '\u2018': "'", '\u201c': '"', '\u201d': '"', '\u2013': '-', '\u2014': '-', '\u2022': '-', '\u2026': '...', '*': '', '`': '', '#': '', '\t': ' ', '\r': ''})
def grow(shown, more):
    """adds words to the text on the screen: letters the robot has, no double spaces, no empty lines"""
    for c in unicodedata.normalize('NFKD', more.translate(CHARS)).encode('ascii', 'ignore').decode():
        if c in ' \n':
            if not shown or shown[-1] == '\n' or (c == ' ' and shown[-1] == ' '): continue
        shown += c
    return shown
SHORT = re.compile(r'(?:\b(?:[ap]\.m|e\.g|i\.e|mr|mrs|ms|dr|vs|st|no)|\b[A-Z])\.$', re.I)
def piece(s, soon):
    """how many letters of s to say next, 0 = wait for more words. soon = nothing is spoken yet, so take a short part"""
    end = 0
    for m in re.finditer(r'\n|[.!?]["\')]?(?=\s)\n?', s):
        if m[0][-1] == '\n' or not SHORT.search(s[:m.start() + 1]): end = m.end(); break
    if soon and (end > 40 or not end):
        m = re.match(r'[^\n]{12,48}?[,;:](?=\s)', s) or re.match(r'[^\n]{16,48}?(?=\s(?:and|but|because|so|when|where|who|which|while|that|with|from|if|until|after|before)\s)', s)
        if m: return m.end()
    return end
class Ear:
    """writes down what you say while you still speak: at every little pause it reads all so far. When nothing was said after the last pause, the words are ready at once"""
    F = 320
    def __init__(self): self.b, self.e, self.base, self.done, self.job, self.upto, self.long = bytearray(), [], 0, '', None, 0, False
    def line(self):
        e = np.array(self.e[self.base // (2 * self.F):], np.float32); lo, hi = np.percentile(e, 15), np.percentile(e, 95); return lo + .16 * (hi - lo), hi > 4 * lo and hi > 25
    def add(self, d):
        if len(self.b) > 32000 * 60: return
        self.b += d
        while (len(self.e) + 1) * 2 * self.F <= len(self.b): x = np.frombuffer(bytes(self.b[len(self.e) * 2 * self.F:(len(self.e) + 1) * 2 * self.F]), np.int16).astype(np.float32); self.e.append(float(np.sqrt((np.diff(x) ** 2).mean())))
        if self.job and self.job.done() and self.long and not self.job.cancelled(): self.done = (self.done + ' ' + self.job.result()).strip(); self.base, self.job, self.long = self.upto, None, False
        n = len(self.e); first = self.base // (2 * self.F)
        if n - first < 40 or (self.job and not self.job.done()): return
        top, clear = self.line()
        if clear and max(self.e[-11:]) < top and max(self.e[max(first, self.upto // (2 * self.F)):]) > top:
            self.upto = n * 2 * self.F; self.long = self.upto - self.base > 32000 * 7 and max(self.e[-22:]) < top; self.job = asyncio.get_running_loop().run_in_executor(one, hear, bytes(self.b[self.base:self.upto]))
    async def words(self):
        """all words, and if they were ready before you let go"""
        if self.job:
            rest = self.e[self.upto // (2 * self.F):-3]; top, clear = self.line()
            if clear and (not rest or max(rest) < top): return (self.done + ' ' + await self.job).strip(), True
        return (self.done + ' ' + await asyncio.get_running_loop().run_in_executor(one, hear, bytes(self.b[self.base:]))).strip(), False
def when(at):
    """2027-01-01T18:00 -> Friday 1 Jan, 18:00"""
    try: t = time.strptime(at[:16], '%Y-%m-%dT%H:%M'); return time.strftime('%A ', t) + str(t.tm_mday) + time.strftime(' %b, %H:%M', t)
    except ValueError: return at
class Robot:
    def __init__(self, link, http): self.l, self.http, self.ear, self.job, self.mouth, self.voice, self.wish, self.day, self.until = link, http, Ear(), None, None, os.environ.get('ARCADE_VOICE', 'bella'), None, None, 0
    def brain(self, how, path, **k): return self.http.request(how, BRAIN + path, headers={'Authorization': 'Bearer ' + BKEY}, **k)
    async def sound(self, text, voice=None, a=0, b=0):
        s = await asyncio.get_running_loop().run_in_executor(two, say_, text, voice or self.voice)
        if self.until - time.time() > 25: await asyncio.sleep(self.until - time.time() - 25)   # the robot keeps 40 seconds
        if b: self.l.say('mark', a, b, len(s) // 2)   # these letters belong to the sound that comes now
        for i in range(0, len(s), 1920): self.l.send(2, s[i:i + 1920])
        self.until = max(self.until, time.time()) + len(s) / 2 / OUT; await self.l.flush()
    async def talk(self, ear):
        """words go to the screen as soon as Claude writes them. The voice follows, piece by piece, and tells which letters it says"""
        t = time.time(); said, early = await ear.words(); t1 = time.time(); self.until = 0
        if len(re.sub(r'\W', '', said)) < 2: self.l.say('sorry', 'I did not hear you'); self.l.say('end'); return
        self.l.say('heard', plain(said)); await self.l.flush(); q, seen, first, wish, shown, at, n = asyncio.Queue(), 0, 0, None, '', 0, 0
        async def mouth_():
            nonlocal first
            while (x := await q.get()) is not None:
                w = shown[x[0]:x[1]].strip().removeprefix('- ').strip()
                if re.search(r'\w', w): await self.sound(w, None, *x); first = first or time.time()
        self.mouth = m = asyncio.create_task(mouth_())
        try:
            async with self.brain('POST', '/talk', json={'text': said}, timeout=aiohttp.ClientTimeout(total=90)) as r:
                async for line in r.content:
                    d = json.loads(line); wish = d.get('action') or wish
                    if d.get('error'): raise RuntimeError('brain')
                    if d.get('t'):
                        old = len(shown); shown = grow(shown, d['t'])
                        if len(shown) > old: self.l.send(1, b'txt\t' + shown[old:].encode()); await self.l.flush(); seen = seen or time.time()
                    while k := piece(shown[at:], n < 2): q.put_nowait((at, at + k)); at += k; n += 1
            if shown[at:].strip(): q.put_nowait((at, len(shown)))
            q.put_nowait(None); await asyncio.wait([m])
            if not m.cancelled() and m.exception(): raise m.exception()
        except asyncio.CancelledError: m.cancel(); raise
        except Exception as e: print('talk:', type(e).__name__, flush=True); m.cancel(); self.l.say('sorry', 'My brain does not answer'); wish = None
        if wish: self.wish = wish; self.l.say('ask', wish['do'], plain(wish['title'], 60), when(wish['at']) if wish['at'] else 'no date')
        self.l.say('end'); await self.l.flush(); f = lambda x: f'{x - t:.2f} s' if x else 'never'; print(f'{len(ear.b) / 32000:.1f} s of speech, written down after {f(t1)}{" (while you spoke)" if early else ""}, first words {f(seen)}, first sound {f(first)}, {len(shown)} letters', flush=True)
    async def answer(self, yes):
        w, self.wish = self.wish, None
        if not w or not yes: self.l.say('saved', 'no'); return await self.l.flush()
        try:
            async with self.brain('POST', '/add', json=w, timeout=aiohttp.ClientTimeout(total=20)) as r: ok = r.status == 200
        except Exception: ok = False
        self.l.say('saved', 'yes' if ok else 'error'); await self.sound('Done. It is saved.' if ok else 'Sorry, I could not save it.'); self.l.say('end'); await self.l.flush(); self.day = None; await self.today()
    async def today(self):
        try:
            async with self.brain('GET', '/day', timeout=aiohttp.ClientTimeout(total=15)) as r: d = await r.json()
        except Exception: return
        n = d.get('next'); new = (n['at'][11:16] if n else '', plain(n['title'], 40) if n else '', d.get('due', 0))
        if new != self.day: self.day = new; self.l.say('day', *new); await self.l.flush()
    def stop(self):
        if self.job and not self.job.done(): self.job.cancel()
    def hush(self):
        """blue: only the voice stops, the words stay and the rest of them still comes"""
        if self.mouth and not self.mouth.done(): self.mouth.cancel()
        elif self.job and not self.job.done() and (not self.mouth or self.mouth.done()): self.job.cancel()
    async def live(self):
        async def often():
            while True: await self.today(); await asyncio.sleep(60)
        async def openers():
            for x in OPENERS:
                while self.job and not self.job.done(): await asyncio.sleep(.5)
                await asyncio.get_running_loop().run_in_executor(two, say_, x, self.voice)
        tick, warm = asyncio.create_task(often()), asyncio.create_task(openers()); self.l.say('ready', self.voice)
        try:
            while True:
                kind, b = await asyncio.wait_for(self.l.read(), 90)
                if kind == 2:
                    self.ear.add(b)
                    continue
                w = b.decode('utf8', 'replace').split('\t')
                if w[0] == 'talk' and w[1] == 'start': self.stop(); self.ear = Ear(); self.wish = None
                elif w[0] == 'talk' and w[1] == 'end': self.stop(); self.job = asyncio.create_task(self.talk(self.ear))
                elif w[0] == 'stop': self.hush(); self.l.say('end')
                elif w[0] in ('yes', 'no'): self.stop(); self.job = asyncio.create_task(self.answer(w[0] == 'yes'))
                elif w[0] == 'voice' and w[1] in VOICES:
                    if w[1] != self.voice: self.voice = w[1]; warm.cancel(); warm = asyncio.create_task(openers())
                elif w[0] == 'sample' and w[1] in VOICES: self.stop(); self.job = asyncio.create_task(self.sample(w[1]))
                elif w[0] == 'ping': self.l.say('pong')
        finally: tick.cancel(); warm.cancel(); self.stop()
    async def sample(self, v): await self.sound(f"Hello {os.environ.get('ARCADE_OWNER', 'friend')}, I am Lumen. Shall we play?", v); self.l.say('end'); await self.l.flush()
async def main():
    speak('Ready.', 'bella')
    async with aiohttp.ClientSession() as http:
        async def come(r, w):
            who = w.get_extra_info('peername')[0]
            try: link = await Link.answer(r, w, SECRET); print('robot connected', flush=True); await Robot(link, http).live()
            except (asyncio.IncompleteReadError, asyncio.TimeoutError, ConnectionError): pass
            except Exception as e: print('closed', who, type(e).__name__, flush=True)
            finally: w.close(); print('robot left', flush=True)
        s = await asyncio.start_server(come, '0.0.0.0', PORT); print('ready on', PORT, flush=True); await s.serve_forever()
if __name__ == '__main__': asyncio.run(main())
