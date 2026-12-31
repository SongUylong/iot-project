# The voice of the Arcade robot

| File | Runs where | What it does |
|---|---|---|
| `voice.py`, `link.py` | in its own small container (4 GB disk, 3 GB memory) | hears (Parakeet), speaks (Kokoro), and talks with the robot over a locked line |
| `brain.py` | where the official Claude CLI is signed in | keeps one Claude ready, gives it the calendar and tasks of today, saves reminders only after a yes on the robot |

Nothing is reachable from outside the home network, and no sound or words are saved. Keys and addresses are settings on the machines, never in this repository.

**How it is fast**

1. It writes down your words while you still speak. When you let go of the button, they are often ready.
2. Claude's words go to the screen the moment they are written. The voice does not hold them back.
3. The first word ("Sure.", "Let me see.") is sound that was made before. It plays while the next part is being made.
4. With every part of the voice the robot hears which letters it belongs to (`mark`), so the page can move with the voice.
5. A stop ends only the voice. The words stay, and the rest of them still comes.

The voice needs `sherpa-onnx` below version 2: newer ones cannot say words that are not in their word list.
