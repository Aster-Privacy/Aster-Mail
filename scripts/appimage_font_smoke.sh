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
# along with this program. If not, see <https://www.gnu.org/licenses/>.
#
# Renders color emoji with the WebKitGTK bundled in an AppImage on a current
# Fedora system, and fails when the web process dies or no color reaches the page.
#
# The AppImage takes FreeType from the host unless it bundles its own. WebKitGTK
# is compiled against the build host's FreeType headers, and newer FreeType
# releases changed the layout of the COLRv1 color-stop structures, so the bundled
# Skia read past its color-stop vector and aborted the web process every time a
# message containing a flag or ZWJ emoji was shown.
#
# Usage: appimage_font_smoke.sh <path-to-appimage> [container-image]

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
    "${2:-fedora:latest}" bash /smoke/scripts/appimage_font_smoke.sh --inside /smoke/app.AppImage
fi

img="$2"
work="$(mktemp -d)"
cd "$work"

dnf -y -q install gcc pkgconf-pkg-config webkit2gtk4.1-devel xorg-x11-server-Xvfb \
  google-noto-color-emoji-fonts dejavu-sans-fonts mesa-dri-drivers python3-pillow >/dev/null
echo "host: $(. /etc/os-release && echo "$PRETTY_NAME"), $(rpm -q freetype)"

gcc -O1 -o colr_render "$SCRIPT_DIR/appimage_smoke/colr_render.c" $(pkg-config --cflags --libs webkit2gtk-4.1)

cp "$img" app.AppImage
chmod +x app.AppImage
./app.AppImage --appimage-extract >/dev/null
appdir="$work/squashfs-root"
libdir="$(dirname "$(find "$appdir" -type f -name 'libwebkit2gtk-4.1.so.*' | head -n 1)")"

Xvfb :99 -screen 0 1280x1024x24 >/dev/null 2>&1 &
xvfb_pid=$!
trap 'kill "$xvfb_pid" 2>/dev/null || true' EXIT
sleep 2

status=0
(
  cd "$appdir/usr"
  set +eu
  export APPDIR="$appdir" DISPLAY=:99 GDK_BACKEND=x11
  for hook in "$appdir"/apprun-hooks/*.sh; do
    [[ -f "$hook" ]] && . "$hook" >/dev/null 2>&1
  done
  LD_LIBRARY_PATH="$libdir" timeout 120 "$work/colr_render" "$work/render.png"
) > render.log 2>&1 || status=$?

grep -E "RESULT|assert" render.log || true

if [[ "$status" -ne 0 ]]; then
  echo "FAIL: the bundled web view did not render color emoji (exit $status)" >&2
  tail -n 20 render.log >&2
  exit 1
fi

python3 -I - "$work/render.png" <<'PY'
import sys
from PIL import Image
image = Image.open(sys.argv[1]).convert("RGB")
pixels = getattr(image, "get_flattened_data", image.getdata)()
colored = sum(1 for r, g, b in pixels if max(r, g, b) - min(r, g, b) > 60)
print(f"colored pixels: {colored}")
if colored < 1000:
    sys.exit("FAIL: emoji rendered without color")
PY

echo "PASS: color emoji render in the bundled web view"
