/* The robot's lines to the outside, all inside the home network and all locked with secret keys (see server/link.py):
   - to the voice server at home: what you say goes there, the answer comes back as text and sound
   - from the Mac: the helper calls the robot. It asks for the microphone, and sends the loudness and the list of agents
   The keys come once over USB and stay in this chip. Two small tasks do the work, the pages only read words from the inbox. */
#pragma once
#include <WiFi.h>
#include <ESPmDNS.h>
#include <ArduinoOTA.h>
#include <lwip/sockets.h>
#include <psa/crypto.h>
#include "hw.h"
struct Mail { uint8_t from; char *s; }; enum { SERVER = 0, MAC = 1 }; static QueueHandle_t inbox, outbox[2]; static volatile bool srvUp = false, macUp = false; static uint8_t kSrv[32], kMac[32]; static bool hasSrv = false, hasMac = false; static String srvHost; static uint16_t srvPort = 4270;
static void tell(int who, const String &s) { if (!(who == MAC ? macUp : srvUp)) return; char *p = (char *)ps_malloc(s.length() + 1); if (!p) return; memcpy(p, s.c_str(), s.length() + 1); if (xQueueSend(outbox[who], &p, 0) != pdTRUE) free(p); }
static bool hexIn(const String &s, uint8_t *o, int n) { if (int(s.length()) != n * 2) return false; for (int i = 0; i < n; i++) { char b[3] = {s[i * 2], s[i * 2 + 1], 0}, *e; o[i] = strtoul(b, &e, 16); if (*e) return false; } return true; }

static psa_key_id_t lockKey(const uint8_t *secret, const char *use, const uint8_t *a, const uint8_t *b) {
  psa_key_attributes_t t = PSA_KEY_ATTRIBUTES_INIT; psa_set_key_type(&t, PSA_KEY_TYPE_HMAC); psa_set_key_bits(&t, 256); psa_set_key_usage_flags(&t, PSA_KEY_USAGE_SIGN_MESSAGE); psa_set_key_algorithm(&t, PSA_ALG_HMAC(PSA_ALG_SHA_256)); psa_key_id_t h = 0, k = 0; if (psa_import_key(&t, secret, 32, &h)) return 0;
  uint8_t m[35], o[32]; size_t n; memcpy(m, use, 3); memcpy(m + 3, a, 16); memcpy(m + 19, b, 16); psa_status_t e = psa_mac_compute(h, PSA_ALG_HMAC(PSA_ALG_SHA_256), m, 35, o, 32, &n); psa_destroy_key(h); if (e) return 0;
  psa_key_attributes_t q = PSA_KEY_ATTRIBUTES_INIT; psa_set_key_type(&q, PSA_KEY_TYPE_AES); psa_set_key_bits(&q, 128); psa_set_key_usage_flags(&q, PSA_KEY_USAGE_ENCRYPT | PSA_KEY_USAGE_DECRYPT); psa_set_key_algorithm(&q, PSA_ALG_GCM); return psa_import_key(&q, o, 16, &k) ? 0 : k;
}
static void nonce(uint8_t *o, uint32_t head, uint64_t n) { for (int i = 0; i < 4; i++) o[i] = head >> (24 - i * 8); for (int i = 0; i < 8; i++) o[4 + i] = n >> (56 - i * 8); }
struct Line {
  NetworkClient c; psa_key_id_t in = 0, out = 0; uint64_t nin = 0, nout = 0; uint8_t *b, *t; int have = 0; uint32_t heard = 0; static const int ROOM = 6000;
  Line() { b = t = nullptr; } void room() { if (!b) { b = (uint8_t *)ps_malloc(ROOM); t = (uint8_t *)ps_malloc(ROOM); } }
  void drop() { c.stop(); if (in) psa_destroy_key(in); if (out) psa_destroy_key(out); in = out = 0; nin = nout = 0; have = 0; }
  bool all(uint8_t *p, int n, uint32_t ms) { uint32_t e = millis() + ms; int k = 0; while (k < n && int32_t(e - millis()) > 0 && c.connected()) { int r = c.read(p + k, n - k); if (r > 0) k += r; else delay(3); } return k == n; }
  bool send(uint8_t type, const uint8_t *d, int n) { if (!out || n + 21 > ROOM) return false; uint32_t len = n + 1; t[0] = type; memcpy(t + 1, d, n); uint8_t v[12]; nonce(v, 0, nout); static uint8_t *o = (uint8_t *)ps_malloc(ROOM + 8), *o2 = (uint8_t *)ps_malloc(ROOM + 8); uint8_t *w = this == first ? o : o2; memcpy(w, &len, 4); size_t m = 0; if (psa_aead_encrypt(out, PSA_ALG_GCM, v, 12, w, 4, t, len, w + 4, ROOM, &m)) return false; nout++; return c.write(w, m + 4) == m + 4; }
  bool say(const char *s) { return send(1, (const uint8_t *)s, strlen(s)); }
  /* one message if it is complete: its type, or 0 for nothing yet, or -1 when the line is broken */
  int read(uint8_t *&d, int &n) {
    if (!c.connected() && !c.available()) return -1; if (have < 4) { int r = c.read(b + have, 4 - have); if (r > 0) have += r; if (have < 4) return 0; } uint32_t len; memcpy(&len, b, 4); if (len < 1 || len + 20 > uint32_t(ROOM)) return -1; const int whole = len + 20; while (have < whole) { int r = c.read(b + have, whole - have); if (r <= 0) return 0; have += r; }
    uint8_t v[12]; nonce(v, 0, nin); size_t m = 0; if (psa_aead_decrypt(in, PSA_ALG_GCM, v, 12, b, 4, b + 4, len + 16, t, ROOM, &m) || m != len) return -1; nin++; have = 0; heard = millis(); t[m] = 0; d = t + 1; n = m - 1; return t[0];
  }
  static Line *first;
}; Line *Line::first = nullptr;
static void deliver(uint8_t from, const char *s) { char *p = (char *)ps_malloc(strlen(s) + 1); if (!p) return; strcpy(p, s); Mail m{from, p}; if (xQueueSend(inbox, &m, 0) != pdTRUE) free(p); }

/* ---------- the voice server ---------- */
static void serverTask(void *) {
  static Line L; Line::first = &L; L.room(); static uint8_t part[1280]; uint32_t beat = 0;
  for (;;) {
    if (!hasSrv || WiFi.status() != WL_CONNECTED) { delay(500); continue; }
    if (!L.c.connect(srvHost.c_str(), srvPort, 3000)) { delay(4000); continue; } L.c.setNoDelay(true); uint8_t me[22] = {'L', 'U', 'M', 'E', 'N', '1'}, you[16]; esp_fill_random(me + 6, 16); L.c.write(me, 22);
    if (L.all(you, 16, 4000) && (L.out = lockKey(kSrv, "c2s", me + 6, you)) && (L.in = lockKey(kSrv, "s2c", me + 6, you))) { L.say(("voice\t" + prefs.getString("voice", "bella")).c_str()); L.heard = millis();
      for (;;) { uint8_t *d; int n, k = L.read(d, n); if (k < 0 || millis() - L.heard > 40000) break; if (k == 1) { if (!srvUp) { srvUp = true; deliver(SERVER, "up"); } char *w = (char *)d; int a, b, len; if (!strncmp(w, "end", 3)) voiceDrop = false; if (!strncmp(w, "mark\t", 5)) { if (!voiceDrop && sscanf(w + 5, "%d\t%d\t%d", &a, &b, &len) == 3) markPut(a, b, len); } else if (strcmp(w, "pong")) deliver(SERVER, w); } else if (k == 2 && !voiceDrop) voicePut((int16_t *)d, n / 2);
        if (millis() - beat > 12000) { beat = millis(); L.say("ping"); } char *w; while (xQueueReceive(outbox[SERVER], &w, 0) == pdTRUE) { if (!strcmp(w, "talk\tend")) { size_t r; while ((r = xStreamBufferReceive(talkBuf, part, sizeof part, 0))) L.send(2, part, r & ~1); } L.say(w); free(w); } if (talkOn) { size_t r = xStreamBufferReceive(talkBuf, part, sizeof part, 0); if (r) { L.send(2, part, r & ~1); continue; } } if (!k) delay(4); } }
    L.drop(); if (srvUp) { srvUp = false; deliver(SERVER, "down"); } delay(2500);
  }
}
/* ---------- the Mac ---------- */
static int micSock = -1; static sockaddr_in micTo; static volatile bool micGo = false, micMute = false; static psa_key_id_t micKey_ = 0; static uint32_t micSeq = 0; static uint8_t *micPk[3]; static volatile uint32_t micSent = 0; static char micToken[17] = "";
/* called by the microphone task every 10 ms with 480 numbers at 48 kHz. Every part goes out twice, the second time 20 ms later */
static void micSend(const int16_t *s) {
  if (!micGo || micSock < 0 || !micKey_) return; static int16_t zero[480]; uint8_t *p = micPk[micSeq % 3]; memcpy(p, &micSeq, 4); p[4] = micMute; uint8_t v[12]; nonce(v, 0x4D494330, micSeq); size_t m; if (psa_aead_encrypt(micKey_, PSA_ALG_GCM, v, 12, p, 5, (const uint8_t *)(micMute ? zero : s), 960, p + 5, 980, &m)) return;
  sendto(micSock, p, 981, MSG_DONTWAIT, (sockaddr *)&micTo, sizeof micTo); if (micSeq >= 2) sendto(micSock, micPk[(micSeq - 2) % 3], 981, MSG_DONTWAIT, (sockaddr *)&micTo, sizeof micTo); micSeq++; micSent++;
}
/* a picture of the page for tests, sent to the Mac over the locked line */ static uint8_t *pic = nullptr; static volatile int picAt = 0, picLen = 0;
static void macTask(void *) {
  static Line L; L.room(); static NetworkServer srv(4243); bool on = false; uint32_t beat = 0; for (auto &p : micPk) p = (uint8_t *)heap_caps_malloc(1000, MALLOC_CAP_INTERNAL | MALLOC_CAP_8BIT); micSender = micSend;
  for (;;) {
    if (!hasMac || WiFi.status() != WL_CONNECTED) { delay(500); continue; } if (!on) { on = true; srv.begin(); srv.setNoDelay(true); micSock = socket(AF_INET, SOCK_DGRAM, 0); sockaddr_in a = {}; a.sin_family = AF_INET; a.sin_port = htons(4244); bind(micSock, (sockaddr *)&a, sizeof a); fcntl(micSock, F_SETFL, O_NONBLOCK); }
    NetworkClient n = srv.accept(); if (!n) { delay(60); continue; } L.c = n; uint8_t him[22], me[16]; esp_fill_random(me, 16);
    if (L.all(him, 22, 3000) && !memcmp(him, "LUMEN1", 6) && L.c.write(me, 16) == 16 && (L.in = lockKey(kMac, "c2s", him + 6, me)) && (L.out = lockKey(kMac, "s2c", him + 6, me))) { uint8_t *d; int c, k = 0; uint32_t e = millis() + 4000; while (!(k = L.read(d, c)) && millis() < e) delay(5);
      if (k == 1 && !strncmp((char *)d, "hello", 5)) { if (micKey_) psa_destroy_key(micKey_); micKey_ = lockKey(kMac, "mic", him + 6, me); micSeq = 0; uint8_t r[8]; esp_fill_random(r, 8); for (int i = 0; i < 8; i++) sprintf(micToken + i * 2, "%02x", r[i]); L.say((String("sound\t4244\t") + micToken).c_str()); macUp = true; deliver(MAC, "up");
        for (;;) { k = L.read(d, c); if (k < 0 || millis() - L.heard > 40000) break; if (k == 1) { if (!strcmp((char *)d, "ping")) L.say("pong"); else { if (!strcmp((char *)d, "mic\t0")) micGo = false; deliver(MAC, (char *)d); } } char *w; while (xQueueReceive(outbox[MAC], &w, 0) == pdTRUE) { L.say(w); free(w); } while (picAt < picLen) { const int m = min(4096, picLen - picAt); if (!L.send(3, pic + picAt, m)) break; picAt = picAt + m; }
          char q[40]; sockaddr_in f; socklen_t fl = sizeof f; int g = recvfrom(micSock, q, sizeof q - 1, MSG_DONTWAIT, (sockaddr *)&f, &fl); if (g == 24 && !memcmp(q, "LUMENMIC", 8) && !memcmp(q + 8, micToken, 16)) { micTo = f; if (!micGo) { micGo = true; } } if (srv.hasClient()) { NetworkClient x = srv.accept(); if (millis() - L.heard > 12000) { L.drop(); L.c = x; break; } x.stop(); } if (!k) delay(4); } } }
    micGo = false; L.drop(); if (macUp) { macUp = false; deliver(MAC, "down"); }
  }
}
/* ---------- new programs over Wi-Fi ---------- */
static void (*otaDraw)(int) = nullptr;
static void netLoop() {
  static bool on = false; if (WiFi.status() != WL_CONNECTED) return; if (!on) { on = true; WiFi.setSleep(false); MDNS.begin("lumen-arcade"); MDNS.addService("lumen-arcade", "tcp", 4243); String p = prefs.getString("ota", ""); if (p.length() >= 16) { ArduinoOTA.setHostname("lumen-arcade"); ArduinoOTA.setPassword(p.c_str()); ArduinoOTA.setMdnsEnabled(false); ArduinoOTA.onProgress([](unsigned a, unsigned b) { static int was = -1; int q = b ? a * 100LL / b : 0; if (q != was && otaDraw) otaDraw(was = q); }); ArduinoOTA.begin(); Serial.println("AIR updates are on"); } } ArduinoOTA.handle();
}
static void netBegin() { psa_crypto_init(); inbox = xQueueCreate(24, sizeof(Mail)); for (auto &q : outbox) q = xQueueCreate(12, sizeof(char *)); hasSrv = hexIn(prefs.getString("ksrv", ""), kSrv, 32); hasMac = hexIn(prefs.getString("kmac", ""), kMac, 32); srvHost = prefs.getString("srv", ""); srvPort = prefs.getUShort("sport", 4270); xTaskCreatePinnedToCore(serverTask, "server", 8192, nullptr, 3, nullptr, 0); xTaskCreatePinnedToCore(macTask, "mac", 8192, nullptr, 4, nullptr, 0); }
