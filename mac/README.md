# The Mac side of the Arcade robot

- `driver/`: the microphone "Lumen Arcade" for every app. A small CoreAudio device of our own, with a hidden end where the sound goes in. `test.c` checks it without installing.
- `helper/`: finds the robot in the home network, brings its sound into that microphone, changes the loudness when the knob turns, and tells the robot what the agents do. It starts by itself and does nothing while nothing happens.

`./install.sh helper`, `./install.sh driver` (macOS asks for the password), `./install.sh remove`.

The robot sends sound only while an app uses the microphone. Every 10 ms part goes out twice and is encrypted (AES-GCM). When the lid of the Mac is closed, the Mac takes the robot as its microphone; when it opens, it goes back to the one before.
