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
# Removes graphics and Wayland client libraries from a bundled AppImage and
# repacks it, so the app uses the host copies instead.
#
# linuxdeploy pulls libwayland-client.so.0 into the AppDir as a dependency of
# GTK and WebKitGTK. On a distribution whose Mesa is newer than the build host's
# wayland, the bundled copy shadows the host one, libEGL_mesa.so.0 then fails to
# resolve wl_fixes_interface, and WebKitGTK aborts with
# "Could not create default EGL display: EGL_BAD_PARAMETER". The window opens but
# never paints. The same applies to the other driver-adjacent libraries listed
# below, all of which are on the AppImage project's excludelist.
#
# The bundler also leaves out a few libraries that the bundled ones still need.
# WebKitGTK links the Flite speech engine, Flite links ALSA, and ALSA is on the same
# excludelist, so the app fails to start on a system that has no ALSA runtime. Any
# library named in BUNDLE_LIBS below is copied in from the build host when something
# in the AppDir needs it and the bundler left it out.
#
# FreeType is on the excludelist too, but WebKitGTK's Skia is compiled against the
# build host's FreeType headers. FreeType 2.13 changed the layout of the COLRv1
# color-stop structures, so with a newer host copy Skia aborts the web process on
# the first flag or ZWJ emoji it draws. Bundling the build host's FreeType keeps
# the library and the headers WebKitGTK was compiled against in step.
#
# WebKitGTK plays audio through GStreamer. The bundler copies the GStreamer core
# libraries but none of its plugins, so the bundled WebKitGTK finds no audio sink
# and aborts the web process the first time the new mail sound plays. The plugins
# named in GST_PLUGINS are copied in from the build host with the plugin scanner and
# the libraries they need, and an AppRun hook points GStreamer at them.
#
# Usage: fix_appimage_libs.sh <path-to-appimage> [more...]

set -euo pipefail

EXCLUDED_LIBS=(
  "libwayland-client.so.*"
  "libwayland-server.so.*"
  "libwayland-cursor.so.*"
  "libwayland-egl.so.*"
  "libEGL.so.*"
  "libGL.so.*"
  "libGLX.so.*"
  "libGLdispatch.so.*"
  "libglapi.so.*"
  "libgbm.so.*"
  "libdrm.so.*"
  "libdrm_*.so.*"
)

need() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "ERROR: $1 is required but not installed" >&2
    exit 1
  }
}

BUNDLE_LIBS=(
  "libasound.so.2"
  "libfreetype.so.6"
)

GST_PLUGINS=(
  coreelements
  app
  audioconvert
  audioresample
  audiomixer
  audiorate
  volume
  playback
  typefindfunctions
  autodetect
  pulseaudio
  alsa
  audioparsers
  wavparse
  mpg123
  ogg
  vorbis
  opus
  flac
  isomp4
  matroska
  id3demux
  icydemux
  interleave
  audiofx
  gio
  debugutilsbad
)

HOST_ONLY_LIBS='^(ld-linux.*|linux-vdso.*|libc|libm|libdl|libpthread|librt|libresolv|libutil|libstdc\+\+|libgcc_s|libX11|libX11-xcb|libxcb|libxcb-.*|libdbus-1|libsystemd|libudev|libGL.*|libEGL|libdrm.*|libgbm|libwayland-.*|libz)\.so'

GST_HOOK=aster-gstreamer.sh

need mksquashfs
need unsquashfs
need find
need readelf
need patchelf
need ldd

# True when some binary or library inside the AppDir records $2 as a dependency.
needed_by_appdir() {
  local dir="$1" soname="$2" f
  while IFS= read -r f; do
    if readelf -d "$f" 2>/dev/null | grep -q "NEEDED.*\[$soname\]"; then
      return 0
    fi
  done < <(find "$dir" -type f \( -name "*.so" -o -name "*.so.*" -o -perm -u+x \))
  return 1
}

# Prints the path of $1 on the build host.
host_library() {
  local soname="$1" path
  path="$(ldconfig -p 2>/dev/null | awk -v s="$soname" '$1 == s {print $NF; exit}')"
  [[ -n "$path" && -e "$path" ]] || return 1
  printf '%s\n' "$path"
}

host_gst_dir() {
  local core
  core="$(ldconfig -p 2>/dev/null | awk '$1 == "libgstreamer-1.0.so.0" {print $NF; exit}')"
  [[ -n "$core" ]] || return 1
  core="$(readlink -f "$core")"
  [[ -d "$(dirname "$core")/gstreamer-1.0" ]] || return 1
  dirname "$core"
}

copy_missing_deps() {
  local libdir="$1" target="$2" line soname path
  while IFS= read -r line; do
    soname="$(awk '{print $1}' <<<"$line")"
    path="$(awk '$2 == "=>" {print $3}' <<<"$line")"
    [[ -n "$path" && "$path" == /* ]] || continue
    [[ "$soname" =~ $HOST_ONLY_LIBS ]] && continue
    [[ "$path" == "$libdir"/* ]] && continue
    [[ -e "$libdir/$soname" ]] && continue
    cp -L "$path" "$libdir/$soname"
    patchelf --set-rpath '$ORIGIN' "$libdir/$soname"
    echo "  bundling $soname for GStreamer"
  done < <(LD_LIBRARY_PATH="$libdir" ldd "$target" 2>/dev/null)
}

bundle_gstreamer() {
  local appdir="$1" libdir="$2" host plugin src scanner rel
  [[ -e "$libdir/libgstreamer-1.0.so.0" ]] || return 0
  [[ -d "$libdir/gstreamer-1.0" ]] && return 0
  host="$(host_gst_dir)" || {
    echo "ERROR: the AppDir bundles GStreamer but the build host has no GStreamer plugins" >&2
    exit 1
  }
  mkdir -p "$libdir/gstreamer-1.0" "$libdir/gstreamer1.0/gstreamer-1.0"
  for plugin in "${GST_PLUGINS[@]}"; do
    src="$host/gstreamer-1.0/libgst$plugin.so"
    [[ -f "$src" ]] || {
      echo "ERROR: the build host is missing the GStreamer plugin $plugin ($src)" >&2
      exit 1
    }
    cp -L "$src" "$libdir/gstreamer-1.0/"
    patchelf --set-rpath '$ORIGIN/..' "$libdir/gstreamer-1.0/libgst$plugin.so"
  done
  scanner="$host/gstreamer1.0/gstreamer-1.0/gst-plugin-scanner"
  [[ -x "$scanner" ]] || {
    echo "ERROR: the build host has no gst-plugin-scanner at $scanner" >&2
    exit 1
  }
  cp -L "$scanner" "$libdir/gstreamer1.0/gstreamer-1.0/gst-plugin-scanner"
  patchelf --set-rpath '$ORIGIN/../..' "$libdir/gstreamer1.0/gstreamer-1.0/gst-plugin-scanner"

  local target
  while IFS= read -r target; do
    copy_missing_deps "$libdir" "$target"
  done < <(find "$libdir/gstreamer-1.0" "$libdir/gstreamer1.0" -type f)
  echo "  bundling ${#GST_PLUGINS[@]} GStreamer plugins from $host"

  rel="${libdir#"$appdir"/}"
  mkdir -p "$appdir/apprun-hooks"
  cat > "$appdir/apprun-hooks/$GST_HOOK" <<HOOK
gst_dir="\$APPDIR/$rel"
export GST_PLUGIN_SYSTEM_PATH_1_0="\$gst_dir/gstreamer-1.0"
export GST_PLUGIN_PATH_1_0="\$gst_dir/gstreamer-1.0"
export GST_PLUGIN_SCANNER_1_0="\$gst_dir/gstreamer1.0/gstreamer-1.0/gst-plugin-scanner"
export GST_REGISTRY_1_0="\${XDG_CACHE_HOME:-\$HOME/.cache}/aster-mail/gstreamer-1.0/registry-\$(uname -m).bin"
mkdir -p "\$(dirname "\$GST_REGISTRY_1_0")" 2>/dev/null || true
unset gst_dir
HOOK
  if ! grep -q "$GST_HOOK" "$appdir/AppRun"; then
    grep -q '^exec ' "$appdir/AppRun" || {
      echo "ERROR: could not find where to source the GStreamer hook in AppRun" >&2
      exit 1
    }
    awk -v hook="source \"\$this_dir\"/apprun-hooks/\"$GST_HOOK\"" \
      '!done && /^exec / {print hook; done = 1} {print}' "$appdir/AppRun" > "$appdir/AppRun.new"
    chmod --reference="$appdir/AppRun" "$appdir/AppRun.new"
    mv "$appdir/AppRun.new" "$appdir/AppRun"
  fi
  GST_ADDED=1
}

fix_one() {
  local img
  img="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"

  [[ -f "$img" ]] || {
    echo "ERROR: no such AppImage: $img" >&2
    exit 1
  }

  local work
  work="$(mktemp -d -t aster-appimage-XXXXXXXX)"
  # shellcheck disable=SC2064
  trap "rm -rf '$work'" RETURN

  chmod +x "$img"

  local offset
  offset="$("$img" --appimage-offset)"
  [[ "$offset" =~ ^[0-9]+$ ]] || {
    echo "ERROR: could not read the AppImage payload offset of $img" >&2
    exit 1
  }

  ( cd "$work" && "$img" --appimage-extract >/dev/null )
  local appdir="$work/squashfs-root"
  [[ -d "$appdir" ]] || {
    echo "ERROR: extracting $img produced no AppDir" >&2
    exit 1
  }

  local removed=0 pattern hit
  for pattern in "${EXCLUDED_LIBS[@]}"; do
    while IFS= read -r hit; do
      echo "  removing bundled $(basename "$hit")"
      rm -f "$hit"
      removed=$((removed + 1))
    done < <(find "$appdir" -type f -name "$pattern")
  done

  local libdir added=0 soname source
  libdir="$(dirname "$(find "$appdir" -type f -name "libwebkit2gtk-4.1.so.*" | head -n 1)")"
  GST_ADDED=0
  if [[ -d "$libdir" ]]; then
    bundle_gstreamer "$appdir" "$libdir"
    added=$((added + GST_ADDED))
    for soname in "${BUNDLE_LIBS[@]}"; do
      [[ -e "$libdir/$soname" ]] && continue
      needed_by_appdir "$appdir" "$soname" || continue
      source="$(host_library "$soname")" || {
        echo "ERROR: the AppDir needs $soname but the build host does not have it" >&2
        exit 1
      }
      cp -L "$source" "$libdir/$soname"
      echo "  bundling $soname from $source"
      added=$((added + 1))
    done
  fi

  if [[ "$removed" -eq 0 && "$added" -eq 0 ]]; then
    echo "$(basename "$img"): nothing to change, leaving it untouched"
    return 0
  fi

  head -c "$offset" "$img" > "$work/runtime.bin"

  # Repack with the same compressor the bundler used, so the AppImage does not
  # grow and the runtime can still read it.
  local comp=""
  tail -c "+$((offset + 1))" "$img" > "$work/original.squashfs"
  comp="$(unsquashfs -s "$work/original.squashfs" 2>/dev/null | awk '/^Compression/ {print $2}')" || true
  rm -f "$work/original.squashfs"
  case "$comp" in
    zstd | xz | lzo | lz4 | gzip) ;;
    *) comp="gzip" ;;
  esac

  chmod -R u+rwX,go+rX,go-w "$appdir"
  mksquashfs "$appdir" "$work/payload.squashfs" \
    -root-owned -noappend -no-progress -quiet -mkfs-time 0 -comp "$comp" -b 128K
  cat "$work/runtime.bin" "$work/payload.squashfs" > "$work/repacked.AppImage"
  chmod +x "$work/repacked.AppImage"

  # The repacked file has to still be a working AppImage before it replaces the
  # original, so unpack it once more and check that nothing excluded came back.
  local verify="$work/verify"
  mkdir -p "$verify"
  ( cd "$verify" && "$work/repacked.AppImage" --appimage-extract >/dev/null )
  for pattern in "${EXCLUDED_LIBS[@]}"; do
    if find "$verify/squashfs-root" -type f -name "$pattern" | grep -q .; then
      echo "ERROR: $pattern is still bundled after repacking $img" >&2
      exit 1
    fi
  done
  [[ -x "$verify/squashfs-root/AppRun" ]] || {
    echo "ERROR: the repacked $img has no runnable AppRun" >&2
    exit 1
  }
  for soname in "${BUNDLE_LIBS[@]}"; do
    if needed_by_appdir "$verify/squashfs-root" "$soname" &&
      ! find "$verify/squashfs-root" -name "$soname" | grep -q .; then
      echo "ERROR: $soname is needed but missing after repacking $img" >&2
      exit 1
    fi
  done

  if [[ -e "$verify/squashfs-root/${libdir#"$appdir"/}/libgstreamer-1.0.so.0" ]]; then
    [[ -f "$verify/squashfs-root/apprun-hooks/$GST_HOOK" ]] &&
      grep -q "$GST_HOOK" "$verify/squashfs-root/AppRun" &&
      find "$verify/squashfs-root" -name "libgstautodetect.so" | grep -q . || {
      echo "ERROR: the GStreamer plugins or their AppRun hook are missing after repacking $img" >&2
      exit 1
    }
  fi

  mv "$work/repacked.AppImage" "$img"
  echo "$(basename "$img"): removed $removed and added $added bundled libraries, then repacked"
}

[[ "$#" -ge 1 ]] || {
  echo "Usage: $0 <path-to-appimage> [more...]" >&2
  exit 1
}

for target in "$@"; do
  fix_one "$target"
done
