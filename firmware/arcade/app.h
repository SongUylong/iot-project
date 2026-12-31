/* Lumen Arcade: the pages of the robot. Red = talk or shoot, blue = back home, knob = loudness or choose, press the knob = OK */
#pragma once
#pragma GCC optimize("O3")
#include <time.h>
#include <sys/time.h>
#include "hw.h"
#include "phone.h"
enum Page : uint8_t { HOME, MENU, FACE, TALK, TIMER, GAME, LIGHT, SET, WIFI, KEYS, CAL, ALARM_, PHONE, SOUND };
static const char *PAGE[] = {"home", "menu", "face", "talk", "timer", "game", "light", "set", "wifi", "keys", "cal", "alarm", "phone", "sound"};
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
struct Hit { int16_t x, y, w, h, id; }; static Hit hits[64]; static int nHit = 0; static int tapId = -1; static Hit old_[64]; static int nOld = 0;
static void hit(int x, int y, int w, int h, int id) { if (nHit < 64) hits[nHit++] = {int16_t(x), int16_t(y), int16_t(w), int16_t(h), int16_t(id)}; }
static int hitAt(int x, int y) { for (int i = nHit - 1; i >= 0; i--) { const Hit &q = hits[i]; if (x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h) return q.id; } return -1; }
static int hitAtOld(int x, int y) { for (int i = nOld - 1; i >= 0; i--) { const Hit &q = old_[i]; if (x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h) return q.id; } return -1; }
static int heldId = -1; static bool held(int id) { return heldId == id; }
static void button(int x, int y, int w, int h, const String &s, int id, bool gold = false, bool on = false) { bool d = held(id); panel(x, y, w, h, gold ? (d ? FG : GOLD) : d ? VIO : BOX, gold ? GOLD : on ? GOLD : VIO); mid(S, x + w / 2, y + h / 2 - 7, s, gold ? DARK : on ? GOLD : FG); hit(x, y, w, h, id); }
static void title(const String &s) { rect(0, 0, W, 34, BOX); rect(0, 34, W, 2, VIO); text(M, 12, 8, s, GOLD); button(258, 3, 58, 28, "Home", 99); }

/* ---------- time and Wi-Fi ---------- */
static bool clockOk() { return time(nullptr) > 1700000000; }
static String two(int v) { return v < 10 ? "0" + String(v) : String(v); }
static uint32_t okT = 0;
static void wifiLoop() { static bool was = false; bool on = online(); scanLoop(); phoneLoop(); if (on != was) { was = on; Serial.printf("WIFI %s\n", on ? "connected" : "lost"); if (on) { wifiSay = 0; okT = millis(); configTime(7 * 3600, 0, "pool.ntp.org", "time.google.com"); if (page == WIFI || page == PHONE) sHello(); } } if (wifiSay == 1 && !on) { uint32_t d = millis() - wifiT; bool listed = false; for (int i = 0; i < nNet; i++) listed |= nets[i] == wantSsid; bool no = WiFi.status() == WL_NO_SSID_AVAIL || (!listed && !wifiWhy) || wifiWhy == 201 || wifiWhy == 210 || wifiWhy == 211 || wifiWhy == 212, bad = wifiWhy == 15 || wifiWhy == 202 || wifiWhy == 204 || wifiWhy == 2; if ((bad && d > 4000) || (no && d > 7000) || d > 20000) { wifiSay = no ? 3 : 2; Serial.printf("WIFI no, reason %d\n", wifiWhy); WiFi.disconnect(false, true); sBad(); } } }

/* big clear numbers of 7 x 9 blocks, for the clock and the timer */
static const char *NUM[12][9] = {{".#####.", "#######", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."}, {"...##..", "..###..", ".####..", "...##..", "...##..", "...##..", "...##..", ".######", ".######"}, {".#####.", "#######", "##...##", ".....##", "...###.", "..###..", ".###...", "#######", "#######"}, {".#####.", "#######", "##...##", ".....##", "..####.", ".....##", "##...##", "#######", ".#####."}, {"....##.", "...###.", "..####.", ".##.##.", "##..##.", "#######", "#######", "....##.", "....##."}, {"#######", "#######", "##.....", "######.", "#######", ".....##", "##...##", "#######", ".#####."}, {"..####.", ".#####.", "##.....", "######.", "#######", "##...##", "##...##", "#######", ".#####."}, {"#######", "#######", ".....##", "....##.", "....##.", "...##..", "...##..", "..##...", "..##..."}, {".#####.", "#######", "##...##", "##...##", ".#####.", "##...##", "##...##", "#######", ".#####."}, {".#####.", "#######", "##...##", "##...##", "#######", ".######", ".....##", ".#####.", ".####.."}, {"..", "..", "##", "##", "..", "##", "##", "..", ".."}, {".....", ".....", ".....", ".....", "#####", ".....", ".....", ".....", "....."}};
static int numAt(char c) { return c >= '0' && c <= '9' ? c - '0' : c == ':' ? 10 : 11; }
static int bigW(const String &s, int u) { int w = -u; for (char c : s) w += (strlen(NUM[numAt(c)][0]) + 1) * u; return w; }
static void big(int x, int y, int u, const String &s, uint16_t c) { for (char ch : s) { int k = numAt(ch); sprite(NUM[k], 9, x, y, u, c); x += (strlen(NUM[k][0]) + 1) * u; } }

/* ---------- timer: runs on every page ---------- */
static int tMin = 5; static int32_t tLeft = 0; static uint32_t tEnd = 0; static bool tRun = false;
static int32_t timerLeft() { return tRun ? int32_t(tEnd - millis()) : tLeft; }
static String mmss(int32_t ms) { int s = max<int32_t>(0, ms + 999) / 1000; return s >= 3600 ? String(s / 3600) + ":" + two(s / 60 % 60) : two(s / 60) + ":" + two(s % 60); }

/* ---------- the little space friend ---------- */
static const char *INV[] = {"..#.....#..", "...#...#...", "..#######..", ".##.###.##.", "###########", "#.#######.#", "#.#.....#.#", "...##.##..."}, *INJ[] = {"..#.....#..", "#..#...#..#", "#.#######.#", "###.###.###", "###########", ".#########.", "..#.....#..", ".#.......#."};
/* the same without holes for the eyes, for the big friend with drawn eyes */
static const char *INF[] = {"..#.....#..", "...#...#...", "..#######..", ".#########.", "###########", "#.#######.#", "#.#.....#.#", "...##.##..."}, *IJF[] = {"..#.....#..", "#..#...#..#", "#.#######.#", "###########", "###########", ".#########.", "..#.....#..", ".#.......#."};
/* look -1, 0, 1; mood 0 = normal, 1 = happy, 2 = sleeps, 3 = listens; talk 0 to 1 opens the mouth */
static void friend_(int cx, int cy, int u, int look, int mood, float talk, bool jump, bool blink) {
  const int x = cx - 11 * u / 2, y = cy - 4 * u; const uint16_t c = mood == 3 ? CYAN : PINK, dk = blend(c, DARK, 10); disc(cx, y + 8.6f * u, 4.2f * u, BG, 0, 3); sprite(jump ? IJF : INF, 8, x, y, u, c, true); const float ey = y + 3.5f * u, r = u * .56f;
  for (int s : {3, 7}) { const float ex = x + (s + .5f) * u; if (mood == 2 || blink) shade(ex - r, ey, 2 * r, max(2, u / 6), DARK, 15); else if (mood == 1) { const int w = max(2, u / 5); for (int i = -3; i <= 3; i++) rect(ex + i * r / 3 - w / 2, ey - r * .35f + abs(i) * abs(i) * r * .09f, w, w, DARK); } else { disc(ex + look * u * .12f, ey, r * 1.12f, DARK); disc(ex + look * u * .2f + r * .34f, ey - r * .36f, max(1.2f, r * .36f), FG); disc(ex + look * u * .2f - r * .3f, ey + r * .42f, max(.8f, r * .17f), FG, 0, 9); } if (mood != 2 && u > 6) disc(ex + (s == 3 ? -1 : 1) * u * .95f, ey + u * .95f, u * .42f, ROSE, 0, 7); }
  const float my = y + 4.75f * u; const int m = int(talk * u * .95f); if (m > 1) { panel(cx - u * .8f, my - m / 2, 1.6f * u, max(m, 3), DARK, dk); } else if (mood == 1) for (int i = -6; i <= 6; i++) rect(cx + i * u * .13f - 1, my + (36 - i * i) * u * .008f - u * .1f, max(2, u / 6), max(2, u / 6), DARK); else if (mood == 0 && u > 6) shade(cx - u * .35f, my, u * .7f, max(2, u / 7), DARK, 11);
}
static bool blinkNow() { return now_ % 4300 < 130; }

/* ---------- pages ---------- */
static void star(float x, float y, float k) { if (k < .05f) return; disc(x, y, 1.3f, FG, 0, 15 * k); if (k > .3f) { const int n = 2 + 4 * k; shade(x - n, y, 2 * n + 1, 1, FG, 9 * k); shade(x, y - n, 1, 2 * n + 1, FG, 9 * k); } }
static void firefly(float x, float y, float k) { disc(x, y, 5, GOLD, 0, 2 * k + .5f); disc(x, y, 2.6f, GOLD, 0, 4 * k + 1); disc(x, y, 1.1f, GOLD, 0, 4 + 11 * k); }
static void drawHome() {
  sky(0); const int16_t ST[][2] = {{66, 36}, {222, 12}, {286, 92}, {248, 74}, {26, 98}, {110, 112}, {306, 24}}; for (int i = 0; i < 7; i++) star(ST[i][0], ST[i][1], max(0.f, sinf(now_ / 900.f + i * 2.1f)));
  uint32_t f = now_ % 23000; if (f < 700) for (int i = 0; i < 14; i++) disc(300 - f / 4.5f + i * 3.2f, 10 + f / 10.f - i * 1.4f, 1.5f - i * .08f, FG, 0, 15 - i); for (int i = 0; i < 4; i++) firefly(34 + i * 84 + 15 * sinf(now_ / 1900.f + i * 2), 186 + 10 * sinf(now_ / 1300.f + i * 1.7f), .5f + .5f * sinf(now_ / 420.f + i * 3));
  time_t t = time(nullptr); tm q; localtime_r(&t, &q); shade(12, 16, 150, 76, BOX, 8); static const char *DY[] = {"Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"}, *MO[] = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};
  if (clockOk()) { big(20, 25, 4, two(q.tm_hour) + ":" + two(q.tm_min), FG); text(S, 22, 70, String(DY[q.tm_wday]) + " " + q.tm_mday + " " + MO[q.tm_mon], GOLD); } else { big(20, 25, 4, "--:--", FG); text(S, 22, 70, "Set up Wi-Fi", GOLD); }
  hit(0, 0, W, H, 1); button(12, 204, 74, 28, "Menu", 2); if (tRun || tLeft) button(94, 204, 86, 28, mmss(timerLeft()), 3, false, true); if (!online() && wifiSay != 1) button(226, 204, 84, 28, "Wi-Fi", 4, false, !clockOk());
  if (tapId == 1) go(FACE); if (tapId == 2 || press.hit) go(MENU); if (tapId == 3) go(TIMER); if (tapId == 4) go(WIFI);
}
static const char *TI[][8] = {{"..#..#..", ".######.", "##.##.##", "########", "#.####.#", "#.#..#.#", "..#..#..", "........"}, {".######.", "..#..#..", "..####..", "...##...", "...##...", "..#..#..", "..####..", ".######."}, {"...##...", "..####..", "..####..", ".######.", "########", "########", "##.##.##", "#......#"}, {"...##...", ".#.##.#.", "..####..", "########", "########", "..####..", ".#.##.#.", "...##..."}, {".######.", "#......#", "..####..", ".#....#.", "...##...", "...##...", "........", "...##..."}, {"..#..#..", "########", "..#..#..", ".#....#.", "########", ".#....#.", "...##...", "########"}};
static void drawMenu() {
  rect(0, 0, W, H, BG); title("Menu"); static const char *N[] = {"Friend", "Timer", "Game", "Sign light", "Wi-Fi", "Settings"}; static const uint16_t CO[] = {PINK, GOLD, CYAN, GOLD, GREEN, LAV}; static const Page TO[] = {FACE, TIMER, GAME, LIGHT, WIFI, SET};
  if (turn) { sel = (sel + turn % 6 + 6) % 6; sTick(); }
  for (int i = 0; i < 6; i++) { int x = 10 + i % 3 * 102, y = 46 + i / 3 * 96; panel(x, y, 96, 88, held(i) ? VIO : i == sel ? rgb(0x2a1f5c) : BOX, i == sel ? GOLD : VIO); sprite(TI[i], 8, x + 28, y + 12, 5, CO[i], true); mid(S, x + 48, y + 66, N[i], FG); hit(x, y, 96, 88, i); if (tapId == i || (press.hit && i == sel)) { go(TO[i]); return; } }
}
struct Heart { float x, y; uint32_t t; }; static Heart hearts[5];
static bool nightNow() { if (!clockOk()) return false; time_t t = time(nullptr); tm q; localtime_r(&t, &q); int m = q.tm_hour * 60 + q.tm_min; return m >= 22 * 60 + 30 || m < 6 * 60; }
static const char *HRT[] = {".#.#.", "#####", "#####", ".###.", "..#.."};
static uint32_t petT = 0;
static void drawFace() {
  sky(9); hit(0, 0, W, H, 1); bool happy = now_ - petT < 1600 && petT, sleeps = nightNow() && now_ - lastUse > 25000; int k = now_ / 2600 % 5, look = tp.down ? constrain((tp.x - 160) / 50, -1, 1) : k == 1 ? -1 : k == 3 ? 1 : 0, bob = happy ? -int(14 * fabsf(sinf((now_ - petT) / 200.f))) : int(3 * sinf(now_ / 600.f));
  friend_(160, 112 + bob, 12, look, happy ? 1 : sleeps ? 2 : 0, 0, happy && (now_ / 200) % 2, blinkNow()); if (sleeps) for (int i = 0; i < 3; i++) { float u = fmodf(now_ / 2400.f + i / 3.f, 1); text(M, 232 + int(u * 26), 80 - int(u * 40), "z", mix(BG, LAV, int(15 * (1 - u)))); }
  for (Heart &h : hearts) if (h.t && now_ - h.t < 1400) { float u = (now_ - h.t) / 1400.f; sprite(HRT, 5, h.x + 6 * sinf(u * 9), h.y - u * 60, 3, mix(ROSE, BG, int(u * 13))); }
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
  int left = 0; bool edge = false; for (Foe &f : foes) left += f.on; float sp = (.55f + wave * .18f + (18 - left) * .07f) * .5f; for (Foe &f : foes) if (f.on) { f.x += dir * sp; if (f.x > 302 || f.x < 18) edge = true; } if (edge) { dir = -dir; for (Foe &f : foes) { f.x += dir * sp * 2; f.y += 7; } }
  for (Shot &s : shots) if (s.on) { s.y -= 3; if (s.y < 38) s.on = false; for (Foe &f : foes) if (s.on && f.on && fabsf(s.x - f.x) < 14 && fabsf(s.y - f.y) < 11) { f.on = s.on = false; score += 10; boomX = f.x; boomY = f.y; boomT = now_; play({{700, 140, FALL, 70}}); left--; } }
  if (random(2000) < 9 + wave * 5) { int k = random(18); if (foes[k].on) for (Shot &b : bombs) if (!b.on) { b = {foes[k].x, foes[k].y + 8, true}; break; } } bool dead = false; for (Shot &b : bombs) if (b.on) { b.y += 1.1f + wave * .13f; if (b.y > 236) b.on = false; else if (b.y > 212 && fabsf(b.x - shipX) < 13) { b.on = false; dead = true; } } for (Foe &f : foes) if (f.on && f.y > 200) { dead = true; lives = 1; }
  if (dead) { play({{0, 260, NOISE, 90}, {330, 300, FALL, 80}}); boomX = shipX; boomY = 220; boomT = now_; if (--lives <= 0) { gs = 2; gT = now_; if (score > best) { best = score; prefs.putInt("best", best); } } } else if (!left) { wave++; newWave(); sHappy(); }
}
static void shoot() { for (Shot &s : shots) if (!s.on) { s = {shipX, 208, true}; play({{1500, 70, FALL, 55}}); return; } }
static void drawGame() {
  rect(0, 0, W, H, rgb(0x090516)); for (int i = 0; i < 40; i++) rect(i * 83 % 320, 36 + i * 47 % 200, 1, 1, i % 3 ? DIM : MUT); if (gs == 1) { if (turn) shipX = constrain(shipX + turn * 13.f, 14.f, 306.f); if (tp.down && tp.y > 40) shipX += constrain(tp.x - shipX, -5.f, 5.f); if (red.hit || press.hit || (tp.tap && tp.y > 40)) shoot(); static uint32_t q; while (now_ - q >= 16) { q = now_ - q > 200 ? now_ : q + 16; if (gs == 1) gameTick(); } }
  if (gs) { bool l = (now_ / 380) % 2; for (int i = 0; i < 18; i++) if (foes[i].on) sprite(l ? INJ : INV, 8, foes[i].x - 11, foes[i].y - 8, 2, ROWC[i / 6]); for (Shot &s : shots) if (s.on) { shade(s.x - 3, s.y - 1, 7, 12, GOLD, 4); rect(s.x - 1, s.y, 3, 9, GOLD); } for (Shot &b : bombs) if (b.on) { disc(b.x, b.y + 3, 4, ROSE, 0, 5); disc(b.x, b.y + 3, 2.2f, ROSE); } if (gs == 1) sprite(SHIP, 4, shipX - 14, 216, 4, GOLD, true); if (now_ - boomT < 260 && boomT) for (int i = 0; i < 10; i++) disc(boomX + cosf(i * .628f) * (now_ - boomT) / 13, boomY + sinf(i * .628f) * (now_ - boomT) / 13, 2.6f - (now_ - boomT) / 130.f, i % 2 ? GOLD : FG); }
  text(S, 10, 8, "Score " + String(score), FG); mid(S, 160, 8, "Best " + String(best), GOLD); for (int i = 0; i < lives; i++) sprite(SHIP, 4, 236 - i * 0 + i * 24, 9, 3, GOLD); rect(0, 30, W, 2, VIO);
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
static void drawSet() { rect(0, 0, W, H, BG); title("Settings"); row(42, "Loudness", vol, 10, 10); row(82, "Screen light", sBright, 5, 12); if (tapId == 10) setVol(vol - 1); if (tapId == 11) setVol(vol + 1); if (tapId == 12 || tapId == 13) { sBright = constrain(sBright + (tapId == 13 ? 1 : -1), 1, 5); prefs.putUChar("sb", sBright); sTick(); } if (turn) setVol(vol + turn);
  button(14, 124, 142, 34, "Set the touch", 14); button(164, 124, 142, 34, "Turn the picture", 17); button(14, 200, 292, 34, "Test the speaker", 18, true); if (tapId == 18 || press.hit) go(SOUND); button(14, 162, 142, 34, knobWay > 0 ? "Knob: normal" : "Knob: turned", 15); button(164, 162, 142, 34, online() ? WiFi.SSID().substring(0, 16) : String("Set up Wi-Fi"), 16); if (tapId == 17) { turnPicture(); sTap(); } if (tapId == 14) go(CAL); if (tapId == 15) { knobWay = -knobWay; prefs.putChar("kw", knobWay); sTap(); } if (tapId == 16) go(WIFI); }

/* ---------- speaker test: 4 notes, and the robot's own microphone listens to each of them ---------- */
static const int NOTE4[4] = {400, 800, 1600, 3200}; static float got[4]; static int sndS = 0, sndVol = 0; static uint32_t sndT = 0;
static float toneAt(int ms, int len, float f) { const int a = ms * RATE / 1000, n = len * RATE / 1000; if (a + n > recLen) return 0; const float c = 2 * cosf(6.28319f * f / RATE); float p = 0, q = 0; for (int i = 0; i < n; i++) { const float s = rec[a + i] + c * p - q; q = p; p = s; } return sqrtf(max(0.f, p * p + q * q - c * p * q)) * 2 / n; }
static void soundEnd() { if (sndS == 1) { recOn = false; vol = sndVol; xQueueReset(notes); } sndS = 0; }
static void drawSound() {
  if (sndS == 0) { sndS = 1; sndT = now_; sndVol = vol; if (vol < 5) vol = 5; parrot = recOn = false; recLen = 0; recPeak = 0; play({{0, 350, REST, 0}, {400, 650, TRI, 100}, {0, 150, REST, 0}, {800, 650, TRI, 100}, {0, 150, REST, 0}, {1600, 650, TRI, 100}, {0, 150, REST, 0}, {3200, 650, TRI, 100}}); recOn = true; }
  const int ms = now_ - sndT; if (sndS == 1 && ms > 3700) { recOn = false; vol = sndVol; sndS = 2; String o = "SPEAKER"; for (int i = 0; i < 4; i++) { const float s = toneAt(350 + i * 800 + 160, 380, NOTE4[i]), q = max(toneAt(20, 260, NOTE4[i]), 6.f); got[i] = constrain(20 * log10f(max(s, 1.f) / q), 0.f, 60.f); o += " " + String(NOTE4[i]) + "Hz +" + String(got[i], 0) + "dB"; } o += " peak " + String(float(recPeak), 0) + (Serial.isPlugged() ? " on the Mac cable" : " on the charger"); prefs.putString("snd", o); Serial.println(o); }
  int good = 0; for (float g : got) good += g > 14; sky(12); title("Test the speaker"); const int k = sndS == 1 ? (ms - 350) / 800 : -1, in = (ms - 350) % 800; const bool on = sndS == 1 && ms > 350 && k < 4 && in < 650; friend_(70, 104 - (on ? abs(int(6 * sinf(now_ / 90.f))) : 0), 9, on ? 1 : 0, sndS == 1 ? 3 : good == 4 ? 1 : 0, 0, false, blinkNow());
  for (int i = 0; i < 4; i++) { const int x = 142 + i * 42; const float u = sndS == 2 ? got[i] / 45 : on && k == i ? .55f + .3f * fabsf(sinf(now_ / 70.f)) : 0; panel(x, 52, 34, 92, BOX, sndS == 1 && k == i ? GOLD : VIO); const int h = constrain(int(82 * u), 3, 82); rect(x + 6, 139 - h, 22, h, sndS == 2 ? got[i] > 14 ? GREEN : ROSE : GOLD); }
  panel(12, 152, 296, 42, BOX, sndS == 1 ? CYAN : good == 4 ? GREEN : ROSE); if (sndS == 1) { mid(S, 160, 158, "Listen: 4 notes, low to high", FG); mid(R, 160, 174, "I listen too", LAV); } else if (good == 4) { mid(S, 160, 158, "I heard all 4 notes", GREEN); mid(R, 160, 174, "Clean for you too? Then it is good", FG); } else if (good) { mid(S, 160, 158, "I heard " + String(good) + " of 4 notes", GOLD); mid(R, 160, 174, "Be quiet around me and try again", FG); } else { const bool m = Serial.isPlugged(); mid(S, 160, 158, m ? "No sound on the Mac cable" : "I heard nothing", ROSE); mid(R, 160, 174, m ? "Use the charger, then test again" : "Check the amplifier and its screws", FG); }
  button(12, 202, 142, 32, "Settings", 5); button(162, 202, 146, 32, sndS == 1 ? "Playing" : "Play again", 6, true); if (sndS == 2 && (tapId == 6 || press.hit)) { sndS = 0; for (float &g : got) g = 0; } if (tapId == 5) { soundEnd(); go(SET); }
}

/* ---------- Wi-Fi. The password is typed on the robot or on the phone, it stays in this chip, and it is never sent over USB ---------- */
static int top = 0, kb = 0; static String pass; static bool showPass = true, caps = false;
static void drawWifi() {
  rect(0, 0, W, H, BG); title("Wi-Fi"); static uint32_t was = 0; if (was != t0) { was = t0; top = 0; if (scanS != 1 && wifiSay != 1) scan(); }
  String s = online() ? "Connected to " + WiFi.SSID().substring(0, 22) : wifiSay == 1 ? "Connecting to " + wantSsid.substring(0, 20) : wifiSay == 2 ? String("No luck. Is the password right?") : wifiSay == 3 ? String("I cannot find that Wi-Fi") : scanS == 1 && !nNet ? String("Looking for Wi-Fi") + String("...").substring(0, now_ / 400 % 4) : nNet ? String("Tap your Wi-Fi") : String("Nothing found"); text(S, 14, 45, s, online() ? GREEN : wifiSay > 1 ? ROSE : LAV);
  if (turn && nNet > 4) top += turn; top = constrain(top, 0, max(0, nNet - 4)); for (int i = 0; i < 4 && top + i < nNet; i++) { int k = top + i, y = 64 + i * 34; bool me = online() && WiFi.SSID() == nets[k]; panel(10, y, 262, 32, held(30 + k) ? VIO : BOX, me ? GREEN : VIO); text(S, 22, y + 9, nets[k].substring(0, 25), FG); for (int b = 0; b < 4; b++) rect(240 + b * 6, y + 21 - b * 4, 4, 4 + b * 4, rssi[k] > -85 + b * 10 ? GOLD : DIM); hit(10, y - 1, 262, 34, 30 + k); if (tapId == 30 + k && !me) { wantSsid = nets[k]; pass = ""; kb = 0; caps = false; if (lock_[k]) go(KEYS); else wifiGo(wantSsid, ""); return; } }
  if (nNet > 4) { button(278, 64, 34, 66, "up", 20); button(278, 134, 34, 66, "dn", 21); if (tapId == 20) top--, sTick(); if (tapId == 21) top++, sTick(); } button(10, 206, 92, 30, "Search", 22); if (tapId == 22 && scanS != 1) { sTap(); scan(); }
  if (online()) { button(170, 206, 140, 30, "Forget it", 23); if (tapId == 23) { WiFi.disconnect(false, true); sBack(); } } else { button(108, 206, 202, 30, "Type on your phone", 24, true); if (tapId == 24 || press.hit) go(PHONE); }
}
static const char *KB[4][3] = {{"qwertyuiop", "asdfghjkl", "zxcvbnm.-"}, {"QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM,_"}, {"1234567890", "@#$%&*+()", "!?\"':;/=~"}, {"1234567890", "[]{}<>^|\\", "`.,-_+=!?"}};
/* a letter counts when the finger goes up. Until then it is shown big, and you can slide to another one */
static void drawKeys() {
  int up = tp.rel ? hitAtOld(tp.ux, tp.uy) : -1, now = tp.down ? hitAtOld(tp.x, tp.y) : -1; rect(0, 0, W, H, BG); text(S, 10, 6, wantSsid.substring(0, 21), GOLD); button(188, 2, 66, 25, "Phone", 96); button(258, 2, 58, 25, "Back", 98); panel(6, 30, 248, 32, BOX, VIO);
  String p; for (unsigned i = 0; i < pass.length(); i++) p += showPass || (i == pass.length() - 1 && now_ - t0 < 900) ? pass[i] : '*'; const int fit_ = 23; if (int(p.length()) > fit_) p = p.substring(p.length() - fit_); int e = text(M, 16, 37, p, FG); if (!pass.length()) text(S, 16, 39, "Type the password", MUT); else if (now_ / 500 % 2) rect(e + 1, 36, 2, 20, GOLD); button(258, 30, 58, 32, showPass ? "Hide" : "Show", 97);
  int bx = 0, by = 0; char bc = 0; for (int r = 0; r < 3; r++) { const char *k = KB[kb][r]; int n = strlen(k), x0 = (W - n * 32) / 2; for (int i = 0; i < n; i++) { bool d = now == 200 + k[i]; panel(x0 + i * 32 + 1, 67 + r * 43, 30, 40, d ? GOLD : BOX, d ? GOLD : VIO); mid(M, x0 + i * 32 + 16, 77 + r * 43, String(k[i]), d ? DARK : FG); hit(i ? x0 + i * 32 : 0, 65 + r * 43, i == n - 1 ? W - x0 - i * 32 : i ? 32 : x0 + 32, 43, 200 + k[i]); if (d) { bc = k[i]; bx = x0 + i * 32 + 16; by = 67 + r * 43; } } }
  button(4, 198, 58, 39, kb == 0 ? "ABC" : kb == 1 && !caps ? "Lock" : "abc", 90, false, kb == 1); button(66, 198, 54, 39, kb == 2 ? "[]{}" : "123", 91); button(124, 198, 70, 39, "space", 232); button(198, 198, 50, 39, "del", 92); button(252, 198, 64, 39, "Join", 93, true);
  if (bc) { int x = constrain(bx - 28, 2, W - 58), y = by - 62; if (y < 2) { y = 2; x = bx < 160 ? bx + 24 : bx - 80; } shade(x + 3, y + 4, 56, 60, 0, 8); panel(x, y, 56, 60, GOLD, FG); mid(L, x + 28, y + 14, String(bc), DARK); }
  if (now != -1 && now >= 200) { static int was = -1; if (was != now && !tp.tap) sTick(); was = now; }
  if (up >= 232 && up < 330 && pass.length() < 63) { pass += char(up - 200); t0 = now_; sTick(); if (kb == 1 && !caps) kb = 0; } if (up == 92 && pass.length()) { pass.remove(pass.length() - 1); sTick(); } static uint32_t rep = 0; if (now == 92) { if (!rep) rep = now_ + 550; else if (now_ > rep) { rep = now_ + 90; if (pass.length()) pass.remove(pass.length() - 1), sTick(); } } else rep = 0;
  if (up == 90) { if (kb == 0) kb = 1, caps = false; else if (kb == 1 && !caps) caps = true; else kb = 0, caps = false; sTick(); } if (up == 91) kb = kb == 2 ? 3 : 2, sTick(); if (up == 97) showPass = !showPass, sTick(); if (up == 96) { pass = ""; go(PHONE); } if (up == 98) { pass = ""; go(WIFI); } if (up == 93) { if (pass.length() < 8) sBad(); else { wifiGo(wantSsid, pass); pass = ""; go(WIFI); } }
}
static void drawPhone() {
  if (!phoneOn() && !online()) phoneStart(); rect(0, 0, W, H, BG); title("Type on your phone"); int n = WiFi.softAPgetStationNum(); if (online()) { if (since() > 1 && now_ - okT > 3500) { phoneStop(); go(HOME); return; } sky(9); friend_(160, 104 - abs(int(12 * sinf(now_ / 200.f))), 11, 0, 1, 0, (now_ / 250) % 2, false); mid(T, 160, 176, "Connected!", GREEN); mid(S, 160, 206, WiFi.SSID().substring(0, 30), FG); return; }
  panel(8, 46, 186, 186, FG, FG); qrCode(&qr[0][0], QN, 29, 67, 5, qrNo); const int x = 206; if (wifiSay == 1) { text(S, x, 56, "Connecting", GOLD); text(R, x, 76, wantSsid.substring(0, 14), FG); for (int i = 0; i < 5; i++) disc(x + 8 + i * 14, 108, 4, GOLD, 0, 3 + int(12 * max(0.f, sinf(now_ / 220.f - i * .7f)))); }
  else if (wifiSay > 1) { text(S, x, 56, wifiSay == 2 ? "Not right" : "Not found", ROSE); text(R, x, 76, "Try again", FG); text(R, x, 92, "on the phone", FG); } else if (n) { text(S, x, 56, "Phone is here", GREEN); text(R, x, 76, "A page opens.", FG); text(R, x, 92, "If not, open", FG); text(S, x, 108, "192.168.4.1", GOLD); } else { text(S, x, 56, "1. Open your", FG); text(S, x, 72, "   camera", FG); text(S, x, 94, "2. Look at", FG); text(S, x, 110, "   this code", FG); text(S, x, 132, "3. Tap Join", FG); }
  text(R, x, 164, "Or by hand:", MUT); text(R, x, 180, AP, LAV); text(S, x, 196, apPass, GOLD);
}

/* ---------- touch: 4 rings, once ---------- */
static float raw[4][2]; static int ringN = 0; static bool calBad = false; static const float RING[4][2] = {{30, 30}, {290, 30}, {290, 210}, {30, 210}};
static void drawCal() {
  sky(12); mid(T, 160, 74, "Set the touch", GOLD); mid(S, 160, 108, "Press the gold ring", FG); mid(S, 160, 126, "with your nail or a pen", FG); mid(S, 160, 150, calBad ? "That did not fit. Once more" : "Ring " + String(ringN + 1) + " of 4", calBad ? ROSE : LAV); for (int i = 0; i < 4; i++) { bool on = i == ringN; float r = on ? 15 + 2 * sinf(now_ / 160.f) : 9; disc(RING[i][0], RING[i][1], r, i < ringN ? GREEN : on ? GOLD : DIM, i < ringN ? 0 : r - 3); if (on) disc(RING[i][0], RING[i][1], 3, GOLD); } for (int i = 0; i < 5; i++) { float u = (i + fmodf(now_ / 500.f, 1)) / 5, x0 = 160 + (RING[ringN][0] - 160) * .45f, y0 = 120 + (RING[ringN][1] - 120) * .62f; disc(x0 + (RING[ringN][0] - x0) * u * .8f, y0 + (RING[ringN][1] - y0) * u * .8f, 2, GOLD); }
  static float sx, sy; static int n; if (tp.down) { if (tp.tap) sx = sy = n = 0; sx += tp.rx; sy += tp.ry; n++; } else if (n > 5 && since() > .5f) { raw[ringN][0] = sx / n; raw[ringN][1] = sy / n; Serial.printf("RING %d %.0f %.0f from %d\n", ringN, sx / n, sy / n, n); n = 0; ringN++; sHappy(); if (ringN == 4) { ringN = 0; if (fit(raw, RING)) { calBad = false; sHello(); go(HOME, false); } else { calBad = true; sBad(); } } } else if (!tp.n) n = 0;
}
static void drawVol() { if (now_ - volT > 1300 || !volT) return; panel(70, 88, 180, 58, BOX, GOLD); mid(S, 160, 98, "Loudness " + String(vol), FG); for (int i = 0; i < 10; i++) rect(84 + i * 15, 120, 12, 14, i < vol ? GOLD : DIM); }
static void draw() {
  now_ = millis(); tapId = tp.tap ? hitAt(tp.x, tp.y) : -1; heldId = tp.down ? hitAt(tp.x, tp.y) : -1; memcpy(old_, hits, sizeof(Hit) * nHit); nOld = nHit; nHit = 0; if (page != PHONE && phoneOn()) phoneStop(); if (page != SOUND && sndS) soundEnd(); bool use = tp.down || red.hit || blue.hit || press.hit || turn; if (use) lastUse = now_; if (tRun && timerLeft() <= 0) { tRun = false; tLeft = 0; page = MENU; go(ALARM_, false); }
  if (blue.hit && page != ALARM_ && page != CAL) { if (page == TALK) { recOn = parrot = false; } if (page == KEYS) pass = ""; if (page != HOME) go(HOME); } if (tapId == 99) go(HOME); if (red.hit && (page == HOME || page == FACE || page == MENU)) talkStart(); if (turn && (page == HOME || page == FACE || page == TALK || page == ALARM_)) { setVol(vol + turn); volT = now_; }
  static void (*const DRAW[])() = {drawHome, drawMenu, drawFace, drawTalk, drawTimer, drawGame, drawLight, drawSet, drawWifi, drawKeys, drawCal, drawAlarm, drawPhone, drawSound}; DRAW[page](); drawVol(); tapId = -1; if (now_ - lastUse > 180000 && (page == MENU || page == SET || page == LIGHT || (page == GAME && gs != 1))) go(HOME, false);
  static int lt = -1; int want = nightNow() && now_ - lastUse > 60000 && page != ALARM_ ? 18 : 20 * sBright; if (want != lt) light(lt = want); lights();
}
