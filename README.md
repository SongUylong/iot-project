# IoT projects

Two small ESP32 projects in the Lumen style, with guides you can open in a browser.

**Live site:** https://portfolio.uylonglab.xyz/lumen/

| Folder | What it is |
|---|---|
| [`arcade/`](arcade) | **Lumen Arcade**: a desk robot in an arcade cabinet, with a touch screen, microphone and speaker. 3D guide, print files and source. |
| [`arcade-wires/`](arcade-wires) | The Arcade on a table in 3D: every real part, every wire, one at a time |
| [`arcade-board/`](arcade-board) | The Arcade wiring board, with a photo of every part |
| [`racer/`](racer) | **Lumen Racer**: a metal car with 4 mecanum wheels and an Xbox controller. 3D car, test drive, wiring and build steps. |
| [`site/dist/racer-38/`](site/dist/racer-38) | The car's new solder board for a 38-pin ESP32: 22 animated steps, 123 multimeter tests. Source: `arcade-wires/source/car38*` |
| [`firmware/`](firmware) | The programs for the ESP32-S3: `arcade` is the robot itself, `arcade-test` tests every part |
| [`site/`](site) | The website: home page and the shopping list by shop |

![Lumen Arcade](arcade/images/arcade.png)

**Status (31 December 2026).** The Arcade is wired on its own solder board and runs its first program: face, clock, timer, game, sign light, settings and Wi-Fi. Still to come: the voice service that answers, and the printed case, which waits for measurements of the real parts. The car is wired; its program is not written yet.

## Change something

| To change | Edit | Then run |
|---|---|---|
| Items or prices | `site/build.py` | `python3 site/build.py` |
| Build from zero, both projects | `arcade-wires/source/` | `arcade-wires/source/build.sh` |
| The car page | `racer/source/` | `racer/source/build.sh`, then `python3 site/build.py` |
| The 3D wiring page | `arcade-wires/source/` | `arcade-wires/source/build.sh` |
| The Arcade guide or print files | `arcade/source/` | `arcade/source/build.sh`, then `python3 site/build.py` |

The original photos are not in this repository, so the car page, the wiring board and the site can only be rebuilt where those photos are. The finished pages are included.
