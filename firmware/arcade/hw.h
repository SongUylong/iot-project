/* Everything the program needs from the parts: screen, touch, buttons, knob, light bar, microphone, speaker. Pins as in arcade-wires/source/wiring.js */
#pragma once
#include <Arduino.h>
#include <SPI.h>
#include <ESP_I2S.h>
#include <Preferences.h>
#include <algorithm>
#include "art.h"
enum { TFT_SCK = 21, TFT_SDI = 47, TFT_CS = 41, TFT_DC = 40, TFT_RST = 39, TFT_LED = 42, T_CS = 14, T_DO = 13, T_IRQ = 12, MIC_WS = 4, MIC_SCK = 5, MIC_SD = 6, AMP_DIN = 7, AMP_BCLK = 15, AMP_LRC = 16, BTN_RED = 38, BTN_BLUE = 17, KN_CLK = 1, KN_DT = 2, KN_SW = 8, BAR = 18 };

/* ---------- colours of the Arcade design ---------- */
constexpr uint16_t rgb(uint32_t c) { return (c >> 8 & 0xF800) | (c >> 5 & 0x07E0) | (c >> 3 & 0x1F); }
constexpr uint16_t BG = rgb(0x120c27), BOX = rgb(0x0d0821), FG = rgb(0xf4efff), MUT = rgb(0xa593e8), VIO = rgb(0x6b4fd8), GOLD = rgb(0xffc857), LAV = rgb(0xb9a6ff), PINK = rgb(0xff7ac6), CYAN = rgb(0x5ee6ff), GREEN = rgb(0x7cf29a), ROSE = rgb(0xff5d73), DARK = rgb(0x1a1236), DIM = rgb(0x3a2f66);

/* ---------- screen. The picture is drawn in memory, then only the dots that changed are sent: no flicker ---------- */
constexpr int W = 320, H = 240;
static uint16_t *fb, *old_; static bool fresh = true; static Preferences prefs; static uint32_t sent = 0;
static const SPISettings TFT(26666666, MSBFIRST, SPI_MODE0), TCH(2000000, MSBFIRST, SPI_MODE0);
static void tftCmd(uint8_t c, std::initializer_list<uint8_t> d = {}) { SPI.beginTransaction(TFT); digitalWrite(TFT_CS, LOW); digitalWrite(TFT_DC, LOW); SPI.write(c); digitalWrite(TFT_DC, HIGH); for (uint8_t v : d) SPI.write(v); digitalWrite(TFT_CS, HIGH); SPI.endTransaction(); }
static void tftBegin() {
  digitalWrite(TFT_RST, HIGH); delay(10); digitalWrite(TFT_RST, LOW); delay(20); digitalWrite(TFT_RST, HIGH); delay(150);
  tftCmd(0xEF, {0x03, 0x80, 0x02}); tftCmd(0xCF, {0x00, 0xC1, 0x30}); tftCmd(0xED, {0x64, 0x03, 0x12, 0x81}); tftCmd(0xE8, {0x85, 0x00, 0x78}); tftCmd(0xCB, {0x39, 0x2C, 0x00, 0x34, 0x02}); tftCmd(0xF7, {0x20}); tftCmd(0xEA, {0x00, 0x00});
  tftCmd(0xC0, {0x23}); tftCmd(0xC1, {0x10}); tftCmd(0xC5, {0x3E, 0x28}); tftCmd(0xC7, {0x86}); tftCmd(0x37, {0x00}); tftCmd(0x3A, {0x55}); tftCmd(0xB1, {0x00, 0x18}); tftCmd(0xB6, {0x08, 0x82, 0x27}); tftCmd(0xF2, {0x00}); tftCmd(0x26, {0x01});
  tftCmd(0xE0, {0x0F, 0x31, 0x2B, 0x0C, 0x0E, 0x08, 0x4E, 0xF1, 0x37, 0x07, 0x10, 0x03, 0x0E, 0x09, 0x00}); tftCmd(0xE1, {0x00, 0x0E, 0x14, 0x03, 0x11, 0x07, 0x31, 0xC1, 0x48, 0x08, 0x0F, 0x0C, 0x31, 0x36, 0x0F});
  tftCmd(0x36, {0x28}); tftCmd(0x11); delay(130); tftCmd(0x29);
}
static void panelWindow(int x0, int y0, int x1, int y1) { tftCmd(0x2A, {uint8_t(x0 >> 8), uint8_t(x0), uint8_t(x1 >> 8), uint8_t(x1)}); tftCmd(0x2B, {uint8_t(y0 >> 8), uint8_t(y0), uint8_t(y1 >> 8), uint8_t(y1)}); SPI.beginTransaction(TFT); digitalWrite(TFT_CS, LOW); digitalWrite(TFT_DC, LOW); SPI.write(0x2C); digitalWrite(TFT_DC, HIGH); }
static void panelSend(const uint16_t *p, int n) { SPI.writePixels(p, n * 2); sent += n * 2; }
static void panelEnd() { digitalWrite(TFT_CS, HIGH); SPI.endTransaction(); }
#include "panel.h"
static bool rowDiff(int y, int &a, int &b) { const uint32_t *p = (uint32_t *)(fb + y * W), *q = (uint32_t *)(old_ + y * W); int i = 0, j = W / 2 - 1; while (i <= j && p[i] == q[i]) i++; if (i > j) return false; while (p[j] == q[j]) j--; a = i * 2; b = j * 2 + 1; return true; }
static void show() {
  if (fresh) { fresh = false; push(0, 0, W - 1, H - 1); return; }
  for (int y = 0; y < H;) { int a, b; if (!rowDiff(y, a, b)) { y++; continue; } int n = y + 1, c, d; while (n < H && rowDiff(n, c, d)) { a = min(a, c); b = max(b, d); n++; } push(a, y, b, n - 1); y = n; }
}
static uint16_t mix(uint16_t a, uint16_t b, int k) { int r = (a >> 11) * (15 - k) + (b >> 11) * k, g = (a >> 5 & 63) * (15 - k) + (b >> 5 & 63) * k, u = (a & 31) * (15 - k) + (b & 31) * k; return (r / 15) << 11 | (g / 15) << 5 | (u / 15); }
static inline void px(int x, int y, uint16_t c) { if (x >= 0 && x < W && y >= 0 && y < H) fb[y * W + x] = c; }
static void rect(int x, int y, int w, int h, uint16_t c) { for (int j = max(0, y); j < min(H, y + h); j++) for (int i = max(0, x); i < min(W, x + w); i++) fb[j * W + i] = c; }
static void shade(int x, int y, int w, int h, uint16_t c, int k) { for (int j = max(0, y); j < min(H, y + h); j++) for (int i = max(0, x); i < min(W, x + w); i++) fb[j * W + i] = mix(fb[j * W + i], c, k); }
/* a panel with cut pixel corners, like the boxes of the Lumen style */
static void panel(int x, int y, int w, int h, uint16_t fill, uint16_t line) { rect(x + 2, y, w - 4, h, line); rect(x, y + 2, w, h - 4, line); rect(x + 4, y + 2, w - 8, h - 4, fill); rect(x + 2, y + 4, w - 4, h - 8, fill); }
static void disc(int cx, int cy, float r, uint16_t c, float r0 = 0) { for (int y = cy - r - 1; y <= cy + r + 1; y++) for (int x = cx - r - 1; x <= cx + r + 1; x++) { if (x < 0 || x >= W || y < 0 || y >= H) continue; float d = sqrtf((x - cx) * (x - cx) + (y - cy) * (y - cy)), a = constrain(r - d + .5f, 0.f, 1.f); if (r0 > 0) a = min(a, constrain(d - r0 + .5f, 0.f, 1.f)); if (a > 0) px(x, y, mix(fb[y * W + x], c, int(a * 15))); } }
static int textW(const Font &f, const String &s) { int w = 0; for (char c : s) w += f.g[(c < 32 || c > 126 ? '?' : c) - 32].adv; return w; }
static int text(const Font &f, int x, int y, const String &s, uint16_t c) {
  for (char ch : s) { const Glyph &g = f.g[(ch < 32 || ch > 126 ? '?' : ch) - 32]; const uint8_t *p = f.d + g.at; for (int j = 0; j < f.h; j++) for (int i = 0; i < g.w; i++) { uint8_t v = p[(j * g.w + i) / 2]; v = i & 1 ? v & 15 : v >> 4; if (!v) continue; int X = x + g.x + i, Y = y + j; if (X >= 0 && X < W && Y >= 0 && Y < H) fb[Y * W + X] = v == 15 ? c : mix(fb[Y * W + X], c, v); } x += g.adv; } return x;
}
static void mid(const Font &f, int cx, int y, const String &s, uint16_t c) { text(f, cx - textW(f, s) / 2, y, s, c); }
static void right(const Font &f, int x, int y, const String &s, uint16_t c) { text(f, x - textW(f, s), y, s, c); }
/* the pixel world, 2 screen dots for 1 picture dot. dim 0 to 15 */
static void sky(int dim) { static uint16_t pal[256]; static int was = -1; if (dim != was) { was = dim; for (int i = 0; i < WORLD_N; i++) pal[i] = mix(WORLD_PAL[i], BG, dim); } const uint8_t *p = WORLD; for (int y = 0; y < 120; y++) { uint16_t *r = fb + y * 2 * W; for (int x = 0; x < 160; x++) { uint16_t c = pal[*p++]; r[x * 2] = r[x * 2 + 1] = c; } memcpy(r + W, r, W * 2); } }
/* pixel pictures from text: rows, place, size of one dot, and which letter has which colour */
struct Ink { char k; uint16_t c; };
static void sprite(const char *const *rows, int n, int x, int y, int u, std::initializer_list<Ink> ink) { for (int j = 0; j < n; j++) for (int i = 0; rows[j][i]; i++) for (const Ink &k : ink) if (k.k == rows[j][i]) rect(x + i * u, y + j * u, u, u, k.c); }

/* ---------- touch ---------- */
struct Cal { float a = .09, b = 0, c = -20, d = 0, e = .067, f = -15; uint8_t ok = 0; }; static Cal cal;
struct Touch { bool down = false, tap = false; int rx = 0, ry = 0, x = 0, y = 0; uint8_t n = 0; uint32_t up = 0; }; static Touch tp;
static int xpt(uint8_t c) { SPI.write(c); return SPI.transfer16(0) >> 3 & 4095; }
static void readTouch() {
  SPI.beginTransaction(TCH); digitalWrite(T_CS, LOW); int z1 = xpt(0xB1), z2 = xpt(0xC1), X[7], Y[7]; xpt(0x91); for (int i = 0; i < 7; i++) { Y[i] = xpt(0x91); X[i] = xpt(0xD1); } xpt(0xD0); digitalWrite(T_CS, HIGH); SPI.endTransaction(); std::sort(X, X + 7); std::sort(Y, Y + 7);
  bool on = z1 + 4095 - z2 > 400 && z1 > 60 && X[5] - X[1] < 160 && Y[5] - Y[1] < 160; tp.tap = false;
  if (on) { tp.rx = X[3]; tp.ry = Y[3]; tp.x = constrain(int(cal.a * tp.rx + cal.b * tp.ry + cal.c), 0, W - 1); tp.y = constrain(int(cal.d * tp.rx + cal.e * tp.ry + cal.f), 0, H - 1); if (tp.n < 250) tp.n++; tp.tap = tp.n == 2 && millis() - tp.up > 90; tp.down = tp.n >= 2; } else { if (tp.n) tp.up = millis(); tp.n = 0; tp.down = false; }
}
/* turns the picture half around, and the touch with it */
static void turnPicture() { flip = !flip; prefs.putBool("flip", flip); cal.a = -cal.a; cal.b = -cal.b; cal.c = W - 1 - cal.c; cal.d = -cal.d; cal.e = -cal.e; cal.f = H - 1 - cal.f; if (cal.ok) prefs.putBytes("cal", &cal, sizeof cal); fresh = true; }
/* 4 touched rings give the real position of the finger */
static bool fit(const float R[4][2], const float S_[4][2]) {
  double M_[3][3] = {}, U[3] = {}, V[3] = {}; for (int i = 0; i < 4; i++) { double r[3] = {R[i][0], R[i][1], 1}; for (int j = 0; j < 3; j++) { for (int k = 0; k < 3; k++) M_[j][k] += r[j] * r[k]; U[j] += r[j] * S_[i][0]; V[j] += r[j] * S_[i][1]; } }
  auto det = [](double m[3][3]) { return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); }; double D = det(M_), o[2][3]; if (fabs(D) < 1) return false;
  for (int q = 0; q < 2; q++) for (int k = 0; k < 3; k++) { double N[3][3]; memcpy(N, M_, sizeof N); for (int j = 0; j < 3; j++) N[j][k] = q ? V[j] : U[j]; o[q][k] = det(N) / D; }
  Cal n; n.a = o[0][0]; n.b = o[0][1]; n.c = o[0][2]; n.d = o[1][0]; n.e = o[1][1]; n.f = o[1][2]; float worst = 0; for (int i = 0; i < 4; i++) worst = max(worst, max(fabsf(n.a * R[i][0] + n.b * R[i][1] + n.c - S_[i][0]), fabsf(n.d * R[i][0] + n.e * R[i][1] + n.f - S_[i][1])));
  Serial.printf("CAL worst %.1f dots, %.4f %.4f %.0f %.4f %.4f %.0f\n", worst, n.a, n.b, n.c, n.d, n.e, n.f); if (worst > 16) return false; n.ok = 1; cal = n; prefs.putBytes("cal", &cal, sizeof cal); return true;
}

/* ---------- buttons and knob ---------- */
struct Btn { int pin; bool on = false, hit = false, off = false, fake = false; uint32_t t = 0, hold = 0; void read() { if (hold) { bool v = millis() < hold; hit = v && !on; off = !v; on = v; if (!v) hold = 0; return; } bool v = digitalRead(pin) == LOW; hit = off = false; if (fake) { fake = false; hit = true; return; } if (v != on && millis() - t > 25) { on = v; t = millis(); (v ? hit : off) = true; } } };
static Btn red{BTN_RED}, blue{BTN_BLUE}, press{KN_SW}; static volatile int knobRaw = 0; static volatile uint8_t kst = 0; static int turn = 0, knobWay = 1, fakeTurn = 0;
static void IRAM_ATTR knobISR() { static const DRAM_ATTR int8_t Q[16] = {0, -1, 1, 0, 1, 0, 0, -1, -1, 0, 0, 1, 0, 1, -1, 0}; kst = (kst << 2 | digitalRead(KN_CLK) << 1 | digitalRead(KN_DT)) & 15; knobRaw += Q[kst]; }
static void readKnob() { static int last = 0; int k = knobRaw; turn = (k - last) / 4; last += turn * 4; turn = turn * knobWay + fakeTurn; fakeTurn = 0; }

/* ---------- light bar behind the LUMEN sign: sent only when it changes ---------- */
static rmt_data_t sym[8 * 24]; static bool barOk = false;
static void bar(const uint32_t c[8]) { static uint32_t was[8] = {1}; if (!barOk || !memcmp(was, c, sizeof was)) return; memcpy(was, c, sizeof was); int n = 0; for (int i = 0; i < 8; i++) { uint32_t v = (c[i] >> 8 & 255) << 16 | (c[i] >> 16 & 255) << 8 | (c[i] & 255); for (int b = 23; b >= 0; b--, n++) { bool h = v >> b & 1; sym[n].level0 = 1; sym[n].duration0 = h ? 8 : 4; sym[n].level1 = 0; sym[n].duration1 = h ? 4 : 8; } } rmtWrite(BAR, sym, 8 * 24, RMT_WAIT_FOR_EVER); }

/* ---------- sound: small arcade notes, and the microphone ---------- */
constexpr int RATE = 16000, RECN = RATE * 8; enum Wave : uint8_t { REST, SQUARE, TRI, NOISE, FALL }; struct Note { uint16_t f, ms; Wave w; uint8_t v; };
static I2SClass mic, spk; static QueueHandle_t notes; static int16_t *rec; static volatile int recLen = 0, vol = 6; static volatile bool recOn = false, parrot = false; static volatile float micLev = 0, outLev = 0, recPeak = 0;
static void play(std::initializer_list<Note> L, bool cut = true) { if (cut) xQueueReset(notes); for (const Note &n : L) xQueueSend(notes, &n, 0); }
static void micTask(void *) { static int32_t b[320]; float dc = 0; for (;;) { size_t n = mic.readBytes((char *)b, sizeof b) / 8; if (!n) { delay(5); continue; } float s = 0; for (size_t i = 0; i < n; i++) { float v = b[i * 2] / 65536.f; dc += (v - dc) * .004f; v -= dc; s += v * v; if (recOn && recLen < RECN) { rec[recLen] = constrain(v * 4, -32000.f, 32000.f); if (recLen > RATE / 20) recPeak = max(float(recPeak), fabsf(float(rec[recLen]))); recLen = recLen + 1; } } micLev = micLev * .7f + sqrtf(s / n) * .3f; } }
static void spkTask(void *) {
  static int16_t b[256]; Note n{}; int left = 0, all = 1; float ph = 0, pos = 0, hold = 0;
  for (;;) { float loud = vol * vol * 1.f / 100, e = 0;
    for (int i = 0; i < 128; i++) { float v = 0;
      if (parrot) { int k = pos; if (k >= recLen - 1 || !rec) { parrot = false; pos = 0; } else { float g = min(24.f, 22000 / max(400.f, float(recPeak))); v = (rec[k] + (rec[k + 1] - rec[k]) * (pos - k)) * g * loud; pos += 1.28f; } }
      else { pos = RATE / 20; if (left <= 0) { if (xQueueReceive(notes, &n, 0) == pdTRUE) all = left = max(1, n.ms * RATE / 1000); } if (left > 0) { float u = 1 - left * 1.f / all, f = n.w == FALL ? n.f * (1 - u * .8f) : n.f; ph += f / RATE; ph -= int(ph); if (n.w == NOISE && ph < f / RATE) hold = random(-100, 100) / 100.f; float w = n.w == REST ? 0 : n.w == NOISE ? hold : n.w == TRI ? 4 * fabsf(ph - .5f) - 1 : ph < .5f ? .6f : -.6f; v = w * n.v * 130 * loud * min(1.f, min(u * all / 40, left / 60.f)) * (1 - u * .55f); left--; } }
      e = max(e, fabsf(v)); b[i * 2] = b[i * 2 + 1] = constrain(v, -30000.f, 30000.f); }
    outLev = outLev * .6f + e * .4f; spk.write((uint8_t *)b, sizeof b); }
}
static void light(int pct) { ledcWrite(TFT_LED, pct >= 100 ? 255 : pct * pct * 255 / 10000 + 3); }
static void hwBegin() {
  for (int p : {TFT_CS, T_CS}) { pinMode(p, OUTPUT); digitalWrite(p, HIGH); } for (int p : {TFT_DC, TFT_RST}) pinMode(p, OUTPUT); ledcAttach(TFT_LED, 20000, 8); ledcWrite(TFT_LED, 0); for (int p : {T_IRQ, BTN_RED, BTN_BLUE, KN_CLK, KN_DT, KN_SW}) pinMode(p, INPUT_PULLUP);
  prefs.begin("arcade"); if (prefs.getBytesLength("cal") == sizeof cal) prefs.getBytes("cal", &cal, sizeof cal); flip = prefs.getBool("flip", false); fb = (uint16_t *)ps_malloc(W * H * 2); old_ = (uint16_t *)ps_malloc(W * H * 2); rec = (int16_t *)ps_malloc(RECN * 2); memset(fb, 0, W * H * 2);
  SPI.begin(TFT_SCK, T_DO, TFT_SDI, -1); tftBegin(); attachInterrupt(KN_CLK, knobISR, CHANGE); attachInterrupt(KN_DT, knobISR, CHANGE); barOk = rmtInit(BAR, RMT_TX_MODE, RMT_MEM_NUM_BLOCKS_1, 10000000); notes = xQueueCreate(64, sizeof(Note));
  mic.setPins(MIC_SCK, MIC_WS, -1, MIC_SD); if (mic.begin(I2S_MODE_STD, RATE, I2S_DATA_BIT_WIDTH_32BIT, I2S_SLOT_MODE_STEREO)) xTaskCreatePinnedToCore(micTask, "mic", 4096, nullptr, 5, nullptr, 0); spk.setPins(AMP_BCLK, AMP_LRC, AMP_DIN); if (spk.begin(I2S_MODE_STD, RATE, I2S_DATA_BIT_WIDTH_16BIT, I2S_SLOT_MODE_STEREO)) xTaskCreatePinnedToCore(spkTask, "spk", 4096, nullptr, 6, nullptr, 0);
}
