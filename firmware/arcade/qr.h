/* A small QR code maker: only version 3 with level L, 29 x 29 dots, up to 53 letters. Enough for "join this Wi-Fi". test/qr_test.cpp makes pictures of it on the Mac */
#pragma once
#include <stdint.h>
#include <string.h>
constexpr int QN = 29; static uint8_t qr[QN][QN], qrFix[QN][QN];
static void qrSet(int x, int y, bool v) { if (x >= 0 && x < QN && y >= 0 && y < QN) { qr[y][x] = v; qrFix[y][x] = 1; } }
static uint8_t qrMul(uint8_t a, uint8_t b) { int r = 0; for (int i = 7; i >= 0; i--) { r = r << 1 ^ (r >> 7) * 0x11D; r ^= (b >> i & 1) * a; } return r; }
static bool qrMake(const char *s) {
  const int n = strlen(s), DATA = 55, ECC = 15; if (n > 53) return false; uint8_t d[DATA + ECC] = {}; memset(qr, 0, sizeof qr); memset(qrFix, 0, sizeof qrFix); int bit = 0; auto put = [&](int v, int len) { for (int i = len - 1; i >= 0; i--, bit++) d[bit >> 3] |= (v >> i & 1) << (7 - (bit & 7)); };
  put(4, 4); put(n, 8); for (int i = 0; i < n; i++) put(uint8_t(s[i]), 8); put(0, 4); for (int i = (bit + 7) / 8, k = 0; i < DATA; i++, k++) d[i] = k & 1 ? 0x11 : 0xEC;
  uint8_t g[ECC] = {}; g[ECC - 1] = 1; uint8_t root = 1; for (int i = 0; i < ECC; i++) { for (int j = 0; j < ECC; j++) { g[j] = qrMul(g[j], root); if (j + 1 < ECC) g[j] ^= g[j + 1]; } root = qrMul(root, 2); } uint8_t *e = d + DATA; for (int i = 0; i < DATA; i++) { uint8_t f = d[i] ^ e[0]; memmove(e, e + 1, ECC - 1); e[ECC - 1] = 0; for (int j = 0; j < ECC; j++) e[j] ^= qrMul(g[j], f); }
  for (int i = 0; i < QN; i++) { qrSet(6, i, i % 2 == 0); qrSet(i, 6, i % 2 == 0); } const int C[3][2] = {{3, 3}, {QN - 4, 3}, {3, QN - 4}}; for (auto &c : C) for (int y = -4; y <= 4; y++) for (int x = -4; x <= 4; x++) { int m = abs(x) > abs(y) ? abs(x) : abs(y); qrSet(c[0] + x, c[1] + y, m != 2 && m != 4); }
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { int m = abs(x) > abs(y) ? abs(x) : abs(y); qrSet(22 + x, 22 + y, m != 1); }
  int f = 1 << 3 | 0, r = f; for (int i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; f = (f << 10 | r) ^ 0x5412; auto b = [&](int i) { return f >> i & 1; }; for (int i = 0; i <= 5; i++) qrSet(8, i, b(i)); qrSet(8, 7, b(6)); qrSet(8, 8, b(7)); qrSet(7, 8, b(8)); for (int i = 9; i < 15; i++) qrSet(14 - i, 8, b(i)); for (int i = 0; i < 8; i++) qrSet(QN - 1 - i, 8, b(i)); for (int i = 8; i < 15; i++) qrSet(8, QN - 15 + i, b(i)); qrSet(8, QN - 8, true);
  int k = 0; for (int right = QN - 1; right >= 1; right -= 2) { if (right == 6) right = 5; for (int v = 0; v < QN; v++) for (int j = 0; j < 2; j++) { int x = right - j, y = (right + 1 & 2) == 0 ? QN - 1 - v : v; if (!qrFix[y][x]) { bool on = k < (DATA + ECC) * 8 && d[k >> 3] >> (7 - (k & 7)) & 1; k++; qr[y][x] = on ^ ((x + y) % 2 == 0); } } } return true;
}
