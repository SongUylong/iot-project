# Programs for the Arcade

| Folder | What it does |
|---|---|
| [`arcade/`](arcade) | The robot: home screen with clock, a small space friend, timer, game, sign light, settings, Wi-Fi |
| [`arcade-test/`](arcade-test) | Tests one part after the other, and reports over USB |

Board: ESP32-S3 N16R8 (16 MB flash, 8 MB OPI PSRAM). Built with `arduino-cli` and the `esp32` core 4.0.0, without extra libraries.
Board options: `PSRAM=opi, FlashSize=16M, PartitionScheme=app3M_fat9M_16MB, USBMode=hwcdc, CDCOnBoot=cdc`.

**Controls:** hold red to talk, blue goes home, the knob changes the loudness or chooses, press the knob for OK.

**This screen is special.** It ignores the command that turns the picture sideways, and it shows red and blue swapped. `arcade/panel.h` does both in the program, and `arcade/test/panel_test.cpp` checks that on a computer. `arcade-test` does not have this fix yet, so its picture is wrong on this screen.

The screen is drawn in memory and only the dots that changed are sent, so it does not flicker.
`arcade/art.h` is made by `arcade/make_art.py` from the pixel world and the fonts in `../arcade/source`.
The Wi-Fi password is typed on the robot and stays in its chip. It is not in this repository.

The first time, the factory program must be replaced by hand: hold BOOT, tap RST, let go of BOOT. After that the Mac can send programs alone.
