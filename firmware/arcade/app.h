/* Lumen Arcade: the pages of the robot. Red = talk or shoot, blue = back home, knob = loudness or choose, press the knob = OK */
#pragma once
#include <WiFi.h>
#include <time.h>
#include <sys/time.h>
#include "hw.h"
enum Page : uint8_t { HOME, MENU, FACE, TALK, TIMER, GAME, LIGHT, SET, WIFI, KEYS, CAL, ALARM_ };
static const char *PAGE[] = {"home", "menu", "face", "talk", "timer", "game", "light", "set", "wifi", "keys", "cal", "alarm"};
static Page page = HOME; static uint32_t t0 = 0, volT = 0, lastUse = 0, now_ = 0; static int sel = 0; static float since() { return (now_ - t0) / 1000.f; }

/* ---------- sounds ---------- */
static void sTick() { play({{1200, 18, SQUARE, 40}}); }
static void sTap() { play({{880, 30, SQUARE, 55}, {1320, 45, SQUARE, 55}}); }
static void sBack() { play({{880, 30, SQUARE, 50}, {587, 50, SQUARE, 50}}); }
static void sHello() { play({{523, 90, TRI, 90}, {659, 90, TRI, 90}, {784, 90, TRI, 90}, {1047, 240, TRI, 100}}); }
static void sHappy() { play({{988, 60, SQUARE, 60}, {1319, 160, SQUARE, 60}}); }
static void sBad() { play({{220, 130, SQUARE, 60}, {165, 220, SQUARE, 60}}); }

static void go(Page p, bool sound = true) { if (p == page && t0) return; if (sound) p == HOME ? sBack() : sTap(); page = p; t0 = millis(); sel = 0; Serial.printf("PAGE %s\n", PAGE[p]); }

/* ---------- places you can touch: drawn in one round, used in the next ---------- */
struct Hit { int16_t x, y, w, h, id; }; static Hit hits[64]; static int nHit = 0; static int tapId = -1;
static void hit(int x, int y, int w, int h, int id) { if (nHit < 64) hits[nHit++] = {int16_t(x), int16_t(y), int16_t(w), int16_t(h), int16_t(id)}; }
static int hitAt(int x, int y) { for (int i = nHit - 1; i >= 0; i--) { const Hit &q = hits[i]; if (x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h) return q.id; } return -1; }
static bool held(int id) { return tp.down && hitAt(tp.x, tp.y) == id; }
static void button(int x, int y, int w, int h, const String &s, int id, bool gold = false, bool on = false) { bool d = held(id); panel(x, y, w, h, gold ? (d ? FG : GOLD) : d ? VIO : BOX, gold ? GOLD : on ? GOLD : VIO); mid(S, x + w / 2, y + h / 2 - 7, s, gold ? DARK : on ? GOLD : FG); hit(x, y, w, h, id); }
static void title(const String &s) { rect(0, 0, W, 34, BOX); rect(0, 34, W, 2, VIO); text(M, 12, 8, s, GOLD); button(258, 3, 58, 28, "Home", 99); }

/* ---------- time and Wi-Fi ---------- */
static bool clockOk() { return time(nullptr) > 1700000000; }
static String two(int v) { return v < 10 ? "0" + String(v) : String(v); }
static String wantSsid; static uint32_t wifiT = 0; static int8_t wifiSay = 0; /* 1 = connecting, 2 = wrong password, 3 = not found */
static bool online() { return WiFi.status() == WL_CONNECTED; }
static void wifiGo(const String &name, const String &pass) { wantSsid = name; wifiSay = 1; wifiT = millis(); WiFi.disconnect(); delay(50); WiFi.begin(name.c_str(), pass.length() ? pass.c_str() : nullptr); }
static void wifiLoop() { static bool was = false; bool on = online(); if (on != was) { was = on; Serial.printf("WIFI %s\n", on ? "connected" : "lost"); if (on) { wifiSay = 0; configTime(7 * 3600, 0, "pool.ntp.org", "time.google.com"); if (page == WIFI || page == KEYS) sHappy(); } } if (wifiSay == 1 && millis() - wifiT > 15000) { wl_status_t s = WiFi.status(); wifiSay = s == WL_NO_SSID_AVAIL ? 3 : 2; sBad(); } }

/* big clear numbers of 7 x 9 blocks, for the clock and the timer */
static const char *NUM[12][9] = {{".#####.", "#######", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."}, {"...##..", "..###..", ".####..", "...##..", "...##..", "...##..", "...##..", ".######", ".######"}, {".#####.", "#######", "##...##", ".....##", "...###.", "..###..", ".###...", "#######", "#######"}, {".#####.", "#######", "##...##", ".....##", "..####.", ".....##", "##...##", "#######", ".#####."}, {"....##.", "...###.", "..####.", ".##.##.", "##..##.", "#######", "#######", "....##.", "....##."}, {"#######", "#######", "##.....", "######.", "#######", ".....##", "##...##", "#######", ".#####."}, {"..####.", ".#####.", "##.....", "######.", "#######", "##...##", "##...##", "#######", ".#####."}, {"#######", "#######", ".....##", "....##.", "....##.", "...##..", "...##..", "..##...", "..##..."}, {".#####.", "#######", "##...##", "##...##", ".#####.", "##...##", "##...##", "#######", ".#####."}, {".#####.", "#######", "##...##", "##...##", "#######", ".######", ".....##", ".#####.", ".####.."}, {"..", "..", "##", "##", "..", "##", "##", "..", ".."}, {".....", ".....", ".....", ".....", "#####", ".....", ".....", ".....", "....."}};
static int numAt(char c) { return c >= '0' && c <= '9' ? c - '0' : c == ':' ? 10 : 11; }
static int bigW(const String &s, int u) { int w = -u; for (char c : s) w += (strlen(NUM[numAt(c)][0]) + 1) * u; return w; }
static void big(int x, int y, int u, const String &s, uint16_t c) { for (char ch : s) { int k = numAt(ch); sprite(NUM[k], 9, x, y, u, {{'#', c}}); x += (strlen(NUM[k][0]) + 1) * u; } }

/* ---------- timer: runs on every page ---------- */
static int tMin = 5; static int32_t tLeft = 0; static uint32_t tEnd = 0; static bool tRun = false;
static int32_t timerLeft() { return tRun ? int32_t(tEnd - millis()) : tLeft; }
static String mmss(int32_t ms) { int s = max<int32_t>(0, ms + 999) / 1000; return s >= 3600 ? String(s / 3600) + ":" + two(s / 60 % 60) : two(s / 60) + ":" + two(s % 60); }

/* ---------- the little space friend ---------- */
static const char *INV[] = {"..#.....#..", "...#...#...", "..#######..", ".##.###.##.", "###########", "#.#######.#", "#.#.....#.#", "...##.##..."}, *INJ[] = {"..#.....#..", "#..#...#..#", "#.#######.#", "###.###.###", "###########", ".#########.", "..#.....#..", ".#.......#."};
/* look -1, 0, 1; mood 0 = normal, 1 = happy, 2 = sleeps, 3 = listens; talk 0 to 1 opens the mouth */
static void friend_(int cx, int cy, int u, int look, int mood, float talk, bool jump, bool blink) {
  int x = cx - 11 * u / 2, y = cy - 4 * u; const uint16_t c = mood == 3 ? CYAN : PINK; sprite(jump ? INJ : INV, 8, x, y, u, {{'#', c}}); for (int s : {3, 7}) { rect(x + s * u, y + 3 * u, u, u, c); if (mood == 2 || blink) rect(x + s * u, y + 3 * u + u / 2, u, max(2, u / 6), DARK); else if (mood == 1) { rect(x + s * u, y + 3 * u + u / 3, u / 3, u / 2, DARK); rect(x + s * u + u / 3, y + 3 * u + u / 8, u / 3, u / 3, DARK); rect(x + s * u + 2 * u / 3, y + 3 * u + u / 3, u / 3, u / 2, DARK); } else { rect(x + s * u + look * u / 4, y + 3 * u, u, u, DARK); rect(x + s * u + look * u / 3 + u / 2, y + 3 * u + u / 5, u / 4, u / 4, FG); } }
  int m = constrain(int(talk * u), 0, u); if (m > 1) rect(x + 5 * u - u / 2, y + 5 * u - m / 2 + u / 4, 2 * u, m, DARK); else if (mood == 1) { rect(x + 5 * u - u / 2, y + 4 * u + u / 2, 2 * u, u / 4, DARK); rect(x + 5 * u - u / 2 - u / 4, y + 4 * u + u / 4, u / 4, u / 4, DARK); rect(x + 6 * u + u / 2, y + 4 * u + u / 4, u / 4, u / 4, DARK); }
}
static bool blinkNow() { return now_ % 4300 < 130; }

/* ---------- pages ---------- */
static void star(int x, int y, float k) { uint16_t c = mix(fb[y * W + x], FG, int(15 * k)); rect(x, y, 2, 2, c); if (k > .55f) { rect(x - 2, y, 2, 2, c); rect(x + 2, y, 2, 2, c); rect(x, y - 2, 2, 2, c); rect(x, y + 2, 2, 2, c); } }
static void drawHome() {
  sky(0); const int16_t ST[][2] = {{66, 36}, {222, 12}, {286, 92}, {248, 74}, {26, 98}, {110, 112}, {306, 24}}; for (int i = 0; i < 7; i++) star(ST[i][0], ST[i][1], max(0.f, sinf(now_ / 700.f + i * 2.1f)));
  uint32_t f = now_ % 23000; if (f < 700) for (int i = 0; i < 8; i++) { int x = 300 - f / 5 - (-i) * 5, y = 12 + f / 11 - i * 2; if (x > 0 && x < W) px(x, y, mix(BG, FG, 15 - i * 2)), px(x + 1, y, mix(BG, FG, 15 - i * 2)); } for (int i = 0; i < 3; i++) rect((40 + i * 105 + int(14 * sinf(now_ / 1900.f + i * 2))) & ~1, (190 + int(9 * sinf(now_ / 1300.f + i))) & ~1, 2, 2, sinf(now_ / 400.f + i * 3) > 0 ? GOLD : rgb(0x7a6a3a));
  time_t t = time(nullptr); tm q; localtime_r(&t, &q); shade(12, 16, 150, 76, BOX, 8); static const char *DY[] = {"Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"}, *MO[] = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};
  if (clockOk()) { big(20, 25, 4, two(q.tm_hour) + ":" + two(q.tm_min), FG); text(S, 22, 70, String(DY[q.tm_wday]) + " " + q.tm_mday + " " + MO[q.tm_mon], GOLD); } else { big(20, 25, 4, "--:--", FG); text(S, 22, 70, "Set up Wi-Fi", GOLD); }
  hit(0, 0, W, H, 1); button(12, 204, 74, 28, "Menu", 2); if (tRun || tLeft) button(94, 204, 86, 28, mmss(timerLeft()), 3, false, true); if (!online() && wifiSay != 1) button(226, 204, 84, 28, "Wi-Fi", 4, false, !clockOk());
  if (tapId == 1) go(FACE); if (tapId == 2 || press.hit) go(MENU); if (tapId == 3) go(TIMER); if (tapId == 4) go(WIFI);
}
static const char *TI[][8] = {{"..#..#..", ".######.", "##.##.##", "########", "#.####.#", "#.#..#.#", "..#..#..", "........"}, {".######.", "..#..#..", "..####..", "...##...", "...##...", "..#..#..", "..####..", ".######."}, {"...##...", "..####..", "..####..", ".######.", "########", "########", "##.##.##", "#......#"}, {"...##...", ".#.##.#.", "..####..", "########", "########", "..####..", ".#.##.#.", "...##..."}, {".######.", "#......#", "..####..", ".#....#.", "...##...", "...##...", "........", "...##..."}, {"..#..#..", "########", "..#..#..", ".#....#.", "########", ".#....#.", "...##...", "########"}};
static void drawMenu() {
  rect(0, 0, W, H, BG); title("Menu"); static const char *N[] = {"Friend", "Timer", "Game", "Sign light", "Wi-Fi", "Settings"}; static const uint16_t CO[] = {PINK, GOLD, CYAN, GOLD, GREEN, LAV}; static const Page TO[] = {FACE, TIMER, GAME, LIGHT, WIFI, SET};
  if (turn) { sel = (sel + turn % 6 + 6) % 6; sTick(); }
  for (int i = 0; i < 6; i++) { int x = 10 + i % 3 * 102, y = 46 + i / 3 * 96; panel(x, y, 96, 88, held(i) ? VIO : i == sel ? rgb(0x2a1f5c) : BOX, i == sel ? GOLD : VIO); sprite(TI[i], 8, x + 28, y + 12, 5, {{'#', CO[i]}}); mid(S, x + 48, y + 66, N[i], FG); hit(x, y, 96, 88, i); if (tapId == i || (press.hit && i == sel)) { go(TO[i]); return; } }
}
struct Heart { float x, y; uint32_t t; }; static Heart hearts[5];
static bool nightNow() { if (!clockOk()) return false; time_t t = time(nullptr); tm q; localtime_r(&t, &q); int m = q.tm_hour * 60 + q.tm_min; return m >= 22 * 60 + 30 || m < 6 * 60; }
static const char *HRT[] = {".#.#.", "#####", "#####", ".###.", "..#.."};
static uint32_t petT = 0;
static void drawFace() {
  sky(9); hit(0, 0, W, H, 1); bool happy = now_ - petT < 1600 && petT, sleeps = nightNow() && now_ - lastUse > 25000; int k = now_ / 2600 % 5, look = tp.down ? constrain((tp.x - 160) / 50, -1, 1) : k == 1 ? -1 : k == 3 ? 1 : 0, bob = happy ? -int(14 * fabsf(sinf((now_ - petT) / 200.f))) : int(3 * sinf(now_ / 600.f));
  friend_(160, 112 + bob, 12, look, happy ? 1 : sleeps ? 2 : 0, 0, happy && (now_ / 200) % 2, blinkNow()); if (sleeps) for (int i = 0; i < 3; i++) { float u = fmodf(now_ / 2400.f + i / 3.f, 1); text(M, 232 + int(u * 26), 80 - int(u * 40), "z", mix(BG, LAV, int(15 * (1 - u)))); }
  for (Heart &h : hearts) if (h.t && now_ - h.t < 1400) { float u = (now_ - h.t) / 1400.f; sprite(HRT, 5, h.x + 6 * sinf(u * 9), h.y - u * 60, 3, {{'#', mix(PINK, BG, int(u * 13))}}); }
  if (tapId == 1) { petT = now_; for (int i = 0; i < 5; i++) hearts[i] = {float(tp.x - 30 + random(60)), float(tp.y - random(24)), now_ + i * 90}; sHappy(); } button(12, 204, 74, 28, "Menu", 2); mid(S, 214, 212, "Hold red and speak", MUT); if (tapId == 2 || press.hit) go(MENU);
}
/* talk: until the voice service is there, the friend repeats you in its own voice, and says so */
static int talkS = 0; static uint32_t talkT = 0;
static void talkStart() { play({{1047, 40, TRI, 70}, {1568, 60, TRI, 70}}); parrot = recOn = false; recLen = 0; recPeak = 0; talkS = 0; talkT = millis(); if (page != TALK) go(TALK, false); }
static void drawTalk() {
  sky(12); float s = (now_ - talkT) / 1000.f; if (red.hit && talkS != 0) talkStart();
  if (talkS == 0) { if (s > .24f && s < 7.8f && red.on) recOn = true; float l = constrain(log10f(micLev / 8 + 1) * .55f, 0.f, 1.f); friend_(160, 84, 9, 0, 3, 0, false, blinkNow()); panel(20, 148, 280, 76, BOX, CYAN); mid(M, 160, 158, "I am listening", FG); for (int i = 0; i < 24; i++) { int h = 4 + int(24 * l * (.4f + .6f * fabsf(sinf(now_ / 90.f + i * 1.3f)))); rect(40 + i * 10, 204 - h / 2, 6, h, i % 2 ? CYAN : LAV); } if ((!red.on && s > .6f) || s > 7.9f) { recOn = false; talkS = recPeak > 240 && recLen > RATE / 2 ? 1 : 2; talkT = now_; if (talkS == 1) parrot = true; else sBad(); Serial.printf("TALK %.1f s peak %.0f\n", s, float(recPeak)); } }
  else { bool sp = parrot; friend_(160, 78 + (sp ? int(2 * sinf(now_ / 90.f)) : 0), 9, 0, talkS == 1 ? 1 : 0, sp ? constrain(outLev / 7000, 0.f, 1.f) : 0, false, blinkNow()); panel(20, 136, 280, 92, BOX, VIO); if (talkS == 1) { mid(M, 160, 146, sp ? "I say what you say" : "That was fun", FG); mid(R, 160, 174, "I cannot think yet. My brain", LAV); mid(R, 160, 190, "on the server comes next.", LAV); } else { mid(M, 160, 146, "I did not hear you", FG); mid(R, 160, 174, "Hold the red button, speak,", LAV); mid(R, 160, 190, "then let go.", LAV); } mid(S, 160, 209, "Red: again   Blue: home", GOLD); if (!sp && s > 14) go(FACE, false); }
}
static void drawTimer() {
  sky(12); title("Timer"); bool set = !tRun && !tLeft; if (turn && set) { int st = abs(turn) > 2 ? 5 : 1; tMin = constrain(tMin + turn * st, 1, 180); sTick(); } int32_t l = set ? tMin * 60000 : timerLeft(), a = tMin * 60000; float u = constrain(l * 1.f / a, 0.f, 1.f);
  panel(48, 50, 224, 92, BOX, tRun ? GOLD : VIO); { String q = mmss(l); int u = q.length() > 5 ? 4 : 5; big(160 - bigW(q, u) / 2, 62 + (5 - u) * 4, u, q, FG); } for (int i = 0; i < 20; i++) rect(62 + i * 10, 122, 7, 8, i < u * 20 ? GOLD : DIM); mid(R, 160, 150, set ? "Turn the knob to set the minutes" : tRun ? "Blue goes home, the timer runs on" : "Paused", LAV);
  if (set) { button(16, 178, 58, 44, "- 1", 5); button(246, 178, 58, 44, "+ 1", 6); if (tapId == 5) tMin = max(1, tMin - 1), sTick(); if (tapId == 6) tMin = min(180, tMin + 1), sTick(); } else { button(16, 178, 90, 44, "Stop", 7); if (tapId == 7) { tRun = false; tLeft = 0; sBack(); } } int bx = set ? 90 : 122; button(bx, 178, set ? 140 : 182, 44, tRun ? "Pause" : set ? "Start" : "Go on", 8, true); if (tapId == 8 || press.hit || red.hit) { if (tRun) { tLeft = max<int32_t>(1000, timerLeft()); tRun = false; sBack(); } else { tEnd = millis() + (set ? tMin * 60000 : tLeft); tRun = true; sHappy(); } }
}
static void drawAlarm() { sky(10); int b = abs(int(12 * sinf(now_ / 160.f))); friend_(160, 92 - b, 11, 0, 1, 0, b > 6, false); panel(50, 156, 220, 66, (now_ / 400) % 2 ? VIO : BOX, GOLD); mid(T, 160, 164, "Time is up!", FG); mid(R, 160, 196, "Press anything to stop", GOLD); if (uint32_t(now_ - volT) > 1000) { static uint32_t q; if (now_ - q > 1100) { q = now_; play({{1047, 110, SQUARE, 80}, {0, 50, REST, 0}, {1047, 110, SQUARE, 80}, {0, 50, REST, 0}, {1568, 260, SQUARE, 85}}); } } hit(0, 0, W, H, 1); if ((tapId == 1 || red.hit || press.hit || blue.hit || since() > 90) && since() > .4f) { xQueueReset(notes); go(HOME); } }

/* ---------- game: the knob moves, red shoots ---------- */
struct Foe { float x, y; bool on; }; static Foe foes[18]; struct Shot { float x, y; bool on; }; static Shot shots[3], bombs[4]; static float shipX = 160, dir = 1; static int score = 0, best = 0, lives = 3, wave = 1; static uint8_t gs = 0; static uint32_t gT = 0, boomT = 0; static float boomX, boomY;
static const char *SHIP[] = {"...#...", "..###..", "#######", "#######"}; static const uint16_t ROWC[] = {PINK, LAV, CYAN};
static void newWave() { for (int i = 0; i < 18; i++) foes[i] = {50.f + i % 6 * 37, 50.f + i / 6 * 24, true}; dir = 1; for (Shot &s : shots) s.on = false; for (Shot &s : bombs) s.on = false; }
static void newGame() { score = 0; lives = 3; wave = 1; shipX = 160; newWave(); gs = 1; sHello(); }
static void gameTick() {
  int left = 0; bool edge = false; for (Foe &f : foes) left += f.on; float sp = .55f + wave * .18f + (18 - left) * .07f; for (Foe &f : foes) if (f.on) { f.x += dir * sp; if (f.x > 302 || f.x < 18) edge = true; } if (edge) { dir = -dir; for (Foe &f : foes) { f.x += dir * sp * 2; f.y += 7; } }
  for (Shot &s : shots) if (s.on) { s.y -= 6; if (s.y < 38) s.on = false; for (Foe &f : foes) if (s.on && f.on && fabsf(s.x - f.x) < 14 && fabsf(s.y - f.y) < 11) { f.on = s.on = false; score += 10; boomX = f.x; boomY = f.y; boomT = now_; play({{700, 140, FALL, 70}}); left--; } }
  if (random(1000) < 9 + wave * 5) { int k = random(18); if (foes[k].on) for (Shot &b : bombs) if (!b.on) { b = {foes[k].x, foes[k].y + 8, true}; break; } } bool dead = false; for (Shot &b : bombs) if (b.on) { b.y += 2.2f + wave * .25f; if (b.y > 236) b.on = false; else if (b.y > 212 && fabsf(b.x - shipX) < 13) { b.on = false; dead = true; } } for (Foe &f : foes) if (f.on && f.y > 200) { dead = true; lives = 1; }
  if (dead) { play({{0, 260, NOISE, 90}, {330, 300, FALL, 80}}); boomX = shipX; boomY = 220; boomT = now_; if (--lives <= 0) { gs = 2; gT = now_; if (score > best) { best = score; prefs.putInt("best", best); } } } else if (!left) { wave++; newWave(); sHappy(); }
}
static void shoot() { for (Shot &s : shots) if (!s.on) { s = {shipX, 208, true}; play({{1500, 70, FALL, 55}}); return; } }
static void drawGame() {
  rect(0, 0, W, H, rgb(0x090516)); for (int i = 0; i < 40; i++) px(i * 83 % 320, 36 + i * 47 % 200, i % 3 ? DIM : MUT); if (gs == 1) { if (turn) shipX = constrain(shipX + turn * 13.f, 14.f, 306.f); if (tp.down && tp.y > 40) shipX += constrain(tp.x - shipX, -7.f, 7.f); if (red.hit || press.hit || (tp.tap && tp.y > 40)) shoot(); static uint32_t q; while (now_ - q >= 33) { q = now_ - q > 200 ? now_ : q + 33; if (gs == 1) gameTick(); } }
  if (gs) { bool l = (now_ / 380) % 2; for (int i = 0; i < 18; i++) if (foes[i].on) sprite(l ? INJ : INV, 8, foes[i].x - 11, foes[i].y - 8, 2, {{'#', ROWC[i / 6]}}); for (Shot &s : shots) if (s.on) rect(s.x - 1, s.y, 3, 8, GOLD); for (Shot &b : bombs) if (b.on) rect(b.x - 1, b.y, 3, 7, ROSE); if (gs == 1) sprite(SHIP, 4, shipX - 14, 216, 4, {{'#', GOLD}}); if (now_ - boomT < 260 && boomT) for (int i = 0; i < 8; i++) rect(boomX + cosf(i * .785f) * (now_ - boomT) / 14, boomY + sinf(i * .785f) * (now_ - boomT) / 14, 3, 3, i % 2 ? GOLD : FG); }
  text(S, 10, 8, "Score " + String(score), FG); mid(S, 160, 8, "Best " + String(best), GOLD); for (int i = 0; i < lives; i++) sprite(SHIP, 4, 236 - i * 0 + i * 24, 9, 3, {{'#', GOLD}}); rect(0, 30, W, 2, VIO);
  if (gs != 1) { friend_(160, 78, 7, 0, gs == 2 ? 0 : 1, 0, (now_ / 400) % 2, blinkNow()); panel(40, 118, 240, 104, BOX, GOLD); mid(T, 160, 126, gs == 2 ? "Game over" : "Moon invaders", FG); mid(R, 160, 156, gs == 2 ? "You got " + String(score) + " points" : "Knob: move   Red: shoot", LAV); button(80, 178, 160, 34, gs == 2 ? "Play again" : "Start", 8, true); if ((tapId == 8 || red.hit || press.hit) && (gs != 2 || now_ - gT > 900)) newGame(); }
}

/* ---------- sign light ---------- */
static uint8_t lMode = 0, lBright = 2; static const char *LN[] = {"Gold", "Violet", "Pink", "Moon", "Rainbow", "Off"}; static const uint32_t LC[] = {0xffa018, 0x7a30ff, 0xff3090, 0xfff0d0, 0, 0};
static uint32_t scale(uint32_t c, float k) { return uint32_t((c >> 16 & 255) * k) << 16 | uint32_t((c >> 8 & 255) * k) << 8 | uint32_t((c & 255) * k); }
static uint32_t hue(float h) { h -= floorf(h); float r = fabsf(h * 6 - 3) - 1, g = 2 - fabsf(h * 6 - 2), b = 2 - fabsf(h * 6 - 4); return uint32_t(constrain(r, 0.f, 1.f) * 255) << 16 | uint32_t(constrain(g, 0.f, 1.f) * 255) << 8 | uint32_t(constrain(b, 0.f, 1.f) * 255); }
static void lights() {
  static uint32_t q; if (now_ - q < 40) return; q = now_; uint32_t c[8]; float b = .035f * (lBright + 1); for (int i = 0; i < 8; i++) { if (page == ALARM_) c[i] = (now_ / 250 + i) % 2 ? scale(0xffa018, .16f) : scale(0xff3090, .16f); else if (page == TALK && talkS == 0) c[i] = scale(0x30d0ff, b * (.3f + min(1.5f, micLev / 400))); else if (page == TALK && parrot) c[i] = scale(0xff3090, b * (.3f + min(1.5f, float(outLev) / 5000))); else if (lMode == 5 || (nightNow() && page == HOME)) c[i] = 0; else if (lMode == 4) c[i] = scale(hue(now_ / 9000.f + i / 10.f), b); else c[i] = scale(LC[lMode], b * (.8f + .2f * sinf(now_ / 1500.f + i * .5f))); } bar(c);
}
static void drawLight() { rect(0, 0, W, H, BG); title("Sign light"); if (turn) { int v = constrain(lBright + turn, 0, 4); if (v != lBright) { lBright = v; prefs.putUChar("lb", v); sTick(); } } for (int i = 0; i < 6; i++) { int x = 10 + i % 3 * 102, y = 46 + i / 3 * 62; panel(x, y, 96, 54, BOX, lMode == i ? GOLD : VIO); uint16_t c = i == 4 ? CYAN : i == 5 ? DIM : rgb(LC[i]); if (i == 4) for (int k = 0; k < 7; k++) rect(x + 13 + k * 10, y + 10, 10, 14, rgb(hue(k / 7.f))); else rect(x + 13, y + 10, 70, 14, c); mid(S, x + 48, y + 31, LN[i], lMode == i ? GOLD : FG); hit(x, y, 96, 54, i); if (tapId == i) { lMode = i; prefs.putUChar("lm", i); sTap(); } } text(S, 14, 184, "Brightness", LAV); for (int i = 0; i < 5; i++) { rect(110 + i * 28, 182, 22, 18, i <= lBright ? GOLD : DIM); hit(106 + i * 28, 172, 28, 38, 20 + i); if (tapId == 20 + i) { lBright = i; prefs.putUChar("lb", i); sTick(); } } mid(R, 160, 214, "Turn the knob to change it", MUT); }

/* ---------- settings ---------- */
static uint8_t sBright = 4;
static void row(int y, const char *n, int v, int hi, int id) { text(S, 14, y + 12, n, FG); button(136, y, 38, 36, "-", id); button(270, y, 38, 36, "+", id + 1); for (int i = 0; i < hi; i++) rect(182 + i * 82 / hi, y + 10, 82 / hi - 2, 16, i < v ? GOLD : DIM); }
static void setVol(int v) { vol = constrain(v, 0, 10); prefs.putUChar("vol", vol); play({{784, 60, TRI, 90}}); }
static void drawSet() { rect(0, 0, W, H, BG); title("Settings"); row(46, "Loudness", vol, 10, 10); row(88, "Screen light", sBright, 5, 12); if (tapId == 10) setVol(vol - 1); if (tapId == 11) setVol(vol + 1); if (tapId == 12 || tapId == 13) { sBright = constrain(sBright + (tapId == 13 ? 1 : -1), 1, 5); prefs.putUChar("sb", sBright); sTick(); } if (turn) setVol(vol + turn);
  button(14, 134, 142, 40, "Set the touch", 14); button(164, 134, 142, 40, "Turn the picture", 17); button(14, 182, 142, 40, knobWay > 0 ? "Knob: normal" : "Knob: turned", 15); button(164, 182, 142, 40, online() ? WiFi.SSID().substring(0, 16) : String("Set up Wi-Fi"), 16); if (tapId == 17) { turnPicture(); sTap(); } if (tapId == 14) go(CAL); if (tapId == 15) { knobWay = -knobWay; prefs.putChar("kw", knobWay); sTap(); } if (tapId == 16) go(WIFI); }

/* ---------- Wi-Fi. The password is typed only here, it stays in this chip, and it is never sent over USB ---------- */
static String nets[12]; static int8_t rssi[12]; static bool lock_[12]; static int nNet = 0, scanS = 0, top = 0; static String pass; static int kb = 0; static bool showPass = false;
static void scan() { WiFi.scanDelete(); WiFi.scanNetworks(true); scanS = 1; nNet = top = 0; }
static void drawWifi() {
  rect(0, 0, W, H, BG); title("Wi-Fi"); if (since() < .1f && scanS != 1 && wifiSay != 1) scan(); if (scanS == 1) { int n = WiFi.scanComplete(); if (n >= 0) { nNet = 0; for (int i = 0; i < n && nNet < 12; i++) { String s = WiFi.SSID(i); bool dup = !s.length(); for (int k = 0; k < nNet; k++) dup |= nets[k] == s; if (!dup) { nets[nNet] = s; rssi[nNet] = WiFi.RSSI(i); lock_[nNet++] = WiFi.encryptionType(i) != WIFI_AUTH_OPEN; } } scanS = 2; WiFi.scanDelete(); } else if (n == WIFI_SCAN_FAILED && since() > 6) scanS = 2; }
  String s = online() ? "Connected to " + WiFi.SSID().substring(0, 22) : wifiSay == 1 ? "Connecting to " + wantSsid.substring(0, 20) : wifiSay == 2 ? String("No luck. Is the password right?") : wifiSay == 3 ? String("I cannot find that Wi-Fi") : scanS == 1 ? String("Looking for Wi-Fi") + String("...").substring(0, now_ / 400 % 4) : nNet ? String("Tap your Wi-Fi") : String("Nothing found"); text(S, 14, 46, s, online() ? GREEN : wifiSay > 1 ? ROSE : LAV);
  if (turn && nNet > 4) top = constrain(top + turn, 0, nNet - 4); for (int i = 0; i < 4 && top + i < nNet; i++) { int k = top + i, y = 66 + i * 34; bool me = online() && WiFi.SSID() == nets[k]; panel(10, y, 262, 31, held(30 + k) ? VIO : BOX, me ? GREEN : VIO); text(S, 22, y + 9, nets[k].substring(0, 24), FG); for (int b = 0; b < 4; b++) rect(240 + b * 6, y + 21 - b * 4, 4, 4 + b * 4, rssi[k] > -85 + b * 10 ? GOLD : DIM); hit(10, y, 262, 31, 30 + k); if (tapId == 30 + k && !me) { wantSsid = nets[k]; pass = ""; kb = 0; showPass = false; if (lock_[k]) go(KEYS); else wifiGo(wantSsid, ""); return; } }
  if (nNet > 4) { button(278, 66, 34, 64, "up", 20); button(278, 134, 34, 64, "dn", 21); if (tapId == 20) top = max(0, top - 1); if (tapId == 21) top = min(nNet - 4, top + 1); } button(10, 206, 140, 28, "Search again", 22); if (tapId == 22 && scanS != 1) scan(); if (online()) { button(170, 206, 140, 28, "Forget it", 23); if (tapId == 23) { WiFi.disconnect(false, true); sBack(); } }
}
static const char *KB[4][3] = {{"qwertyuiop", "asdfghjkl", "zxcvbnm.-"}, {"QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM,_"}, {"1234567890", "@#$%&*+()", "!?\"':;/=~"}, {"1234567890", "[]{}<>^|\\", "`.,-_+=!?"}};
static void drawKeys() {
  rect(0, 0, W, H, BG); text(S, 10, 6, wantSsid.substring(0, 22), GOLD); button(262, 2, 54, 24, "Back", 98); panel(8, 28, 250, 32, BOX, VIO); String p; for (unsigned i = 0; i < pass.length(); i++) p += showPass || (i == pass.length() - 1 && now_ - t0 < 900) ? pass[i] : '*'; if (p.length() > 27) p = p.substring(p.length() - 27); int e = text(S, 18, 37, pass.length() ? p : String("Type the password"), pass.length() ? FG : MUT); if (pass.length() && now_ / 500 % 2) rect(e + 1, 34, 2, 18, GOLD); button(262, 28, 54, 32, showPass ? "Hide" : "Show", 97);
  for (int r = 0; r < 3; r++) { const char *k = KB[kb][r]; int n = strlen(k), x0 = (W - n * 32) / 2; for (int i = 0; i < n; i++) { bool d = held(200 + k[i]); panel(x0 + i * 32 + 1, 66 + r * 43, 30, 40, d ? GOLD : BOX, VIO); mid(M, x0 + i * 32 + 16, 76 + r * 43, String(k[i]), d ? DARK : FG); hit(x0 + i * 32, 65 + r * 43, 32, 43, 200 + k[i]); } }
  button(4, 197, 56, 39, kb == 0 ? "ABC" : "abc", 90); button(64, 197, 56, 39, kb == 2 ? "[]{}" : "123", 91); button(124, 197, 72, 39, "space", 232); button(200, 197, 50, 39, "del", 92); button(254, 197, 62, 39, "Join", 93, true);
  if (tapId >= 232 && tapId < 330 && pass.length() < 63) { pass += char(tapId - 200); t0 = now_; sTick(); } if (tapId == 92 && pass.length()) { pass.remove(pass.length() - 1); sTick(); } if (tapId == 90) kb = kb == 0 ? 1 : 0, sTick(); if (tapId == 91) kb = kb == 2 ? 3 : 2, sTick(); if (tapId == 97) showPass = !showPass, sTick(); if (tapId == 98) { pass = ""; go(WIFI); } if (tapId == 93) { if (pass.length() < 8) sBad(); else { wifiGo(wantSsid, pass); pass = ""; go(WIFI); } }
}

/* ---------- touch: 4 rings, once ---------- */
static float raw[4][2]; static int ringN = 0; static bool calBad = false; static const float RING[4][2] = {{30, 30}, {290, 30}, {290, 210}, {30, 210}};
static void drawCal() {
  sky(12); mid(T, 160, 74, "Set the touch", GOLD); mid(S, 160, 108, "Press the gold ring", FG); mid(S, 160, 126, "with your nail or a pen", FG); mid(S, 160, 150, calBad ? "That did not fit. Once more" : "Ring " + String(ringN + 1) + " of 4", calBad ? ROSE : LAV); for (int i = 0; i < 4; i++) { bool on = i == ringN; float r = on ? 15 + 2 * sinf(now_ / 160.f) : 9; disc(RING[i][0], RING[i][1], r, i < ringN ? GREEN : on ? GOLD : DIM, i < ringN ? 0 : r - 3); if (on) disc(RING[i][0], RING[i][1], 3, GOLD); } for (int i = 0; i < 5; i++) { float u = (i + fmodf(now_ / 500.f, 1)) / 5, x0 = 160 + (RING[ringN][0] - 160) * .45f, y0 = 120 + (RING[ringN][1] - 120) * .62f; disc(x0 + (RING[ringN][0] - x0) * u * .8f, y0 + (RING[ringN][1] - y0) * u * .8f, 2, GOLD); }
  static float sx, sy; static int n; if (tp.down) { if (tp.tap) sx = sy = n = 0; sx += tp.rx; sy += tp.ry; n++; } else if (n > 3 && since() > .5f) { raw[ringN][0] = sx / n; raw[ringN][1] = sy / n; Serial.printf("RING %d %.0f %.0f from %d\n", ringN, sx / n, sy / n, n); n = 0; ringN++; sHappy(); if (ringN == 4) { ringN = 0; if (fit(raw, RING)) { calBad = false; sHello(); go(HOME, false); } else { calBad = true; sBad(); } } } else if (!tp.n) n = 0;
}
static void drawVol() { if (now_ - volT > 1300 || !volT) return; panel(70, 88, 180, 58, BOX, GOLD); mid(S, 160, 98, "Loudness " + String(vol), FG); for (int i = 0; i < 10; i++) rect(84 + i * 15, 120, 12, 14, i < vol ? GOLD : DIM); }
static void draw() {
  now_ = millis(); tapId = tp.tap ? hitAt(tp.x, tp.y) : -1; nHit = 0; bool use = tp.down || red.hit || blue.hit || press.hit || turn; if (use) lastUse = now_; if (tRun && timerLeft() <= 0) { tRun = false; tLeft = 0; page = MENU; go(ALARM_, false); }
  if (blue.hit && page != ALARM_ && page != CAL) { if (page == TALK) { recOn = parrot = false; } if (page == KEYS) pass = ""; if (page != HOME) go(HOME); } if (tapId == 99) go(HOME); if (red.hit && (page == HOME || page == FACE || page == MENU)) talkStart(); if (turn && (page == HOME || page == FACE || page == TALK || page == ALARM_)) { setVol(vol + turn); volT = now_; }
  static void (*const DRAW[])() = {drawHome, drawMenu, drawFace, drawTalk, drawTimer, drawGame, drawLight, drawSet, drawWifi, drawKeys, drawCal, drawAlarm}; DRAW[page](); drawVol(); tapId = -1; if (now_ - lastUse > 180000 && (page == MENU || page == SET || page == LIGHT || (page == GAME && gs != 1))) go(HOME, false);
  static int lt = -1; int want = nightNow() && now_ - lastUse > 60000 && page != ALARM_ ? 18 : 20 * sBright; if (want != lt) light(lt = want); lights();
}
