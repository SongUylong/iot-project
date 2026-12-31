"""The voice server of the Arcade robot: hears what you say, asks Claude (brain.py), and speaks the answer sentence by sentence. Everything runs on the processor of the home server. No sound and no words are saved.
Settings in the environment: ARCADE_KEY (secret of the robot, hex), BRAIN_URL, BRAIN_KEY, ARCADE_VOICE (a name from VOICES)."""
import asyncio, json, os, re, time, unicodedata
from concurrent.futures import ThreadPoolExecutor
import aiohttp, numpy as np, sherpa_onnx as so
from link import Link
M = os.environ.get('MODELS', '/opt/arcade-voice/models/'); SECRET = bytes.fromhex(os.environ['ARCADE_KEY']); BRAIN, BKEY = os.environ['BRAIN_URL'], os.environ['BRAIN_KEY']; PORT = int(os.environ.get('PORT', '4270')); OUT = 24000; T = int(os.environ.get('THREADS', '4'))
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
END = re.compile(r'(?<=[.!?])\s+|(?<=[.!?]["\'])\s+')
def when(at):
    """2027-01-01T18:00 -> Friday 1 Jan, 18:00"""
    try: t = time.strptime(at[:16], '%Y-%m-%dT%H:%M'); return time.strftime('%A ', t) + str(t.tm_mday) + time.strftime(' %b, %H:%M', t)
    except ValueError: return at
class Robot:
    def __init__(self, link, http): self.l, self.http, self.rec, self.job, self.voice, self.wish, self.day = link, http, bytearray(), None, os.environ.get('ARCADE_VOICE', 'bella'), None, None
    def brain(self, how, path, **k): return self.http.request(how, BRAIN + path, headers={'Authorization': 'Bearer ' + BKEY}, **k)
    async def sound(self, text, voice=None):
        b = await asyncio.get_running_loop().run_in_executor(two, speak, text, voice or self.voice)
        for i in range(0, len(b), 1920): self.l.send(2, b[i:i + 1920])
        await self.l.flush()
    async def talk(self, pcm):
        t = time.time(); said = await asyncio.get_running_loop().run_in_executor(one, hear, pcm); t1 = time.time()
        if len(re.sub(r'\W', '', said)) < 2: self.l.say('sorry', 'I did not hear you'); self.l.say('end'); return
        self.l.say('heard', plain(said)); await self.l.flush(); q, first, wish = asyncio.Queue(), 0, None
        async def mouth_():
            nonlocal first
            while (s := await q.get()) is not None:
                self.l.say('say', plain(s)); await self.sound(s); first = first or time.time()
        m = asyncio.create_task(mouth_())
        try:
            buf, begun = '', False
            async with self.brain('POST', '/talk', json={'text': said}, timeout=aiohttp.ClientTimeout(total=90)) as r:
                async for line in r.content:
                    d = json.loads(line); buf += d.get('t', ''); wish = d.get('action') or wish
                    if d.get('error'): raise RuntimeError('brain')
                    parts = END.split(buf)
                    if not first and q.empty() and not begun and len(parts) == 1 and (c := re.match(r'(.{11,70}?[,;:])\s+(?=\S)', buf)): parts = [c[1], buf[c.end():]]   # speak the first half of a long first sentence already
                    begun = begun or len(parts) > 1
                    for s in parts[:-1]:
                        if s.strip(): q.put_nowait(s.strip())
                    buf = parts[-1]
            if buf.strip(): q.put_nowait(buf.strip())
            q.put_nowait(None); await m
        except asyncio.CancelledError: m.cancel(); raise
        except Exception as e: print('talk:', type(e).__name__, flush=True); m.cancel(); self.l.say('sorry', 'My brain does not answer'); wish = None
        if wish: self.wish = wish; self.l.say('ask', wish['do'], plain(wish['title'], 60), when(wish['at']) if wish['at'] else 'no date')
        self.l.say('end'); await self.l.flush(); print(f'heard {len(pcm) / 32000:.1f} s of speech in {t1 - t:.2f} s, first sound after {(first or time.time()) - t:.2f} s', flush=True)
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
    async def live(self):
        async def often():
            while True: await self.today(); await asyncio.sleep(60)
        tick = asyncio.create_task(often()); self.l.say('ready', self.voice)
        try:
            while True:
                kind, b = await asyncio.wait_for(self.l.read(), 90)
                if kind == 2:
                    if len(self.rec) < 16000 * 2 * 60: self.rec += b
                    continue
                w = b.decode('utf8', 'replace').split('\t')
                if w[0] == 'talk' and w[1] == 'start': self.stop(); self.rec = bytearray(); self.wish = None
                elif w[0] == 'talk' and w[1] == 'end': self.stop(); self.job = asyncio.create_task(self.talk(bytes(self.rec))); self.rec = bytearray()
                elif w[0] == 'stop': self.stop(); self.l.say('end')
                elif w[0] in ('yes', 'no'): self.stop(); self.job = asyncio.create_task(self.answer(w[0] == 'yes'))
                elif w[0] == 'voice' and w[1] in VOICES: self.voice = w[1]
                elif w[0] == 'sample' and w[1] in VOICES: self.stop(); self.job = asyncio.create_task(self.sample(w[1]))
                elif w[0] == 'ping': self.l.say('pong')
        finally: tick.cancel(); self.stop()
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
