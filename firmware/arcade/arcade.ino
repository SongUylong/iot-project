/* Lumen Arcade, the program of the desk robot. Board: ESP32-S3 N16R8. No extra libraries, only the ESP32 core.
   hw.h = the parts, app.h = the pages, art.h = pictures and fonts (made by make_art.py).
   Lines over USB help to test from the Mac: shot | page NAME | tap X Y | red | hold MS (red) | blue | press | turn N | time SECONDS | flip | info */
#include "app.h"

static void sendShot() { if (page == KEYS && pass.length()) { Serial.println("SHOT no, a password is typed here"); return; } Serial.setTxTimeoutMs(0); Serial.printf("SHOT %d\n", W * H * 2); const uint8_t *p = (uint8_t *)fb; uint32_t end = millis() + 4000; for (int n = W * H * 2; n > 0 && millis() < end;) { size_t k = Serial.write(p, min(n, 512)); if (!k) delay(2); p += k; n -= k; } Serial.println(); Serial.flush(); Serial.setTxTimeoutMs(5); }
static void line(const String &s) {
  if (s == "shot") sendShot(); else if (s == "red") red.fake = true; else if (s.startsWith("hold ")) red.hold = millis() + s.substring(5).toInt(); else if (s == "blue") blue.fake = true; else if (s == "press") press.fake = true; else if (s.startsWith("turn ")) fakeTurn = s.substring(5).toInt(); else if (s.startsWith("tap ")) { int k = s.indexOf(' ', 4); tp.x = s.substring(4, k).toInt(); tp.y = s.substring(k + 1).toInt(); tp.tap = true; }
  else if (s.startsWith("page ")) { for (int i = 0; i < 12; i++) if (s.substring(5) == PAGE[i]) go(Page(i), false); } else if (s.startsWith("time ")) { timeval t = {time_t(s.substring(5).toInt()), 0}; settimeofday(&t, nullptr); Serial.println("TIME set"); }
  else if (s == "flip") turnPicture(); else if (s == "info") Serial.printf("INFO page=%s up=%lus reset=%d psram=%uKB free=%uKB touch=%d wifi=%d clock=%d vol=%d nets=%d sent=%uKB\n", PAGE[page], millis() / 1000, int(esp_reset_reason()), unsigned(ESP.getPsramSize() >> 10), unsigned(ESP.getFreeHeap() >> 10), cal.ok, online(), clockOk(), vol, nNet, unsigned(sent >> 10));
}
void setup() {
  Serial.setRxBufferSize(512); Serial.begin(115200); Serial.setTxTimeoutMs(5); setenv("TZ", "<+07>-7", 1); tzset(); hwBegin();
  vol = prefs.getUChar("vol", 6); sBright = prefs.getUChar("sb", 5); lMode = prefs.getUChar("lm", 0); lBright = prefs.getUChar("lb", 2); knobWay = prefs.getChar("kw", 1); best = prefs.getInt("best", 0);
  WiFi.mode(WIFI_STA); WiFi.setAutoReconnect(true); WiFi.begin();
  for (int i = 0; i <= 30; i++) { now_ = millis(); sky(6); shade(48, 70, 224, 92, BOX, 9); mid(C, 160, 84, "LUMEN", i % 2 && i < 9 ? DIM : GOLD); mid(S, 160, 134, "arcade", LAV); show(); if (!i) { light(100); sHello(); } uint32_t c[8]; for (int k = 0; k < 8; k++) c[k] = k < i / 3 ? 0x201403 : 0; bar(c); delay(45); }
  Serial.println("BOOT Lumen Arcade"); lastUse = millis(); page = HOME; t0 = 0; go(cal.ok ? HOME : CAL, false);
}
void loop() {
  static uint32_t frame = 0; bool fake = tp.tap; if (!fake) readTouch(); red.read(); blue.read(); press.read(); readKnob();
  draw(); if (fake) tp.tap = false; show(); wifiLoop();
  static String in; while (Serial.available()) { char c = Serial.read(); if (c == '\n') { in.trim(); line(in); in = ""; } else if (in.length() < 60) in += c; }
  uint32_t d = millis() - frame; if (d < 33) delay(33 - d); frame = millis();
}
