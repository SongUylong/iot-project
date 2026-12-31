/* Lumen Arcade, test program. Shows one test at a time on the screen and reports everything over USB, so the Mac can follow along.
   Board: ESP32-S3 N16R8. Pins are the same as in arcade-wires/source/wiring.js. No extra libraries: only what comes with the ESP32 core.
   Commands over USB: n = next test, b = back, 0..9 = go to a test, y / x = answer yes / no, r = turn the picture, i = invert colours, c = swap red and blue, m = test sound, l = light bar */
#include <SPI.h>
#include <ESP_I2S.h>
#include <Preferences.h>
#include "fonts.h"

/* ---------- pins ---------- */
enum { TFT_SCK = 21, TFT_SDI = 47, TFT_CS = 41, TFT_DC = 40, TFT_RST = 39, TFT_LED = 42, T_CS = 14, T_DO = 13, T_IRQ = 12,
       MIC_WS = 4, MIC_SCK = 5, MIC_SD = 6, AMP_DIN = 7, AMP_BCLK = 15, AMP_LRC = 16, BTN_RED = 38, BTN_BLUE = 17, KN_CLK = 1, KN_DT = 2, KN_SW = 8, BAR = 18 };

/* ---------- colours of the Lumen style ---------- */
constexpr uint16_t rgb(uint32_t c) { return (c >> 8 & 0xF800) | (c >> 5 & 0x07E0) | (c >> 3 & 0x1F); }
constexpr uint16_t BG = rgb(0x130c2b), PANEL = rgb(0x22184a), LINE_ = rgb(0x5b45b8), GOLD = rgb(0xffc857), PINK = rgb(0xff7ac6), GREEN = rgb(0x7cf29a), INK = rgb(0xf4efff), MUT = rgb(0xb9aef0), ROSE = rgb(0xff5d73), BLUE = rgb(0x35a7e8);

/* ---------- screen: a picture in memory, sent in one go ---------- */
constexpr int W = 320, H = 240;
uint16_t *fb; Preferences prefs; uint8_t turn = 0, swapRB = 0, inv = 0;
const SPISettings TFT(26666666, MSBFIRST, SPI_MODE0), TCH(2000000, MSBFIRST, SPI_MODE0);
void tftCmd(uint8_t c, std::initializer_list<uint8_t> d = {}) { SPI.beginTransaction(TFT); digitalWrite(TFT_CS, LOW); digitalWrite(TFT_DC, LOW); SPI.write(c); digitalWrite(TFT_DC, HIGH); for (uint8_t v : d) SPI.write(v); digitalWrite(TFT_CS, HIGH); SPI.endTransaction(); }
void tftLook() { tftCmd(0x36, { uint8_t((turn ? 0xE0 : 0x20) | (swapRB ? 0x00 : 0x08)) }); tftCmd(inv ? 0x21 : 0x20); }
void tftBegin() {
  digitalWrite(TFT_RST, HIGH); delay(10); digitalWrite(TFT_RST, LOW); delay(20); digitalWrite(TFT_RST, HIGH); delay(150);
  tftCmd(0xEF, {0x03, 0x80, 0x02}); tftCmd(0xCF, {0x00, 0xC1, 0x30}); tftCmd(0xED, {0x64, 0x03, 0x12, 0x81}); tftCmd(0xE8, {0x85, 0x00, 0x78}); tftCmd(0xCB, {0x39, 0x2C, 0x00, 0x34, 0x02}); tftCmd(0xF7, {0x20}); tftCmd(0xEA, {0x00, 0x00});
  tftCmd(0xC0, {0x23}); tftCmd(0xC1, {0x10}); tftCmd(0xC5, {0x3E, 0x28}); tftCmd(0xC7, {0x86}); tftCmd(0x37, {0x00}); tftCmd(0x3A, {0x55}); tftCmd(0xB1, {0x00, 0x18}); tftCmd(0xB6, {0x08, 0x82, 0x27}); tftCmd(0xF2, {0x00}); tftCmd(0x26, {0x01});
  tftCmd(0xE0, {0x0F, 0x31, 0x2B, 0x0C, 0x0E, 0x08, 0x4E, 0xF1, 0x37, 0x07, 0x10, 0x03, 0x0E, 0x09, 0x00}); tftCmd(0xE1, {0x00, 0x0E, 0x14, 0x03, 0x11, 0x07, 0x31, 0xC1, 0x48, 0x08, 0x0F, 0x0C, 0x31, 0x36, 0x0F});
  tftLook(); tftCmd(0x11); delay(130); tftCmd(0x29);
}
void show() {
  tftCmd(0x2A, {0, 0, (W - 1) >> 8, (W - 1) & 255}); tftCmd(0x2B, {0, 0, 0, H - 1});
  SPI.beginTransaction(TFT); digitalWrite(TFT_CS, LOW); digitalWrite(TFT_DC, LOW); SPI.write(0x2C); digitalWrite(TFT_DC, HIGH);
  for (int y = 0; y < H; y += 20) SPI.writePixels(fb + y * W, W * 20 * 2);
  digitalWrite(TFT_CS, HIGH); SPI.endTransaction();
}
inline void px(int x, int y, uint16_t c) { if (x >= 0 && x < W && y >= 0 && y < H) fb[y * W + x] = c; }
uint16_t mix(uint16_t a, uint16_t b, int k) { int r = (a >> 11) * (15 - k) + (b >> 11) * k, g = (a >> 5 & 63) * (15 - k) + (b >> 5 & 63) * k, u = (a & 31) * (15 - k) + (b & 31) * k; return (r / 15) << 11 | (g / 15) << 5 | (u / 15); }
void rect(int x, int y, int w, int h, uint16_t c) { for (int j = max(0, y); j < min(H, y + h); j++) for (int i = max(0, x); i < min(W, x + w); i++) fb[j * W + i] = c; }
void frame(int x, int y, int w, int h, uint16_t c, int t = 2) { rect(x, y, w, t, c); rect(x, y + h - t, w, t, c); rect(x, y, t, h, c); rect(x + w - t, y, t, h, c); }
/* a filled circle, or a ring when r0 > 0, with soft edges */
void disc(int cx, int cy, float r, uint16_t c, float r0 = 0) {
  for (int y = cy - r - 1; y <= cy + r + 1; y++) for (int x = cx - r - 1; x <= cx + r + 1; x++) { if (x < 0 || x >= W || y < 0 || y >= H) continue; float d = sqrtf((x - cx) * (x - cx) + (y - cy) * (y - cy)), a = constrain(r - d + .5f, 0.f, 1.f); if (r0 > 0) a = min(a, constrain(d - r0 + .5f, 0.f, 1.f)); if (a > 0) px(x, y, mix(fb[y * W + x], c, int(a * 15))); }
}
int textW(const Font &f, const String &s) { return f.w * s.length(); }
void text(const Font &f, int x, int y, const String &s, uint16_t c) {
  for (char ch : s) { int k = (ch < 32 || ch > 126 ? '?' : ch) - 32; const uint8_t *p = f.d + k * f.w * f.h / 2; for (int j = 0; j < f.h; j++) for (int i = 0; i < f.w; i++) { uint8_t v = p[(j * f.w + i) / 2]; v = i & 1 ? v & 15 : v >> 4; if (v) { int X = x + i, Y = y + j; if (X >= 0 && X < W && Y >= 0 && Y < H) fb[Y * W + X] = mix(fb[Y * W + X], c, v); } } x += f.w; }
}
void mid(const Font &f, int y, const String &s, uint16_t c, int cx = W / 2) { text(f, cx - textW(f, s) / 2, y, s, c); }

/* ---------- touch ---------- */
struct Cal { float a = 320.f / 3700, b = 0, c = -20, d = 0, e = 240.f / 3700, f = -15; uint8_t ok = 0; } cal;
struct Pt { bool down = false; int rx = 0, ry = 0, z = 0; float x = 0, y = 0; } tp; bool irqSeen = false;
int xpt(uint8_t c) { SPI.write(c); return SPI.transfer16(0) >> 3 & 4095; }
void readTouch() {
  SPI.beginTransaction(TCH); digitalWrite(T_CS, LOW); int z1 = xpt(0xB1), z2 = xpt(0xC1), z = z1 + 4095 - z2, X[7], Y[7]; xpt(0x91); for (int i = 0; i < 7; i++) { Y[i] = xpt(0x91); X[i] = xpt(0xD1); } xpt(0xD0); digitalWrite(T_CS, HIGH); SPI.endTransaction();
  std::sort(X, X + 7); std::sort(Y, Y + 7); bool steady = X[5] - X[1] < 160 && Y[5] - Y[1] < 160; tp.z = z; tp.down = z > 400 && z1 > 60 && steady; if (digitalRead(T_IRQ) == LOW && tp.down) irqSeen = true;
  if (tp.down) { tp.rx = X[3]; tp.ry = Y[3]; tp.x = cal.a * tp.rx + cal.b * tp.ry + cal.c; tp.y = cal.d * tp.rx + cal.e * tp.ry + cal.f; }
}
/* the 4 touched rings give the real position of the finger: x and y each from raw x and raw y */
bool fit(const float R[4][2], const float S[4][2]) {
  double M[3][3] = {}, U[3] = {}, V[3] = {}; for (int i = 0; i < 4; i++) { double r[3] = {R[i][0], R[i][1], 1}; for (int j = 0; j < 3; j++) { for (int k = 0; k < 3; k++) M[j][k] += r[j] * r[k]; U[j] += r[j] * S[i][0]; V[j] += r[j] * S[i][1]; } }
  auto det = [](double m[3][3]) { return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); };
  double D = det(M); if (fabs(D) < 1) return false; double o[2][3]; for (int q = 0; q < 2; q++) for (int k = 0; k < 3; k++) { double N[3][3]; memcpy(N, M, sizeof N); for (int j = 0; j < 3; j++) N[j][k] = q ? V[j] : U[j]; o[q][k] = det(N) / D; }
  Cal n; n.a = o[0][0]; n.b = o[0][1]; n.c = o[0][2]; n.d = o[1][0]; n.e = o[1][1]; n.f = o[1][2]; float worst = 0; for (int i = 0; i < 4; i++) worst = max(worst, max(fabsf(n.a * R[i][0] + n.b * R[i][1] + n.c - S[i][0]), fabsf(n.d * R[i][0] + n.e * R[i][1] + n.f - S[i][1])));
  Serial.printf("CAL a=%.5f b=%.5f c=%.1f d=%.5f e=%.5f f=%.1f worst=%.1f dots\n", n.a, n.b, n.c, n.d, n.e, n.f, worst); if (worst > 18) return false; n.ok = 1; cal = n; prefs.putBytes("cal", &cal, sizeof cal); return true;
}

/* ---------- buttons and knob ---------- */
struct Btn { int pin; const char *name; bool on = false, hit = false; uint32_t t = 0; void read() { bool v = digitalRead(pin) == LOW; hit = false; if (v != on && millis() - t > 25) { on = v; t = millis(); hit = v; Serial.printf("EVT %s %s\n", name, v ? "down" : "up"); } } };
Btn red{BTN_RED, "red"}, blue{BTN_BLUE, "blue"}, sw{KN_SW, "knob"};
volatile int knob = 0; volatile uint8_t kst = 0;
void IRAM_ATTR knobISR() { static const int8_t T[16] = {0, -1, 1, 0, 1, 0, 0, -1, -1, 0, 0, 1, 0, 1, -1, 0}; kst = (kst << 2 | digitalRead(KN_CLK) << 1 | digitalRead(KN_DT)) & 15; knob += T[kst]; }

/* ---------- light bar: 8 lights, low brightness ---------- */
rmt_data_t sym[8 * 24]; bool barReady = false;
void bar(const uint32_t c[8]) { int n = 0; for (int i = 0; i < 8; i++) { uint32_t v = (c[i] >> 8 & 255) << 16 | (c[i] >> 16 & 255) << 8 | (c[i] & 255); for (int b = 23; b >= 0; b--, n++) { bool h = v >> b & 1; sym[n].level0 = 1; sym[n].duration0 = h ? 8 : 4; sym[n].level1 = 0; sym[n].duration1 = h ? 4 : 8; } } if (barReady) rmtWrite(BAR, sym, 8 * 24, RMT_WAIT_FOR_EVER); }
void barAll(uint32_t c) { uint32_t a[8]; std::fill(a, a + 8, c); bar(a); }

/* ---------- sound ---------- */
constexpr int RATE = 16000, RECN = RATE * 3; I2SClass mic, spk; int16_t *rec; volatile int recN = RECN, recLen = 0; volatile float levL = 0, levR = 0; volatile int playWhat = 0; volatile bool micOk = false, spkOk = false;
void micTask(void *) {
  static int32_t b[320]; float dcL = 0, dcR = 0;
  for (;;) { size_t n = mic.readBytes((char *)b, sizeof b) / 8; if (!n) { delay(5); continue; } micOk = true; float sl = 0, sr = 0;
    for (size_t i = 0; i < n; i++) { float l = b[i * 2] / 65536.f, r = b[i * 2 + 1] / 65536.f; dcL += (l - dcL) * .003f; dcR += (r - dcR) * .003f; l -= dcL; r -= dcR; sl += l * l; sr += r * r; if (recN < RECN) { rec[recN++] = constrain((levL >= levR ? l : r) * 6, -32000.f, 32000.f); recLen = recN; } }
    levL = levL * .8f + sqrtf(sl / n) * .2f; levR = levR * .8f + sqrtf(sr / n) * .2f; }
}
void spkTask(void *) {
  static int16_t b[256]; const float N[] = {523.25, 659.25, 783.99, 1046.5}; float ph = 0; int pos = 0, was = 0;
  for (;;) { int w = playWhat; if (w != was) { was = w; pos = 0; }
    for (int i = 0; i < 128; i++, pos++) { float v = 0; if (w == 1) { int k = pos / (RATE / 4); if (k > 3) { playWhat = 0; w = 0; } else { float u = (pos % (RATE / 4)) / (RATE / 4.f); ph += N[k] / RATE; ph -= int(ph); v = sinf(ph * 6.2832f) * 7000 * min(1.f, u * 30) * (1 - u); } } else if (w == 2) { if (pos >= recLen) { playWhat = 0; w = 0; } else v = rec[pos] * .6f; } b[i * 2] = b[i * 2 + 1] = v; }
    if (spk.write((uint8_t *)b, sizeof b) == sizeof b) spkOk = true; }
}

/* ---------- the tests ---------- */
const char *NAME[] = {"Red button", "Blue button", "Colours", "Text", "Touch", "Turn the knob", "Press the knob", "Light bar", "Speaker", "Microphone"};
constexpr int NT = 10; int cur = 0, part = 0; int8_t res[NT] = {}; uint32_t t0 = 0; int k0 = 0; float raw[4][2]; const float RING[4][2] = {{34, 62}, {286, 62}, {34, 186}, {286, 186}}; bool wasDown = false; float peak = 0; char ask = 0;
float since() { return (millis() - t0) / 1000.f; }
void go(int i) { cur = constrain(i, 0, NT); part = 0; t0 = millis(); k0 = knob; peak = 0; ask = 0; playWhat = 0; recN = RECN; barAll(0); Serial.printf("TEST %d %s\n", cur, cur < NT ? NAME[cur] : "all done"); }
void done(bool ok) { res[cur] = ok ? 1 : -1; Serial.printf("RESULT %d %s %s\n", cur, NAME[cur], ok ? "OK" : "NOT OK"); go(cur + 1); }
void head(const String &h) { rect(0, 0, W, H, BG); rect(0, 0, W, 32, PANEL); rect(0, 32, W, 2, LINE_); text(FS, 10, 9, h, GOLD); String n = cur < NT ? String(cur + 1) + " of " + NT : ""; text(FS, W - 10 - textW(FS, n), 9, n, MUT); }
constexpr float LOOK = 2.5; uint32_t wrong = 0;
/* what to use now. Pressing a button where it does nothing makes this line pink */
void need(const char *what) { bool w = wrong && millis() - wrong < 1800; rect(0, 212, W, 28, w ? PINK : GOLD); mid(FS, 219, w ? String("Not the buttons. ") + what : String(what), BG); }
void yesNo(const char *q) { mid(FS, 178, q, INK); if (since() < LOOK) { rect(30, 208, 260, 12, PANEL); rect(30, 208, 260 * since() / LOOK, 12, GOLD); return; } disc(58, 214, 11, BLUE); text(FS, 76, 207, "Yes", INK); disc(208, 214, 11, ROSE); text(FS, 226, 207, "No", INK); }
/* blue button = yes, red button = no, only after the picture was there for a moment */
void answer() { if (since() < LOOK) return; if (blue.hit || ask == 'y') done(true); else if (red.hit || ask == 'x') done(false); }
void draw() {
  float s = since();
  if (cur == NT) { head("Your Arcade works like this"); int good = 0; for (int i = 0; i < NT; i++) { int x = 12 + i / 5 * 156, y = 48 + i % 5 * 27; disc(x + 8, y + 8, 7, res[i] > 0 ? GREEN : res[i] < 0 ? ROSE : LINE_); text(FS, x + 22, y, NAME[i], res[i] > 0 ? INK : MUT); good += res[i] > 0; }
    mid(FM, 190, good == NT ? "Everything works" : String(good) + " of " + NT + " good", good == NT ? GREEN : GOLD); mid(FS, 218, "Play: buttons, knob, touch", MUT); if (tp.down) disc(tp.x, tp.y, 9, PINK, 6);
    uint32_t c[8]; int k = ((knob / 4) % 8 + 8) % 8; for (int i = 0; i < 8; i++) c[i] = red.on ? 0x200000 : blue.on ? 0x000020 : sw.on ? 0x181818 : i == k ? 0x201400 : 0x040008; bar(c); if (sw.hit) playWhat = 1; return; }
  head(NAME[cur]);
  if (cur < 2) { bool on = cur ? blue.on : red.on; uint16_t c = cur ? BLUE : ROSE; float p = 52 + 3 * sinf(s * 4); disc(160, 122, p, LINE_, p - 3); disc(160, 122, 44, on ? c : PANEL); mid(FS, 196, String("Press the ") + (cur ? "blue" : "red") + " button", INK); if ((cur ? blue : red).hit && !part) { part = 1; t0 = millis(); } if (part && s > .7f && !(cur ? blue.on : red.on)) done(true); }
  else if (cur == 2) { const uint16_t C[] = {0xF800, 0x07E0, 0x001F}; const char *n[] = {"RED", "GREEN", "BLUE"}; for (int i = 0; i < 3; i++) { rect(i * 107, 34, 107, 132, C[i]); mid(FM, 90, n[i], i == 1 ? BG : INK, i * 107 + 53); } yesNo("Same colours as the words?"); answer(); }
  else if (cur == 3) { mid(FL, 50, "Hello!", GOLD); mid(FS, 118, "straight and sharp", INK); mid(FS, 140, "abc ABC 0123456789", MUT); yesNo("Can you read it easily?"); answer(); }
  else if (cur == 4) {
    if (part < 4) { mid(FM, 92, "Touch the gold ring", GOLD); mid(FS, 122, String("Ring ") + (part + 1) + " of 4, hold 1 second", INK); for (int i = 0; i < 6; i++) { float k = (i + fmodf(s * 2, 1)) / 6; disc(160 + (RING[part][0] - 160) * k, 146 + (RING[part][1] - 146) * k, 3, GOLD); } need("Finger on the screen"); for (int i = 0; i < 4; i++) { float p = i == part ? 16 + 2 * sinf(s * 5) : 16; disc(RING[i][0], RING[i][1], p, i < part ? GREEN : i == part ? GOLD : LINE_, i < part ? 0 : p - 3); }
      static float sx, sy; static int n; if (tp.down) { if (!wasDown) { sx = sy = n = 0; } sx += tp.rx; sy += tp.ry; n++; } else if (wasDown && n > 2 && s > .3f) { raw[part][0] = sx / n; raw[part][1] = sy / n; Serial.printf("TOUCH ring %d raw %.0f %.0f from %d\n", part, sx / n, sy / n, n); part++; t0 = millis(); if (part == 4 && !fit(raw, RING)) { Serial.println("TOUCH rings do not fit, again"); part = 0; } } wasDown = tp.down; }
    else { mid(FS, 48, "The dot must follow your finger", INK); if (tp.down) { disc(tp.x, tp.y, 14, GREEN); disc(tp.x, tp.y, 22, GREEN, 20); static uint32_t q; if (millis() - q > 300) { q = millis(); Serial.printf("TOUCH at %.0f %.0f\n", tp.x, tp.y); } } yesNo("Does it follow you?"); answer(); } }
  else if (cur == 5) { int d = (knob - k0) / 4; static int l; if (d != l) { l = d; Serial.printf("KNOB %d raw %d\n", d, knob - k0); } if (d > 2) part |= 1; if (d < -2) part |= 2; mid(FL, 72, String(d), GOLD); for (int i = -10; i <= 10; i++) rect(160 + i * 13 - 4, 142, 8, 14, i == 0 ? INK : (d > 0 && i > 0 && i <= d) || (d < 0 && i < 0 && i >= d) ? GOLD : PANEL); mid(FS, 176, part & 1 ? "Good. Now turn left" : "Turn right, then left", INK); need(part & 1 ? "Turn the knob left" : "Turn the knob right"); if (part == 3) done(true); }
  else if (cur == 6) { disc(160, 116, 46, sw.on ? GOLD : PANEL); disc(160, 116, 56, LINE_, 53); mid(FS, 186, "Push the knob down", INK); if (sw.hit && !part) { part = 1; t0 = millis(); } need("Push the knob"); if (part && s > .7f && !sw.on) done(true); }
  else if (cur == 7) { const uint32_t C[] = {0x180000, 0x001800, 0x000018, 0x101010}; const uint16_t D[] = {0xF800, 0x07E0, 0x001F, INK}; const char *n[] = {"red", "green", "blue", "white"}; int k = int(s * .7f) % 4; barAll(C[k]); for (int i = 0; i < 8; i++) disc(34 + i * 36, 92, 13, D[k]); mid(FM, 128, n[k], INK); yesNo("All 8 lights the same?"); answer(); }
  else if (cur == 8) { if (!playWhat && fmodf(s, 3) < .1f) playWhat = 1; for (int i = 0; i < 4; i++) { float p = 24 + i * 17; disc(160, 104, p, playWhat && int(s * 6) % 4 == i ? GREEN : LINE_, p - 4); } disc(160, 104, 12, GOLD); yesNo("Do you hear 4 clean notes?"); answer(); }
  else if (cur == 9) { float v = max(levL, levR); peak = max(peak * .995f, v); int n = constrain(int(log10f(v / 6 + 1) * 11), 0, 20);
    if (part == 0) { for (int i = 0; i < 20; i++) { int h = 14 + i * 4; rect(22 + i * 14, 150 - h, 10, h, i < n ? i > 15 ? ROSE : i > 10 ? GOLD : GREEN : PANEL); } mid(FS, 168, "Speak: the bars must move", INK); mid(FS, 196, "Then press the blue button", MUT); mid(FS, 216, "and say a short sentence", MUT); if (s > 1 && (blue.hit || ask == 'y')) { part = 1; t0 = millis(); recLen = 0; recN = 0; Serial.printf("MIC left %.0f right %.0f\n", levL, levR); } if (s > 1 && (red.hit || ask == 'x')) done(false); }
    else if (part == 1) { mid(FM, 50, "Speak now", ROSE); mid(FL, 88, String(3 - min(2, int(s))), INK); rect(30, 160, 260, 12, PANEL); rect(30, 160, 260 * min(1.f, s / 3), 12, ROSE); if (recN >= RECN) { double e = 0; int pk = 0; for (int i = 0; i < RECN; i++) { e += double(rec[i]) * rec[i]; pk = max(pk, abs(int(rec[i]))); } Serial.printf("MIC recorded rms %.0f peak %d\n", sqrt(e / RECN), pk); part = 2; t0 = millis(); playWhat = 2; } }
    else { mid(FM, 70, playWhat ? "This is you" : "Again?", GREEN); if (!playWhat && s > 4.5f) { t0 = millis() - 1100; playWhat = 2; } yesNo("Do you hear your voice?"); answer(); } }
}
void setup() {
  for (int p : {TFT_CS, T_CS}) { pinMode(p, OUTPUT); digitalWrite(p, HIGH); } for (int p : {TFT_DC, TFT_RST, TFT_LED}) pinMode(p, OUTPUT); digitalWrite(TFT_LED, LOW);
  for (int p : {T_IRQ, BTN_RED, BTN_BLUE, KN_CLK, KN_DT, KN_SW}) pinMode(p, INPUT_PULLUP);
  Serial.begin(115200); Serial.setTxTimeoutMs(5); prefs.begin("arcade"); turn = prefs.getUChar("turn", 0); swapRB = prefs.getUChar("swap", 0); inv = prefs.getUChar("inv", 0); if (prefs.getBytesLength("cal") == sizeof cal) prefs.getBytes("cal", &cal, sizeof cal);
  fb = (uint16_t *)heap_caps_malloc(W * H * 2, MALLOC_CAP_INTERNAL | MALLOC_CAP_8BIT); if (!fb) fb = (uint16_t *)ps_malloc(W * H * 2); rec = (int16_t *)ps_malloc(RECN * 2); if (!rec) rec = (int16_t *)malloc(RECN * 2);
  SPI.begin(TFT_SCK, T_DO, TFT_SDI, -1); tftBegin(); rect(0, 0, W, H, BG); mid(FM, 104, "Lumen Arcade", GOLD); show(); digitalWrite(TFT_LED, HIGH);
  attachInterrupt(KN_CLK, knobISR, CHANGE); attachInterrupt(KN_DT, knobISR, CHANGE); barReady = rmtInit(BAR, RMT_TX_MODE, RMT_MEM_NUM_BLOCKS_1, 10000000); barAll(0);
  mic.setPins(MIC_SCK, MIC_WS, -1, MIC_SD); bool m = mic.begin(I2S_MODE_STD, RATE, I2S_DATA_BIT_WIDTH_32BIT, I2S_SLOT_MODE_STEREO); spk.setPins(AMP_BCLK, AMP_LRC, AMP_DIN); bool p = spk.begin(I2S_MODE_STD, RATE, I2S_DATA_BIT_WIDTH_16BIT, I2S_SLOT_MODE_STEREO);
  if (m && rec) xTaskCreatePinnedToCore(micTask, "mic", 4096, nullptr, 5, nullptr, 0); if (p) xTaskCreatePinnedToCore(spkTask, "spk", 4096, nullptr, 6, nullptr, 0);
  delay(900); Serial.printf("BOOT %s flash %u MB psram %u KB reset %d fb %d rec %d mic %d spk %d bar %d\n", ESP.getChipModel(), unsigned(ESP.getFlashChipSize() >> 20), unsigned(ESP.getPsramSize() >> 10), int(esp_reset_reason()), fb != nullptr, rec != nullptr, m, p, barReady); go(0);
}
void loop() {
  static uint32_t hb = 0; red.read(); blue.read(); sw.read(); readTouch(); ask = 0;
  while (Serial.available()) { char c = Serial.read(); if (c == 'n') go(cur + 1); else if (c == 'b') go(cur - 1); else if (c >= '0' && c <= '9') go(c - '0'); else if (c == 'y' || c == 'x') ask = c; else if (c == 'r') { turn ^= 1; prefs.putUChar("turn", turn); tftLook(); } else if (c == 'i') { inv ^= 1; prefs.putUChar("inv", inv); tftLook(); } else if (c == 'c') { swapRB ^= 1; prefs.putUChar("swap", swapRB); tftLook(); } else if (c == 'm') playWhat = 1; else if (c == 'l') barAll(0x181818); }
  if ((red.hit || blue.hit) && ((cur == 4 && part < 4) || cur == 5 || cur == 6)) wrong = millis();
  draw(); show();
  if (millis() - hb > 2000) { hb = millis(); Serial.printf("HB test=%d part=%d up=%lus red=%d blue=%d sw=%d knob=%d micL=%.0f micR=%.0f touch=%d z=%d irq=%d micOk=%d spkOk=%d\n", cur, part, millis() / 1000, red.on, blue.on, sw.on, knob, levL, levR, tp.down, tp.z, irqSeen, micOk, spkOk); }
  delay(5);
}
