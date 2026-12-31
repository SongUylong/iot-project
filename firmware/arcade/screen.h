/* Sends painted parts to the screen. The chip's own sender (DMA) works while the next part is painted.
   Eric's 2.8 inch screen (red board, 14 pins) ignores the command that turns the picture sideways (0x36), seen on photos of 31 Dec 2026: it stays upright,
   240 dots wide and 320 high with the 14 pins at the top, and it reads blue first. So every part is painted turned, and the colours in gfx.h are blue first. */
#pragma once
#include <driver/spi_master.h>
#include "gfx.h"
enum { TFT_SCK = 21, TFT_SDI = 47, TFT_CS = 41, TFT_DC = 40, TFT_RST = 39, TFT_LED = 42, T_CS = 14, T_DO = 13, T_IRQ = 12 };
static spi_device_handle_t tft, touch_; static uint16_t *buf[2], *glass = nullptr; static spi_transaction_t job[2]; static int which = 0, flying = 0; static bool flip = false; /* false = the 14 pins are on the left */
static uint32_t nBytes = 0, nParts = 0;
static void landed() { while (flying) { spi_transaction_t *t; spi_device_get_trans_result(tft, &t, portMAX_DELAY); flying--; } }
static void bytes(const uint8_t *d, int n, bool data) { spi_transaction_t t = {}; t.length = n * 8; if (n <= 4) { t.flags = SPI_TRANS_USE_TXDATA; memcpy(t.tx_data, d, n); } else t.tx_buffer = d; gpio_set_level(gpio_num_t(TFT_DC), data); spi_device_polling_transmit(tft, &t); }
static void cmd(uint8_t c, std::initializer_list<uint8_t> d = {}) { static DRAM_ATTR uint8_t b[16]; landed(); bytes(&c, 1, false); if (d.size()) { std::copy(d.begin(), d.end(), b); bytes(b, d.size(), true); } }
static void screenBegin() {
  for (int p : {TFT_DC, TFT_RST}) pinMode(p, OUTPUT); pinMode(T_IRQ, INPUT_PULLUP); spi_bus_config_t b = {}; b.sclk_io_num = TFT_SCK; b.mosi_io_num = TFT_SDI; b.miso_io_num = T_DO; b.quadwp_io_num = b.quadhd_io_num = -1; b.max_transfer_sz = TS * H * 2 + 8; ESP_ERROR_CHECK(spi_bus_initialize(SPI2_HOST, &b, SPI_DMA_CH_AUTO));
  spi_device_interface_config_t d = {}; d.clock_speed_hz = 80000000 / 3; d.mode = 0; d.spics_io_num = TFT_CS; d.queue_size = 2; d.flags = SPI_DEVICE_NO_DUMMY; ESP_ERROR_CHECK(spi_bus_add_device(SPI2_HOST, &d, &tft)); spi_device_interface_config_t q = {}; q.clock_speed_hz = 2000000; q.mode = 0; q.spics_io_num = T_CS; q.queue_size = 1; ESP_ERROR_CHECK(spi_bus_add_device(SPI2_HOST, &q, &touch_));
  for (auto &p : buf) p = (uint16_t *)heap_caps_malloc(TS * H * 2, MALLOC_CAP_DMA | MALLOC_CAP_INTERNAL);
  digitalWrite(TFT_RST, HIGH); delay(10); digitalWrite(TFT_RST, LOW); delay(20); digitalWrite(TFT_RST, HIGH); delay(150);
  cmd(0xEF, {0x03, 0x80, 0x02}); cmd(0xCF, {0x00, 0xC1, 0x30}); cmd(0xED, {0x64, 0x03, 0x12, 0x81}); cmd(0xE8, {0x85, 0x00, 0x78}); cmd(0xCB, {0x39, 0x2C, 0x00, 0x34, 0x02}); cmd(0xF7, {0x20}); cmd(0xEA, {0x00, 0x00});
  cmd(0xC0, {0x23}); cmd(0xC1, {0x10}); cmd(0xC5, {0x3E, 0x28}); cmd(0xC7, {0x86}); cmd(0x37, {0x00}); cmd(0x3A, {0x55}); cmd(0xB1, {0x00, 0x18}); cmd(0xB6, {0x08, 0x82, 0x27}); cmd(0xF2, {0x00}); cmd(0x26, {0x01});
  cmd(0xE0, {0x0F, 0x31, 0x2B, 0x0C, 0x0E, 0x08, 0x4E, 0xF1, 0x37, 0x07, 0x10, 0x03, 0x0E, 0x09, 0x00}); cmd(0xE1, {0x00, 0x0E, 0x14, 0x03, 0x11, 0x07, 0x31, 0xC1, 0x48, 0x08, 0x0F, 0x0C, 0x31, 0x36, 0x0F});
  cmd(0x36, {0x28}); cmd(0x11); delay(130); cmd(0x29);
}
/* where a part goes on the upright screen */
static void sendPart(int x, int y, int w, int h) {
  uint16_t *b = buf[which]; Part t = flip ? Part{x, y, w, h, -h, 1, b + (w - 1) * h} : Part{x, y, w, h, h, -1, b + h - 1}; paint(t); if (glass) for (int j = 0; j < h; j++) for (int i = 0; i < w; i++) glass[(y + j) * W + x + i] = *t.at(x + i, y + j);
  uint32_t *p = (uint32_t *)b; for (int n = (w * h + 1) / 2; n--; p++) { uint32_t v = *p; *p = (v & 0x00FF00FF) << 8 | (v >> 8 & 0x00FF00FF); } const int a = flip ? y : H - y - h, c = flip ? W - x - w : x;
  cmd(0x2A, {0, uint8_t(a), 0, uint8_t(a + h - 1)}); cmd(0x2B, {uint8_t(c >> 8), uint8_t(c), uint8_t((c + w - 1) >> 8), uint8_t(c + w - 1)}); cmd(0x2C); gpio_set_level(gpio_num_t(TFT_DC), 1); spi_transaction_t &q = job[which]; q = {}; q.length = w * h * 16; q.tx_buffer = b; spi_device_queue_trans(tft, &q, portMAX_DELAY); flying++; which ^= 1; nBytes += w * h * 2; nParts++;
}
/* sends every square that changed, columns of squares in one go */
static bool frameEnd() { bool any = false; if (fresh) { fresh = false; for (int i = 0; i < NX * NY; i++) sent_[i] = ~sums[i]; } for (int i = 0; i < NX; i++) for (int j = 0; j < NY;) { if (sums[j * NX + i] == sent_[j * NX + i]) { j++; continue; } int k = j; while (k < NY && sums[k * NX + i] != sent_[k * NX + i]) { sent_[k * NX + i] = sums[k * NX + i]; k++; } sendPart(i * TS, j * TS, TS, (k - j) * TS); any = true; j = k; } return any; }
/* one number from the touch chip */
static int xpt(uint8_t c) { spi_transaction_t t = {}; t.flags = SPI_TRANS_USE_TXDATA | SPI_TRANS_USE_RXDATA; t.length = 24; t.tx_data[0] = c; spi_device_polling_transmit(touch_, &t); return (t.rx_data[1] << 8 | t.rx_data[2]) >> 3 & 4095; }
