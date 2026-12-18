#!/usr/bin/env bash
#
# Aster Communications Inc.
#
# Copyright (c) 2026 Aster Communications Inc.
#
# This file is part of this project.
#
# This program is free software: you can redistribute it and/or modify
# it under the terms of the GNU Affero General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.
#
# This program is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
# GNU Affero General Public License for more details.
#
# You should have received a copy of the GNU Affero General Public License
#
# Plays the new mail sound with the WebKitGTK bundled in an AppImage on a current
# Fedora system, through the same AppRun hooks the AppImage sources, and fails when
# the web process dies or the sound does not play.
#
# The bundled WebKitGTK plays media through GStreamer. Without the bundled audio
# plugins it finds no audio sink and aborts the web process the first time the new
# mail sound plays, so the app closed whenever mail arrived.
#
# Usage: appimage_audio_smoke.sh <path-to-appimage> [container-image]

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ "${1:-}" != "--inside" ]]; then
  [[ "$#" -ge 1 ]] || {
    echo "Usage: $0 <path-to-appimage> [container-image]" >&2
    exit 2
  }
  img="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
  [[ -f "$img" ]] || {
    echo "ERROR: no such AppImage: $img" >&2
    exit 2
  }
  exec docker run --rm \
    -v "$img:/smoke/app.AppImage:ro" \
    -v "$SCRIPT_DIR:/smoke/scripts:ro" \
    -v "$SCRIPT_DIR/../public/aster_new_mail.mp3:/smoke/aster_new_mail.mp3:ro" \
    "${2:-fedora:latest}" bash /smoke/scripts/appimage_audio_smoke.sh --inside /smoke/app.AppImage
fi

img="$2"
work="$(mktemp -d)"
cd "$work"

dnf -y -q install gcc pkgconf-pkg-config webkit2gtk4.1-devel xorg-x11-server-Xvfb \
  mesa-dri-drivers dejavu-sans-fonts pipewire pipewire-pulseaudio wireplumber dbus-daemon dbus-x11 >/dev/null 2>&1
echo "host: $(. /etc/os-release && echo "$PRETTY_NAME"), $(rpm -q gstreamer1)"

gcc -O1 -o audio_play "$SCRIPT_DIR/appimage_smoke/audio_play.c" $(pkg-config --cflags --libs webkit2gtk-4.1)
cp "$SCRIPT_DIR/appimage_smoke/audio_page.html" "$(dirname "$img")/aster_new_mail.mp3" "$work/"

cp "$img" app.AppImage
chmod +x app.AppImage
./app.AppImage --appimage-extract >/dev/null
appdir="$work/squashfs-root"
libdir="$(dirname "$(find "$appdir" -type f -name 'libwebkit2gtk-4.1.so.*' | head -n 1)")"
mapfile -t hooks < <(grep -oE 'apprun-hooks/"?[^" ]+"?' "$appdir/AppRun" | sed -E 's|apprun-hooks/"?([^"]+)"?|\1|')
echo "AppRun hooks: ${hooks[*]}"

export XDG_RUNTIME_DIR="$work/runtime" HOME="$work/home"
mkdir -p -m 700 "$XDG_RUNTIME_DIR" "$HOME"
eval "$(dbus-launch --sh-syntax)"
pipewire >/dev/null 2>&1 &
sleep 1
wireplumber >/dev/null 2>&1 &
pipewire-pulse >/dev/null 2>&1 &
Xvfb :99 -screen 0 1024x768x24 >/dev/null 2>&1 &
trap 'kill $(jobs -p) 2>/dev/null || true' EXIT
sleep 3

failed=0
for mode in element context; do
  status=0
  (
    cd "$appdir/usr"
    set +eu
    export APPDIR="$appdir" DISPLAY=:99 GDK_BACKEND=x11
    this_dir="$appdir"
    for hook in "${hooks[@]}"; do
      . "$appdir/apprun-hooks/$hook" >/dev/null 2>&1
    done
    LD_LIBRARY_PATH="$libdir" timeout 90 "$work/audio_play" "file://$work/audio_page.html#$mode"
  ) > "play_$mode.log" 2>&1 || status=$?
  grep -E "RESULT" "play_$mode.log" || true
  if [[ "$status" -ne 0 ]]; then
    echo "FAIL: the bundled web view did not play the new mail sound ($mode, exit $status)" >&2
    grep -E "autoaudiosink|CRITICAL|not found" "play_$mode.log" | sort | uniq -c | head -n 10 >&2 || true
    failed=1
  fi
done

[[ "$failed" -eq 0 ]] || exit 1
echo "PASS: the new mail sound plays in the bundled web view"
