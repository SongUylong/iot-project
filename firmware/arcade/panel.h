/* Eric's 2.8 inch screen (red board, 14 pins) ignores the command that turns the picture sideways (0x36), seen on photos of 31 Dec 2026:
   it stays upright, 240 dots wide and 320 high with the 14 pins at the top, and shows red and blue swapped. So the program turns the picture and swaps the colours itself.
   Needs fb, old_, W, H, and three small functions: panelWindow, panelSend, panelEnd. test/panel_test.cpp checks this file on the Mac. */
#pragma once
static bool flip = false; /* false = the 14 pins are on the left, true = on the right */
static void push(int x0, int y0, int x1, int y1) {
  static uint16_t blk[16][240]; const int n = y1 - y0 + 1, w = x1 - x0 + 1;
  if (flip) panelWindow(y0, W - 1 - x1, y1, W - 1 - x0); else panelWindow(H - 1 - y1, x0, H - 1 - y0, x1);
  /* one line of the screen is one column of the picture. 16 columns at a time, because the memory is much faster along a row */
  for (int d = 0; d < w; d += 16) { const int m = w - d < 16 ? w - d : 16; for (int y = y0; y <= y1; y++) { const uint16_t *s = fb + y * W; const int q = flip ? y - y0 : y1 - y; for (int k = 0; k < m; k++) { const uint16_t c = s[flip ? x1 - d - k : x0 + d + k]; blk[k][q] = c >> 11 | (c & 0x07E0) | c << 11; } } for (int k = 0; k < m; k++) panelSend(blk[k], n); }
  panelEnd(); for (int y = y0; y <= y1; y++) memcpy(old_ + y * W + x0, fb + y * W + x0, w * 2);
}
