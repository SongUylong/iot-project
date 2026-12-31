/* The drawing engine. A page is drawn again for every picture, but nothing is painted yet: each call only adds one line to a list.
   Then the screen is seen as 20 x 15 squares of 16 x 16 dots. Every square gets a number made from all lines that touch it.
   Only squares whose number changed are painted, in fast memory, already turned and in the colour order of the screen (see screen.h). */
#pragma once
#pragma GCC optimize("O3")
#include <Arduino.h>
#include "art.h"
constexpr int W = 320, H = 240, TS = 16, NX = W / TS, NY = H / TS;
/* 16 bit colours, blue first: that is how this screen reads them */
constexpr uint16_t rgb(uint32_t c) { return (c << 8 & 0xF800) | (c >> 5 & 0x07E0) | (c >> 19 & 0x1F); }
constexpr uint16_t BG = rgb(0x120c27), BOX = rgb(0x0d0821), FG = rgb(0xf4efff), MUT = rgb(0xa593e8), VIO = rgb(0x6b4fd8), GOLD = rgb(0xffc857), LAV = rgb(0xb9a6ff), PINK = rgb(0xff7ac6), CYAN = rgb(0x5ee6ff), GREEN = rgb(0x7cf29a), ROSE = rgb(0xff5d73), DARK = rgb(0x1a1236), DIM = rgb(0x3a2f66);
/* k = 0 to 32: how much of b */
static inline uint16_t blend(uint16_t a, uint16_t b, uint32_t k) { uint32_t x = (a | uint32_t(a) << 16) & 0x07E0F81F, y = (b | uint32_t(b) << 16) & 0x07E0F81F; x = (x + ((y - x) * k >> 5)) & 0x07E0F81F; return x | x >> 16; }
static const uint8_t K15[16] = {0, 2, 4, 6, 9, 11, 13, 15, 17, 19, 21, 23, 26, 28, 30, 32}; static inline uint16_t mix(uint16_t a, uint16_t b, int k) { return blend(a, b, K15[constrain(k, 0, 15)]); }

enum Op : uint8_t { PANEL, FILL, SKY, TEXT, SPRITE, DISC, QR };
struct Cmd { uint8_t op, k, n, u; int16_t x, y, w, h; uint16_t c, c2; float r, r0; const void *p, *q; };
static Cmd cmds[720]; static int nCmd = 0; static char pool[6000]; static int nPool = 0; static uint32_t sums[NX * NY], sent_[NX * NY]; static bool fresh = true; static int lost = 0;
static inline uint32_t stir(uint32_t h, uint32_t v) { h ^= v; h *= 0x9E3779B1; return h ^ h >> 15; }
static void add(const Cmd &c, uint32_t extra = 0) {
  int x0 = max<int>(c.x, 0), y0 = max<int>(c.y, 0), x1 = min(c.x + c.w, W), y1 = min(c.y + c.h, H); if (x0 >= x1 || y0 >= y1) return; if (nCmd >= int(sizeof cmds / sizeof *cmds)) { lost++; return; } cmds[nCmd++] = c;
  uint32_t v; uint32_t h = stir(c.op | c.k << 8 | c.n << 16 | uint32_t(c.u) << 24, uint16_t(c.x) | uint32_t(uint16_t(c.y)) << 16); h = stir(h, uint16_t(c.w) | uint32_t(uint16_t(c.h)) << 16); h = stir(h, c.c | uint32_t(c.c2) << 16); memcpy(&v, &c.r, 4); h = stir(h, v); memcpy(&v, &c.r0, 4); h = stir(h, v); h = stir(h, uint32_t(uintptr_t(c.p))); h = stir(h, extra);
  for (int j = y0 / TS; j <= (y1 - 1) / TS; j++) for (int i = x0 / TS; i <= (x1 - 1) / TS; i++) sums[j * NX + i] = stir(sums[j * NX + i], h);
}
static void frameStart() { nCmd = nPool = 0; memset(sums, 0, sizeof sums); }

/* ---------- what a page can draw ---------- */
static void sky(int dim) { add({SKY, K15[dim], 0, 0, 0, 0, W, H, BG, 0, 0, 0, nullptr, nullptr}); }
static void rect(int x, int y, int w, int h, uint16_t c) { add({FILL, 32, 0, 0, int16_t(x), int16_t(y), int16_t(w), int16_t(h), c, 0, 0, 0, nullptr, nullptr}); }
static void shade(int x, int y, int w, int h, uint16_t c, int k) { if (k > 0) add({FILL, K15[min(k, 15)], 0, 0, int16_t(x), int16_t(y), int16_t(w), int16_t(h), c, 0, 0, 0, nullptr, nullptr}); }
/* a box with fine cut corners and a line around it */
static void panel(int x, int y, int w, int h, uint16_t fill, uint16_t line) { add({PANEL, 0, 0, 0, int16_t(x), int16_t(y), int16_t(w), int16_t(h), fill, line, 0, 0, nullptr, nullptr}); }
static void disc(float cx, float cy, float r, uint16_t c, float r0 = 0, int k = 15) { int x = floorf(cx - r - 1), y = floorf(cy - r - 1), d = ceilf(2 * r + 3); uint32_t e = uint32_t(int(cx * 16)) << 16 ^ uint32_t(int(cy * 16)); Cmd q{DISC, K15[k], 0, 0, int16_t(x), int16_t(y), int16_t(d), int16_t(d), c, 0, r, r0, nullptr, nullptr}; float f[2] = {cx, cy}; static_assert(sizeof(float) == 4); if (nPool + 12 > int(sizeof pool)) { lost++; return; } nPool = (nPool + 3) & ~3; memcpy(pool + nPool, f, 8); q.q = pool + nPool; nPool += 8; add(q, e); }
static int textW(const Font &f, const String &s) { int w = 0; for (char c : s) w += f.g[(c < 32 || c > 126 ? '?' : c) - 32].adv; return w; }
static int text(const Font &f, int x, int y, const String &s, uint16_t c) { int n = s.length(), w = textW(f, s); if (!n) return x; if (nPool + n + 1 > int(sizeof pool)) { lost++; return x + w; } char *t = pool + nPool; memcpy(t, s.c_str(), n + 1); nPool += n + 1; uint32_t e = 7; for (int i = 0; i < n; i++) e = stir(e, t[i]); add({TEXT, 0, 0, 0, int16_t(x - 2), int16_t(y), int16_t(w + 5), f.h, c, 0, 0, 0, &f, t}, e); return x + w; }
static void mid(const Font &f, int cx, int y, const String &s, uint16_t c) { text(f, cx - textW(f, s) / 2, y, s, c); }
static void right(const Font &f, int x, int y, const String &s, uint16_t c) { text(f, x - textW(f, s), y, s, c); }
/* a picture from text: every # is a square of u dots. soft = with light on top and shadow below */
static void sprite(const char *const *rows, int n, int x, int y, int u, uint16_t c, bool soft = false) { add({SPRITE, soft, uint8_t(n), uint8_t(u), int16_t(x), int16_t(y), int16_t(strlen(rows[0]) * u), int16_t(n * u), c, 0, 0, 0, rows, nullptr}); }
static void qrCode(const uint8_t *m, int n, int x, int y, int u, uint32_t version) { add({QR, 0, uint8_t(n), uint8_t(u), int16_t(x), int16_t(y), int16_t(n * u), int16_t(n * u), 0, 0, 0, 0, m, nullptr}, version); }

/* ---------- painting one part. sx and sy say how far the next dot to the right and below is, so the turned screen needs no extra step ---------- */
struct Part { int x, y, w, h, sx, sy; uint16_t *o; uint16_t *at(int X, int Y) const { return o + (X - x) * sx + (Y - y) * sy; } };
static void paint(const Part &t) {
  for (int i = 0; i < nCmd; i++) { const Cmd &c = cmds[i]; const int x0 = max<int>(c.x, t.x), x1 = min(c.x + c.w, t.x + t.w), y0 = max<int>(c.y, t.y), y1 = min(c.y + c.h, t.y + t.h); if (x0 >= x1 || y0 >= y1) continue; const int n = y1 - y0, sy = t.sy;
    switch (c.op) {
      case PANEL: { static const uint8_t IN[5] = {4, 2, 1, 1, 0}; const uint16_t half = blend(c.c2, c.c, 18), li = blend(c.c, FG, 3); for (int x = x0; x < x1; x++) { const int d = min(x - c.x, c.x + c.w - 1 - x), in = IN[min(d, 4)]; uint16_t *p = t.at(x, y0); for (int y = y0; y < y1; y++, p += sy) { const int e = min(y - c.y, c.y + c.h - 1 - y), m = min(e - in, d - IN[min(e, 4)]); if (m < 0) continue; *p = m == 0 ? c.c2 : m == 1 ? half : m == 2 && y - c.y < 6 ? li : c.c; } } break; }
      case FILL: for (int x = x0; x < x1; x++) { uint16_t *p = t.at(x, y0); if (c.k >= 32) for (int k = n; k--; p += sy) *p = c.c; else for (int k = n; k--; p += sy) *p = blend(*p, c.c, c.k); } break;
      case SKY: for (int x = x0; x < x1; x++) { uint16_t *p = t.at(x, y0); const uint16_t *s = WORLD + x * H + y0; if (!c.k) for (int k = n; k--; p += sy) *p = *s++; else for (int k = n; k--; p += sy) *p = blend(*s++, c.c, c.k); } break;
      case TEXT: { const Font &f = *(const Font *)c.p; int x = c.x + 2; for (const char *s = (const char *)c.q; *s; s++) { const Glyph &g = f.g[(*s < 32 || *s > 126 ? '?' : *s) - 32]; const int gx = x + g.x, a = max(gx, x0), b = min(gx + g.w, x1); if (a < b) { const uint8_t *d = f.d + g.at; for (int yy = y0; yy < y1; yy++) { const uint8_t *r = d + (yy - c.y) * (g.w / 2); uint16_t *p = t.at(a, yy); for (int xx = a; xx < b; xx++, p += t.sx) { const int q = xx - gx; const uint8_t v = q & 1 ? r[q >> 1] & 15 : r[q >> 1] >> 4; if (v == 15) *p = c.c; else if (v) *p = blend(*p, c.c, K15[v]); } } } x += g.adv; if (x > x1 + 40) break; } break; }
      case SPRITE: { const char *const *rows = (const char *const *)c.p; const int u = c.u, m = c.w / u; auto on = [&](int i, int j) { return i >= 0 && i < m && j >= 0 && j < c.n && rows[j][i] == '#'; }; const int e = max(1, u / 7), cut = u / 3; const uint16_t li = blend(c.c, FG, 13), da = blend(c.c, DARK, 11); for (int x = x0; x < x1; x++) { const int i = (x - c.x) / u, fx = (x - c.x) % u; uint16_t *p = t.at(x, y0); for (int y = y0; y < y1; y++, p += sy) { const int j = (y - c.y) / u; if (rows[j][i] != '#') continue; const int fy = (y - c.y) % u, bx = u - 1 - fx, by = u - 1 - fy; if (cut) { const bool L = !on(i - 1, j), R = !on(i + 1, j); if (!on(i, j - 1) && ((L && fx + fy < cut) || (R && bx + fy < cut))) continue; if (!on(i, j + 1) && ((L && fx + by < cut) || (R && bx + by < cut))) continue; } if (!c.k) { *p = c.c; continue; } const bool up = fy < e && !on(i, j - 1), dn = by < e && !on(i, j + 1), l = fx < e && !on(i - 1, j), r = bx < e && !on(i + 1, j); *p = up || (l && !dn) ? li : dn || r ? da : c.c; } } break; }
      case DISC: { const float *f = (const float *)c.q; const float r2 = (c.r + 1) * (c.r + 1), in = c.r0 > 1 ? (c.r0 - 1) * (c.r0 - 1) : -1; for (int x = x0; x < x1; x++) { const float dx = x + .5f - f[0]; uint16_t *p = t.at(x, y0); for (int y = y0; y < y1; y++, p += sy) { const float dy = y + .5f - f[1], q = dx * dx + dy * dy; if (q > r2 || q < in) continue; const float d = sqrtf(q); float a = min(1.f, c.r - d + .5f); if (c.r0 > 0) a = min(a, d - c.r0 + .5f); if (a > 0) *p = blend(*p, c.c, uint32_t(a * c.k + .5f)); } } break; }
      case QR: { const uint8_t *m = (const uint8_t *)c.p; for (int x = x0; x < x1; x++) { uint16_t *p = t.at(x, y0); for (int y = y0; y < y1; y++, p += sy) if (m[(y - c.y) / c.u * c.n + (x - c.x) / c.u]) *p = 0; } break; }
    } }
}
