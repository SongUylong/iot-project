# Programs for the Arcade

| Folder | What it does |
|---|---|
| [`arcade/`](arcade) | The robot: home screen with clock, a small space friend, timer, game, sign light, settings, Wi-Fi |
| [`arcade-test/`](arcade-test) | Tests one part after the other, and reports over USB |

Board: ESP32-S3 N16R8 (16 MB flash, 8 MB OPI PSRAM). Built with `arduino-cli` and the `esp32` core 4.0.0, without extra libraries.
Board options: `PSRAM=opi, FlashSize=16M, PartitionScheme=app3M_fat9M_16MB, USBMode=hwcdc, CDCOnBoot=cdc`.

**Controls:** hold red to talk, blue goes home, the knob changes the loudness or chooses, press the knob for OK.

**This screen is special.** It ignores the command that turns the picture sideways, and it reads blue first. So `arcade/gfx.h` and `arcade/screen.h` paint everything already turned. `arcade-test` does not have this yet, so its picture is wrong on this screen.

**How the drawing works.** Each page is described again for every picture, up to 60 times a second. The screen is seen as 20 x 15 squares, and only the squares that changed are painted and sent. On the robot: about 2 ms to draw the home page, 50 ms for a whole new page.

**Wi-Fi.** The robot opens its own small Wi-Fi with a new password every time and shows it as a QR code (`arcade/phone.h`, `arcade/qr.h`). The password can also be typed on the robot.

**Talking, the Mac, the agents.** `arcade/net.h` holds two encrypted lines: to the voice server at home (`../server`) and from the Mac (`../mac`). The keys come once over the cable and stay in the chip. New programs arrive over Wi-Fi.

**The answer page.** `arcade/read.h` cuts the answer into rows between words, gives every thing of a list its own line, colours the words that are already spoken, and moves the page along. A finger or the knob moves it too.

**Lines over USB** help to test it: `info`, `shot`, `check` and more, see the top of `arcade/arcade.ino`.

`arcade/art.h` is made by `arcade/make_art.py` and `arcade/world.py`, from the pixel world and the fonts in `../arcade/source`.
The Wi-Fi password is typed on the robot and stays in its chip. It is not in this repository.

The first time, the factory program must be replaced by hand: hold BOOT, tap RST, let go of BOOT. After that the Mac can send programs alone.
