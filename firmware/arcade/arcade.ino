/* Lumen Arcade, the program of the desk robot. Board: ESP32-S3 N16R8. No extra libraries, only the ESP32 core.
   gfx.h = drawing, screen.h = sending, hw.h = the other parts, app.h = the pages, phone.h = Wi-Fi from a phone, art.h = picture and fonts (made by make_art.py and world.py).
   Lines over USB help to test from the Mac: shot | page NAME | tap X Y | red | hold MS (red) | blue | press | turn N | time SECONDS | flip | nets | nowifi | sound | check | info */
#include "app.h"

/* sends a picture of the page over USB. It is painted again from the list, so it shows what the program wants, not what the glass shows */
static void sendShot() {
  if (page == KEYS && pass.length()) { Serial.println("SHOT no, a password is typed here"); return; } static uint16_t *f = (uint16_t *)ps_malloc(W * H * 2); Part t{0, 0, W, H, 1, W, f}; paint(t); for (int i = 0; i < W * H; i++) f[i] = f[i] >> 11 | (f[i] & 0x07E0) | f[i] << 11;
  Serial.setTxTimeoutMs(0); Serial.printf("SHOT %d\n", W * H * 2); const uint8_t *p = (uint8_t *)f; uint32_t end = millis() + 4000; for (int n = W * H * 2; n > 0 && millis() < end;) { size_t k = Serial.write(p, min(n, 512)); if (!k) delay(2); p += k; n -= k; } Serial.println(); Serial.flush(); Serial.setTxTimeoutMs(5);
}
/* "check" keeps a copy of everything that was sent, and compares it with the whole page painted new */
static void check() { static uint16_t *f = (uint16_t *)ps_malloc(W * H * 2); if (!glass) { glass = (uint16_t *)ps_malloc(W * H * 2); fresh = true; Serial.println("CHECK on"); return; } Part t{0, 0, W, H, 1, W, f}; paint(t); int bad = 0; for (int i = 0; i < W * H; i++) bad += f[i] != glass[i]; Serial.printf("CHECK %s wrong dots %d, lost lines %d, list %d of %d, letters %d\n", PAGE[page], bad, lost, nCmd, int(sizeof cmds / sizeof *cmds), nPool); }
static float msDraw = 0, msSend = 0, msMost = 0; static int frames = 0; static uint32_t statT = 0;
static void line(const String &s) {
  auto two_ = [&](int from, int &x, int &y) { int k = s.indexOf(' ', from); x = s.substring(from, k).toInt(); y = s.substring(k + 1).toInt(); }; int x, y;
  if (s == "shot") sendShot(); else if (s == "check") check(); else if (s == "red") red.hold = millis() + 60; else if (s.startsWith("hold ")) red.hold = millis() + s.substring(5).toInt(); else if (s == "blue") blue.hold = millis() + 60; else if (s == "press") press.hold = millis() + 60; else if (s.startsWith("turn ")) fakeTurn = s.substring(5).toInt();
  else if (s.startsWith("tap ")) { two_(4, x, y); tp.x = tp.ux = x; tp.y = tp.uy = y; tp.tap = tp.rel = true; } else if (s.startsWith("page ")) { for (int i = 0; i < 14; i++) if (s.substring(5) == PAGE[i]) go(Page(i), false); } else if (s.startsWith("time ")) { timeval t = {time_t(s.substring(5).toInt()), 0}; settimeofday(&t, nullptr); Serial.println("TIME set"); } else if (s == "flip") turnPicture(); else if (s == "nowifi") wifiGo("No such Wi-Fi", "12345678"); else if (s == "sound") Serial.println("LAST " + prefs.getString("snd", "no speaker test yet")); else if (s == "nets") Serial.printf("NETS %d, page data %u letters\n", nNet, netsJson().length());
  else if (s == "info") { float n = max(1, frames), sec = (millis() - statT) / 1000.f; Serial.printf("INFO %s | %.0f pictures a second, draw %.1f ms, paint and send %.1f ms, most %.1f ms, %.0f KB a second | up %lus reset %d free %uKB low %uKB | touch %d wifi %d clock %d vol %d typed %d\n", PAGE[page], n / sec, msDraw / n, msSend / n, msMost, nBytes / 1024.f / sec, millis() / 1000, int(esp_reset_reason()), unsigned(ESP.getFreeHeap() >> 10), unsigned(ESP.getMinFreeHeap() >> 10), cal.ok, online(), clockOk(), vol, pass.length()); msDraw = msSend = msMost = 0; frames = 0; nBytes = 0; statT = millis(); }
}
void setup() {
  Serial.setRxBufferSize(512); Serial.begin(115200); Serial.setTxTimeoutMs(5); setenv("TZ", "<+07>-7", 1); tzset(); hwBegin();
  vol = prefs.getUChar("vol", 6); sBright = prefs.getUChar("sb", 5); lMode = prefs.getUChar("lm", 0); lBright = prefs.getUChar("lb", 2); knobWay = prefs.getChar("kw", 1); best = prefs.getInt("best", 0);
  WiFi.onEvent([](arduino_event_id_t, arduino_event_info_t i) { const uint8_t r = i.wifi_sta_disconnected.reason; if (r != 8 && r != 36) wifiWhy = r; /* 8 and 36: we left by ourselves */ }, ARDUINO_EVENT_WIFI_STA_DISCONNECTED); WiFi.mode(WIFI_STA); WiFi.setAutoReconnect(true); WiFi.begin();
  for (int i = 0; i <= 60; i++) { now_ = millis(); frameStart(); sky(6); panel(48, 70, 224, 92, BOX, VIO); mid(C, 160, 84, "LUMEN", mix(DIM, GOLD, min(15, i))); mid(S, 160, 134, "arcade", LAV); for (int k = 0; k < 5; k++) star(66 + k * 47, 60 + (k % 2) * 112, max(0.f, sinf(i / 7.f - k))); frameEnd(); if (!i) { landed(); light(100); sHello(); } uint32_t c[8]; for (int k = 0; k < 8; k++) c[k] = k < i / 6 ? 0x201403 : 0; bar(c); delay(18); }
  Serial.println("BOOT Lumen Arcade"); lastUse = millis(); page = HOME; t0 = 0; go(cal.ok ? HOME : CAL, false); statT = millis();
}
/* touch and buttons are looked at all the time, the picture changes up to 60 times a second while something happens, and 30 times when it is quiet */
void loop() {
  static uint32_t next = 0; readTouch(); red.read(); blue.read(); press.read(); const uint32_t ms = millis(); if (int32_t(ms - next) < 0) { delay(2); return; }
  const bool busy = ms - lastUse < 4000 || page == GAME || page == TALK || page == ALARM_ || page == FACE || page == SOUND; next = max(next + (busy ? 16 : 33), ms + 2); readKnob(); const uint32_t a = micros(); frameStart(); draw(); const uint32_t b = micros(); frameEnd(); const float d = (b - a) / 1000.f, e = (micros() - b) / 1000.f; msDraw += d; msSend += e; msMost = max(msMost, d + e); frames++; seen(); wifiLoop();
  static String in; while (Serial.available()) { char c = Serial.read(); if (c == '\n') { in.trim(); line(in); in = ""; } else if (in.length() < 60) in += c; }
}
