# The voice of the Arcade robot

| File | Runs where | What it does |
|---|---|---|
| `voice.py`, `link.py` | in its own small container (4 GB disk, 3 GB memory) | hears (Parakeet), speaks (Kokoro), and talks with the robot over a locked line |
| `brain.py` | where the official Claude CLI is signed in | keeps one Claude ready, gives it the calendar and tasks of today, saves reminders only after a yes on the robot |

Nothing is reachable from outside the home network, and no sound or words are saved. Keys and addresses are settings on the machines, never in this repository.

**Speed (measured):** ears 0.3 to 1.3 seconds, Claude's first words about 1 second, first sound 3 to 6 seconds after the red button is released.

The voice needs `sherpa-onnx` below version 2: newer ones cannot say words that are not in their word list.
