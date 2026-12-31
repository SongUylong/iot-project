#!/bin/bash
# Builds and installs the Mac side of the Arcade robot: install.sh [helper|driver|remove]. The driver (the microphone in the sound list) needs the Mac password, macOS asks for it.
set -euo pipefail
D="$(cd "$(dirname "$0")" && pwd)"; APP="$HOME/Applications/Lumen Arcade Link.app"; AG="$HOME/Library/LaunchAgents/com.lumen.arcade.link.plist"; U="gui/$(id -u)"; HAL=/Library/Audio/Plug-Ins/HAL; W="${1:-helper}"
ID="$(security find-identity -v -p codesigning | awk -F'"' '/Apple Development|Developer ID Application/{print $2; exit}')"; ID="${ID:--}"
if [ "$W" = helper ]; then
  mkdir -p "$APP/Contents/MacOS" "$HOME/Library/Logs"; swiftc -O -swift-version 5 -o "$APP/Contents/MacOS/LumenArcadeLink" "$D"/helper/*.swift; cp "$D/helper/Info.plist" "$APP/Contents/Info.plist"; codesign -s "$ID" --force --timestamp=none "$APP" 2>/dev/null
  cat > "$AG" <<P
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict><key>Label</key><string>com.lumen.arcade.link</string><key>ProgramArguments</key><array><string>$APP/Contents/MacOS/LumenArcadeLink</string></array><key>RunAtLoad</key><true/><key>KeepAlive</key><true/><key>ThrottleInterval</key><integer>10</integer><key>StandardOutPath</key><string>$HOME/Library/Logs/lumen-arcade.log</string><key>StandardErrorPath</key><string>$HOME/Library/Logs/lumen-arcade.log</string></dict></plist>
P
  launchctl bootout "$U/com.lumen.arcade.link" 2>/dev/null || true; sleep 1; launchctl bootstrap "$U" "$AG"; echo "helper runs"
elif [ "$W" = driver ]; then
  B="$D/driver/LumenArcade.driver"; rm -rf "$B"; mkdir -p "$B/Contents/MacOS"; cp "$D/driver/Info.plist" "$B/Contents/"; clang -O2 -Wall -Wextra -bundle -fvisibility=hidden -arch arm64 -arch x86_64 -mmacosx-version-min=13.0 -o "$B/Contents/MacOS/LumenArcade" "$D/driver/LumenArcade.c" -framework CoreAudio -framework CoreFoundation
  T="$(mktemp)"; cc -w -o "$T" "$D/driver/test.c" -framework CoreFoundation -framework CoreAudio; "$T" "$B"; rm -f "$T"; codesign -s "$ID" --force --timestamp=none "$B" 2>/dev/null
  osascript -e "do shell script \"rm -rf '$HAL/LumenArcade.driver' && cp -R '$B' '$HAL/' && chown -R root:wheel '$HAL/LumenArcade.driver' && killall coreaudiod\" with prompt \"Lumen wants to add the microphone Lumen Arcade to your Mac. The sound of the Mac starts again for 2 seconds.\" with administrator privileges"; echo "microphone installed"
elif [ "$W" = remove ]; then
  launchctl bootout "$U/com.lumen.arcade.link" 2>/dev/null || true; rm -f "$AG"; rm -rf "$APP"; [ -d "$HAL/LumenArcade.driver" ] && osascript -e "do shell script \"rm -rf '$HAL/LumenArcade.driver' && killall coreaudiod\" with administrator privileges"; echo "removed"
fi
