/* writes the QR code of a text as a picture: c++ -o /tmp/qt qr_test.cpp && /tmp/qt "text" out.pbm */
#include <cstdio>
#include <cstdlib>
#include "../qr.h"
int main(int, char **v) { if (!qrMake(v[1])) return 1; const int u = 5, m = 4, N = (QN + 2 * m) * u; FILE *f = fopen(v[2], "w"); fprintf(f, "P1 %d %d\n", N, N); for (int y = 0; y < N; y++) for (int x = 0; x < N; x++) { int a = x / u - m, b = y / u - m; fprintf(f, "%d ", a >= 0 && a < QN && b >= 0 && b < QN && qr[b][a]); } fclose(f); }
