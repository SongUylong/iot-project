/* Everything the program needs from the other parts: touch, buttons, knob, light bar, microphone, speaker. Pins as in arcade-wires/source/wiring.js. The screen is in screen.h, the drawing in gfx.h */
#pragma once
#include <ESP_I2S.h>
#include <Preferences.h>
#include <algorithm>
#include "screen.h"
enum { MIC_WS = 4, MIC_SCK = 5, MIC_SD = 6, AMP_DIN = 7, AMP_BCLK = 15, AMP_LRC = 16, BTN_RED = 38, BTN_BLUE = 17, KN_CLK = 1, KN_DT = 2, KN_SW = 8, BAR = 18 };
static Preferences prefs;

/* ---------- touch: looked at about 200 times a second. tap = the finger came down, rel = it went up; both stay until a page has seen them ---------- */
struct Cal { float a = .09, b = 0, c = -20, d = 0, e = .067, f = -15; uint8_t ok = 0; }; static Cal cal;
struct Touch { bool down = false, tap = false, rel = false; float rx = 0, ry = 0; int x = 0, y = 0, ux = 0, uy = 0; uint16_t n = 0; uint8_t miss = 0; uint32_t up = 0; int16_t hx[4], hy[4]; }; static Touch tp;
static void readTouch() {
  landed(); const int z1 = xpt(0xB1), z2 = xpt(0xC1); bool on = z1 > 40 && z1 + 4095 - z2 > (tp.n ? 240 : 420); int X[5], Y[5];
  if (on) { xpt(0x91); for (int i = 0; i < 5; i++) { Y[i] = xpt(0x91); X[i] = xpt(0xD1); } std::sort(X, X + 5); std::sort(Y, Y + 5); on = X[3] - X[1] < 120 && Y[3] - Y[1] < 120; } xpt(0x90);
  if (on) { tp.miss = 0; if (tp.n < 60000) tp.n++; if (tp.n <= 2) { tp.rx = X[2]; tp.ry = Y[2]; } else { tp.rx += (X[2] - tp.rx) * .4f; tp.ry += (Y[2] - tp.ry) * .4f; } tp.x = constrain(int(cal.a * tp.rx + cal.b * tp.ry + cal.c + .5f), 0, W - 1); tp.y = constrain(int(cal.d * tp.rx + cal.e * tp.ry + cal.f + .5f), 0, H - 1); tp.hx[tp.n & 3] = tp.x; tp.hy[tp.n & 3] = tp.y; if (tp.n == 3 && millis() - tp.up > 60) tp.tap = true; tp.down = tp.n >= 3; }
  else if (tp.n && ++tp.miss >= 3) { /* while the finger leaves, the place moves: take the one from a moment before */ if (tp.n >= 5) { tp.ux = tp.hx[(tp.n - 3) & 3]; tp.uy = tp.hy[(tp.n - 3) & 3]; tp.rel = true; } else if (tp.n >= 3) { tp.ux = tp.x; tp.uy = tp.y; tp.rel = true; } tp.n = 0; tp.down = false; tp.up = millis(); }
}
/* turns the picture half around, and the touch with it */
static void turnPicture() { landed(); flip = !flip; prefs.putBool("flip", flip); cal.a = -cal.a; cal.b = -cal.b; cal.c = W - 1 - cal.c; cal.d = -cal.d; cal.e = -cal.e; cal.f = H - 1 - cal.f; if (cal.ok) prefs.putBytes("cal", &cal, sizeof cal); fresh = true; }
/* 4 touched rings give the real position of the finger */
static bool fit(const float R[4][2], const float S_[4][2]) {
  double M_[3][3] = {}, U[3] = {}, V[3] = {}; for (int i = 0; i < 4; i++) { double r[3] = {R[i][0], R[i][1], 1}; for (int j = 0; j < 3; j++) { for (int k = 0; k < 3; k++) M_[j][k] += r[j] * r[k]; U[j] += r[j] * S_[i][0]; V[j] += r[j] * S_[i][1]; } }
  auto det = [](double m[3][3]) { return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); }; double D = det(M_), o[2][3]; if (fabs(D) < 1) return false;
  for (int q = 0; q < 2; q++) for (int k = 0; k < 3; k++) { double N[3][3]; memcpy(N, M_, sizeof N); for (int j = 0; j < 3; j++) N[j][k] = q ? V[j] : U[j]; o[q][k] = det(N) / D; }
  Cal n; n.a = o[0][0]; n.b = o[0][1]; n.c = o[0][2]; n.d = o[1][0]; n.e = o[1][1]; n.f = o[1][2]; float worst = 0; for (int i = 0; i < 4; i++) worst = max(worst, max(fabsf(n.a * R[i][0] + n.b * R[i][1] + n.c - S_[i][0]), fabsf(n.d * R[i][0] + n.e * R[i][1] + n.f - S_[i][1])));
  Serial.printf("CAL worst %.1f dots, %.4f %.4f %.0f %.4f %.4f %.0f\n", worst, n.a, n.b, n.c, n.d, n.e, n.f); if (worst > 16) return false; n.ok = 1; cal = n; prefs.putBytes("cal", &cal, sizeof cal); return true;
}

/* ---------- buttons and knob ---------- */
struct Btn { int pin; bool on = false, hit = false, off = false; uint32_t t = 0, hold = 0; void read() { bool v = hold ? millis() < hold : digitalRead(pin) == LOW; if (v != on && (hold || millis() - t > 18)) { on = v; t = millis(); (v ? hit : off) = true; if (!v) hold = 0; } } };
static Btn red{BTN_RED}, blue{BTN_BLUE}, press{KN_SW}; static volatile int knobRaw = 0; static volatile uint8_t kst = 0; static int turn = 0, knobWay = 1, fakeTurn = 0;
static void IRAM_ATTR knobISR() { static const DRAM_ATTR int8_t Q[16] = {0, -1, 1, 0, 1, 0, 0, -1, -1, 0, 0, 1, 0, 1, -1, 0}; kst = (kst << 2 | digitalRead(KN_CLK) << 1 | digitalRead(KN_DT)) & 15; knobRaw = knobRaw + Q[kst]; }
static void readKnob() { static int last = 0; int k = knobRaw; turn = (k - last) / 4; last += turn * 4; turn = turn * knobWay + fakeTurn; fakeTurn = 0; }
static void seen() { tp.tap = tp.rel = false; red.hit = red.off = blue.hit = blue.off = press.hit = press.off = false; }

/* ---------- light bar behind the LUMEN sign: sent only when it changes ---------- */
static rmt_data_t sym[8 * 24]; static bool barOk = false;
static void bar(const uint32_t c[8]) { static uint32_t was[8] = {1}; if (!barOk || !memcmp(was, c, sizeof was)) return; memcpy(was, c, sizeof was); int n = 0; for (int i = 0; i < 8; i++) { uint32_t v = (c[i] >> 8 & 255) << 16 | (c[i] >> 16 & 255) << 8 | (c[i] & 255); for (int b = 23; b >= 0; b--, n++) { bool h = v >> b & 1; sym[n].level0 = 1; sym[n].duration0 = h ? 8 : 4; sym[n].level1 = 0; sym[n].duration1 = h ? 4 : 8; } } rmtWrite(BAR, sym, 8 * 24, RMT_WAIT_FOR_EVER); }

/* ---------- sound. The microphone runs at 48 kHz for the Mac, and is made 16 kHz for talking. The speaker runs at 48 kHz: small arcade notes, the robot's voice from the server, or what you said ---------- */
constexpr int RATE = 16000, OUTR = 48000, RECN = RATE * 8, VOICEN = 24000 * 40; enum Wave : uint8_t { REST, SQUARE, TRI, NOISE, FALL }; struct Note { uint16_t f, ms; Wave w; uint8_t v; };
static I2SClass mic, spk; static QueueHandle_t notes; static StreamBufferHandle_t talkBuf; static int16_t *rec, *voice_; static volatile int recLen = 0, vol = 6; static volatile uint32_t vIn = 0, vOut = 0; static volatile bool recOn = false, parrot = false, talkOn = false, voiceEnd = true, speaking = false; static volatile float micLev = 0, outLev = 0, recPeak = 0; static void (*micSender)(const int16_t *) = nullptr;
static void play(std::initializer_list<Note> L, bool cut = true) { if (cut) xQueueReset(notes); for (const Note &n : L) xQueueSend(notes, &n, 0); }
/* the voice from the server, 24 kHz. It waits here until it is spoken */
static void voicePut(const int16_t *s, int n) { for (int i = 0; i < n; i++) { if (vIn - vOut >= uint32_t(VOICEN)) return; voice_[vIn % VOICEN] = s[i]; vIn = vIn + 1; } }
/* which letters of the answer belong to which part of the voice. voiceDrop: after a stop, sound that is still on its way is thrown away until the server says "end" */
struct Mark { uint32_t at, len; uint16_t from, to; }; static Mark marks[64]; static volatile uint32_t nMark = 0; static volatile bool voiceDrop = false;
static void markPut(int from, int to, int len) { marks[nMark % 64] = {uint32_t(vIn), uint32_t(max(len, 1)), uint16_t(from), uint16_t(to)}; nMark = nMark + 1; }
/* how many letters are already spoken */
static int spokenTo() { const uint32_t n = nMark, o = vOut; int p = 0; for (uint32_t k = n > 64 ? n - 64 : 0; k < n; k++) { const Mark m = marks[k % 64]; if (int32_t(o - m.at) < 0 || (o == m.at && !speaking)) break; p = m.from + int((m.to - m.from) * min(1.f, float(o - m.at) / m.len)); } return p; }
static void voiceStop() { vOut = uint32_t(vIn); voiceEnd = true; speaking = false; }
static void micTask(void *) {
  static int32_t b[960]; static int16_t w[480], t[160]; float dc = 0, h[6] = {}; static const float F[7] = {.045f, .125f, .205f, .25f, .205f, .125f, .045f}; int have = 0;
  for (;;) { size_t n = mic.readBytes((char *)b + have, sizeof b - have); if (!n) { delay(3); continue; } have += n; if (have < int(sizeof b)) continue; have = 0; float s = 0;
    for (int i = 0; i < 480; i++) { float v = b[i * 2] / 65536.f; dc += (v - dc) * .0013f; v -= dc; s += v * v; w[i] = constrain(v * 8, -32700.f, 32700.f); if (i % 3 == 2) { float a = v * F[6]; for (int k = 0; k < 6; k++) a += h[k] * F[k]; t[i / 3] = constrain(a * 6, -32700.f, 32700.f); } for (int k = 0; k < 5; k++) h[k] = h[k + 1]; h[5] = v; }
    micLev = micLev * .75f + sqrtf(s / 480) * .25f; if (micSender) micSender(w); if (talkOn) xStreamBufferSend(talkBuf, t, sizeof t, 0); if (recOn && recLen + 160 <= RECN) { memcpy(rec + recLen, t, sizeof t); if (recLen > RATE / 20) for (int i = 0; i < 160; i++) recPeak = max(float(recPeak), fabsf(float(t[i]))); recLen = recLen + 160; } }
}
static void spkTask(void *) {
  static int16_t b[480]; Note n{}; int left = 0, all = 1; float ph = 0, pos = 0, hold = 0, vp = 0, soft = 0;
  for (;;) { float loud = vol * vol * 1.f / 100, e = 0; if (!speaking && vIn != vOut && (vIn - vOut > 24000 / 5 || voiceEnd)) { speaking = true; vp = 0; } 
    for (int i = 0; i < 240; i++) { float v = 0;
      if (speaking) { uint32_t o = vOut; if (vIn == o) { speaking = false; } else { float a = voice_[o % VOICEN], c = vIn - o > 1 ? voice_[(o + 1) % VOICEN] : a; v = (a + (c - a) * vp) * loud * .95f; vp += .5f; if (vp >= 1) { vp -= 1; vOut = o + 1; } } }
      else if (parrot) { int k = pos; if (k >= recLen - 1 || !rec) { parrot = false; pos = 0; } else { float g = min(20.f, 22000 / max(400.f, float(recPeak))); v = (rec[k] + (rec[k + 1] - rec[k]) * (pos - k)) * g * loud; pos += 1.28f / 3; } }
      if (!parrot) { pos = RATE / 20; if (left <= 0) { if (xQueueReceive(notes, &n, 0) == pdTRUE) all = left = max(1, n.ms * (OUTR / 1000)); } if (left > 0) { float u = 1 - left * 1.f / all, f = n.w == FALL ? n.f * (1 - u * .8f) : n.f; ph += f / OUTR; ph -= int(ph); if (n.w == NOISE && ph < f / OUTR) hold = random(-100, 100) / 100.f; float w = n.w == REST ? 0 : n.w == NOISE ? hold : n.w == TRI ? 4 * fabsf(ph - .5f) - 1 : ph < .5f ? .6f : -.6f; v = v * .6f + w * n.v * 130 * loud * min(1.f, min(u * all / 120, left / 180.f)) * (1 - u * .55f); left--; } }
      soft += (v - soft) * .55f; v = soft; e = max(e, fabsf(v)); b[i * 2] = b[i * 2 + 1] = constrain(v, -30000.f, 30000.f); }
    outLev = outLev * .7f + e * .3f; spk.write((uint8_t *)b, sizeof b); }
}
static void light(int pct) { ledcWrite(TFT_LED, pct >= 100 ? 255 : pct * pct * 255 / 10000 + 3); }
static void hwBegin() {
  prefs.begin("arcade"); if (prefs.getBytesLength("cal") == sizeof cal) prefs.getBytes("cal", &cal, sizeof cal); flip = prefs.getBool("flip", false); ledcAttach(TFT_LED, 20000, 8); ledcWrite(TFT_LED, 0); for (int p : {BTN_RED, BTN_BLUE, KN_CLK, KN_DT, KN_SW}) pinMode(p, INPUT_PULLUP);
  rec = (int16_t *)ps_malloc(RECN * 2); voice_ = (int16_t *)ps_malloc(VOICEN * 2); talkBuf = xStreamBufferCreateWithCaps(32000, 2, MALLOC_CAP_SPIRAM); screenBegin(); attachInterrupt(KN_CLK, knobISR, CHANGE); attachInterrupt(KN_DT, knobISR, CHANGE); barOk = rmtInit(BAR, RMT_TX_MODE, RMT_MEM_NUM_BLOCKS_1, 10000000); notes = xQueueCreate(64, sizeof(Note));
  mic.setPins(MIC_SCK, MIC_WS, -1, MIC_SD); if (mic.begin(I2S_MODE_STD, OUTR, I2S_DATA_BIT_WIDTH_32BIT, I2S_SLOT_MODE_STEREO)) xTaskCreatePinnedToCore(micTask, "mic", 6144, nullptr, 7, nullptr, 0); spk.setPins(AMP_BCLK, AMP_LRC, AMP_DIN); if (spk.begin(I2S_MODE_STD, OUTR, I2S_DATA_BIT_WIDTH_16BIT, I2S_SLOT_MODE_STEREO)) xTaskCreatePinnedToCore(spkTask, "spk", 4096, nullptr, 6, nullptr, 0);
}
