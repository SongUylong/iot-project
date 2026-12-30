# Lumen Arcade

A small desk robot in the shape of an arcade cabinet. It has a 2.8" touch screen, a microphone, a speaker, a knob, two buttons and a glowing sign, and runs on an ESP32-S3.

![The assembled print files](images/arcade.png)

**Status: draft 2, not built yet.** The pieces are closed, fit together and have open holes in computer checks. Nobody has printed or wired it yet.

## What is here

| | |
|---|---|
| [`index.html`](index.html) | Build guide with a 3D model: parts and prices, wiring, printing and 11 build steps. Download it and open it in a browser. |
| [`print-files/`](print-files) | Three 3MF files, one for each printer bed |
| [`source/`](source) | The code that makes the print files and the guide |

## Printing

| File | Pieces | Colour |
|---|---|---|
| Bed 1 | Cabinet, back door, pegs | Violet |
| Bed 2 | Both sides, knob, feet | Violet, gold from 2.4 mm up |
| Bed 3 | Screen panel, sign | Black |

- 0.2 mm layers, 0.4 mm nozzle, 5 walls, 15% infill, no supports
- 3 mm brim on the cabinet
- Fits a 220 x 220 mm bed, about 225 g in total
- White paper goes behind the letters of the sign

**Print bed 3 first** and test it with your screen. The screen sizes come from the [maker's drawing](https://www.lcdwiki.com/res/MSP2807/MSP2807_Size.pdf) of the MSP2807 module. The openings for the USB socket, the switch and the speaker are estimates, so measure your parts before you print the rest. The switch hole is still made for a small slide switch. The parts list now uses a 3A rocker switch, so wait for corrected files before you print beds 1 and 2.

## Main parts

ESP32-S3 N16R8 board, 2.8" ILI9341 touch screen (MSP2807), INMP441 microphone, MAX98357 amplifier, 3 W boxed speaker, KY-040 knob module, two 12 mm push buttons, 8-LED WS2812 bar. The full list with prices and photos is on the [shopping page](https://portfolio.uylonglab.xyz/lumen/shop/).

## Wiring

| Part | Pins on the ESP32-S3 |
|---|---|
| Microphone | WS 4, SCK 5, SD 6 |
| Amplifier | DIN 7, BCLK 15, LRC 16 |
| Screen | CS 41, RESET 39, DC 40, SDI 47, SCK 21, LED 42 |
| Touch | T_CLK 21, T_DIN 47, T_CS 14, T_DO 13, T_IRQ 12 |
| Knob | CLK 1, DT 2, SW 8 |
| Buttons | Talk 38, stop 17 |
| Light bar | DIN 18, through 330 ohm |

The microphone, amplifier and most screen pins match the [XiaoZhi firmware](https://github.com/78/xiaozhi-esp32) board `bread-compact-wifi-lcd`. Two are different: screen RESET is 39 (not 45) and the talk button is 38 (not 0), so the start-up pins stay free. Set both in the firmware, and build it for the ILI9341 screen. Touch, the knob, the stop button and the light bar need extra code, which is not written yet.

## Build it yourself

You need Python 3 and [Bun](https://bun.sh).

```bash
source/build.sh
```

This checks the pieces, writes the print files and makes `index.html`.

## Credits

3D view: [three.js](https://threejs.org) and [three-bvh-csg](https://github.com/gkjohnson/three-bvh-csg). Print pieces: [Manifold](https://github.com/elalish/manifold). Fonts: Pixelify Sans and Cascadia Code (Nerd Fonts version), both under the SIL Open Font License.
