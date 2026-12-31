"""The locked line between the Arcade robot, the voice server and the Mac. Both sides know one secret key. Every message is encrypted (AES-GCM) and numbered, so nobody can read, change or repeat it.
The caller sends "LUMEN1" and 16 random bytes, the other side answers with 16 random bytes. A message: length (4 bytes), then type (1 byte) and data, encrypted, then 16 bytes of proof.
Type 1 = text, words with tabs between them. Type 2 = sound, 16 bit numbers."""
import asyncio, hashlib, hmac, os, struct
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
MAGIC, LARGEST = b'LUMEN1', 1 << 16
def key(secret, use, a, b): return AESGCM(hmac.new(secret, use + a + b, hashlib.sha256).digest()[:16])
class Link:
    def __init__(self, reader, writer): self.r, self.w, self.nin, self.nout = reader, writer, 0, 0
    @classmethod
    async def answer(cls, reader, writer, secret):
        head = await asyncio.wait_for(reader.readexactly(22), 5)
        if head[:6] != MAGIC: raise ValueError('not a Lumen caller')
        mine = os.urandom(16); writer.write(mine); s = cls(reader, writer); s.inn, s.out = key(secret, b'c2s', head[6:], mine), key(secret, b's2c', head[6:], mine); return s
    @classmethod
    async def call(cls, host, port, secret):
        r, w = await asyncio.wait_for(asyncio.open_connection(host, port), 5); mine = os.urandom(16); w.write(MAGIC + mine); other = await asyncio.wait_for(r.readexactly(16), 5); s = cls(r, w); s.out, s.inn = key(secret, b'c2s', mine, other), key(secret, b's2c', mine, other); return s
    async def read(self):
        head = await self.r.readexactly(4); n, = struct.unpack('<I', head)
        if not 1 <= n <= LARGEST: raise ValueError('bad length')
        d = self.inn.decrypt(struct.pack('>IQ', 0, self.nin), await self.r.readexactly(n + 16), head); self.nin += 1; return d[0], d[1:]
    def send(self, kind, data):
        d = bytes([kind]) + data; head = struct.pack('<I', len(d)); self.w.write(head + self.out.encrypt(struct.pack('>IQ', 0, self.nout), d, head)); self.nout += 1
    def say(self, *words): self.send(1, '\t'.join(str(w).replace('\t', ' ').replace('\n', ' ') for w in words).encode())
    async def flush(self): await self.w.drain()
    def close(self): self.w.close()
