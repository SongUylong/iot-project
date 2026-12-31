/* The answer of Claude as a page: every thing of a list on its own line, the words get white when the voice says them, and the page moves along.
   A finger or the knob moves it too. After that the page follows the voice again in 4 seconds. */
struct Row { uint16_t a, n; int16_t y; uint8_t in, dot; }; static Row rows[260]; static int nRow = 0, readH = 0, rdMost = 0, dragY = -1; static uint32_t laid = 0, rdHand = 0; static float rdAt = 0, rdAim = 0; static bool hushed = false;
constexpr int RT = 36, RB = 204, LH = 20;
static bool rdLive() { return !hushed && (speaking || !voiceEnd); }
static void readNew() { nRow = readH = rdMost = 0; laid = 0; rdAt = rdAim = 0; rdHand = 0; hushed = false; dragY = -1; nMark = 0; }
/* cuts the text into rows, only between words */
static void layRows(const Font &f, const String &s) {
  nRow = 0; int y = 8, i = 0; const int len = s.length(); bool was = false;
  while (i < len && nRow < 259) {
    int e = s.indexOf('\n', i); if (e < 0) e = len; if (e == i) { i++; continue; } const bool dot = s[i] == '-' && s[i + 1] == ' '; if (nRow) y += dot && was ? 5 : 9; was = dot; if (dot) i += 2; const int in = dot ? 18 : 0; bool top = true;
    while (i < e && nRow < 259) { int j = i, cut = -1, w = 0; while (j < e) { w += f.g[(s[j] < 32 || s[j] > 126 ? '?' : s[j]) - 32].adv; if (w > 292 - in) break; if (s[j] == ' ') cut = j; j++; } if (j >= e) cut = e; else if (cut <= i) cut = j; rows[nRow++] = {uint16_t(i), uint16_t(cut - i), int16_t(y), uint8_t(in), uint8_t(dot && top)}; top = false; y += LH; i = cut; while (i < e && s[i] == ' ') i++; }
    i = e + 1;
  }
  readH = y + 6; rdMost = max(0, readH - (RB - RT)); laid = len;
}
static void drawRead(const String &s, const String &you, const String &foot, uint16_t footC) {
  if (laid != s.length()) layRows(S, s); const bool live = rdLive(); int p = live ? spokenTo() : s.length(); while (p > 0 && p < int(s.length()) && s[p] != ' ' && s[p] != '\n') p++;   /* whole words */
  if (tp.down && tp.n >= 3 && (dragY >= 0 || (tp.y > RT && tp.y < RB))) { if (dragY >= 0 && rdMost) { rdAim = rdAt = constrain(rdAt - (tp.y - dragY), 0.f, float(rdMost)); if (abs(tp.y - dragY) > 1) rdHand = now_; } dragY = tp.y; } else if (!tp.down) dragY = -1;
  int now = -1; if (live && p > 0) for (int i = 0; i < nRow && rows[i].a < p; i++) now = i; if (now >= 0 && (!rdHand || now_ - rdHand > 4000)) rdAim = rows[now].y - 2.6f * LH; rdAim = constrain(rdAim, 0.f, float(rdMost)); rdAt += (rdAim - rdAt) * .16f; if (fabsf(rdAim - rdAt) < .6f) rdAt = rdAim;
  rect(0, 0, W, H, BG); const int off = RT + 1 - int(rdAt);
  for (int i = 0; i < nRow; i++) { const Row &r = rows[i]; const int y = r.y + off; if (y + LH < RT || y > RB) continue; if (i == now && speaking) shade(5, y - 3, 303, LH, VIO, 5); const int x = 12 + r.in, k = constrain(p - r.a, 0, int(r.n)); if (r.dot) rect(14, y + 4, 7, 7, p > r.a ? GOLD : VIO); int nx = x; if (k) nx = text(S, x, y, s.substring(r.a, r.a + k), FG); if (k < r.n) text(S, nx, y, s.substring(r.a + k, r.a + r.n), MUT); }
  if (rdMost) { const int h = RB - RT - 12, th = max(16, h * (RB - RT) / readH); rect(313, RT + 6, 4, h, DIM); rect(313, RT + 6 + (h - th) * rdAt / rdMost, 4, th, GOLD); }
  rect(0, 0, W, RT - 2, BOX); rect(0, RT - 2, W, 2, VIO); friend_(24, 18 + (speaking ? int(1.5f * sinf(now_ / 90.f)) : 0), 3, 0, 1, speaking ? constrain(outLev / 6000, 0.f, 1.f) : 0, false, blinkNow());
  String q = you; if (textW(R, q) > 256) { while (q.length() && textW(R, q + "...") > 256) q.remove(q.length() - 1); q.trim(); q += "..."; } text(R, 52, 10, q, LAV); rect(0, RB, W, 2, VIO); rect(0, RB + 2, W, H - RB - 2, BOX); mid(S, 160, RB + 13, foot, footC);
}
