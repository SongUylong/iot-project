/* checks panel.h on the Mac with a pretend screen that behaves like the real one: c++ -O2 -o /tmp/pt panel_test.cpp && /tmp/pt picture.rgb out.ppm */
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
constexpr int W = 320, H = 240; static uint16_t fb[W * H], old_[W * H], glass[320][240]; static int cx0, cy0, cx1, cy1, cx, cy, bad = 0; static long count = 0;
static void panelWindow(int a, int b, int c, int d) { if (a < 0 || c > 239 || b < 0 || d > 319 || a > c || b > d) bad++; cx0 = cx = a; cy0 = cy = b; cx1 = c; cy1 = d; }
static void panelSend(const uint16_t *p, int n) { for (; n--; p++) { glass[cy][cx] = *p; count++; if (++cx > cx1) { cx = cx0; if (++cy > cy1) cy = cy0; } } }
static void panelEnd() { if (cx != cx0 || cy != cy0) bad++; }
#include "../panel.h"
static uint16_t sw(uint16_t c) { return c >> 11 | (c & 0x07E0) | c << 11; }
static int wrong() { int e = 0; for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) e += sw(flip ? glass[319 - x][y] : glass[x][239 - y]) != fb[y * W + x] || old_[y * W + x] != fb[y * W + x]; return e; }
int main(int n, char **v) {
  FILE *f = fopen(v[1], "rb"); if (!f || fread(fb, 2, W * H, f) != W * H) return 2; fclose(f); int fails = 0;
  for (int t = 0; t < 2; t++) { flip = t; push(0, 0, W - 1, H - 1); int e = wrong(); printf("turned %d: whole picture, %d wrong dots\n", t, e); fails += e; for (int i = 0; i < 3000; i++) { int a = rand() % W, b = rand() % H, c = a + rand() % (W - a), d = b + rand() % (H - b); a &= ~1; c |= 1; for (int k = 0; k < 40; k++) fb[(b + rand() % (d - b + 1)) * W + a + rand() % (c - a + 1)] = rand(); push(a, b, c, d); } e = wrong(); printf("turned %d: 3000 random parts, %d wrong dots\n", t, e); fails += e; }
  f = fopen(v[1], "rb"); fread(fb, 2, W * H, f); fclose(f); flip = false; push(0, 0, W - 1, H - 1); f = fopen(v[2], "wb"); fprintf(f, "P6 240 320 255\n"); for (int y = 0; y < 320; y++) for (int x = 0; x < 240; x++) { uint16_t c = sw(glass[y][x]); fputc((c >> 11) * 255 / 31, f); fputc((c >> 5 & 63) * 255 / 63, f); fputc((c & 31) * 255 / 31, f); } fclose(f); printf("windows outside the screen: %d\n", bad); return fails || bad;
}
