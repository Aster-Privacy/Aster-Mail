//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//

const ALLOWED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/gif",
  "image/webp",
  "image/bmp",
  "image/tiff",
  "image/heic",
  "image/heif",
  "image/avif",
  "image/apng",
  "image/jfif",
  "image/x-icon",
  "image/vnd.microsoft.icon",
]);

const CONTENT_TYPE_ALIASES = new Map<string, string>(
  Object.entries({
    "image/pjpeg": "image/jpeg",
    "image/x-png": "image/png",
    "image/x-citrix-jpeg": "image/jpeg",
    "image/x-citrix-png": "image/png",
    "image/x-ms-bmp": "image/bmp",
    "image/x-bmp": "image/bmp",
    "image/tif": "image/tiff",
    "image/x-tiff": "image/tiff",
    "image/vnd.microsoft.icon": "image/x-icon",
    "image/jpg": "image/jpeg",
  }),
);

const IMAGE_EXTENSION_TYPES = new Map<string, string>(
  Object.entries({
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    jpe: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    bmp: "image/bmp",
    tif: "image/tiff",
    tiff: "image/tiff",
    heic: "image/heic",
    heif: "image/heif",
    avif: "image/avif",
    apng: "image/apng",
    jfif: "image/jpeg",
    ico: "image/x-icon",
  }),
);

const GENERIC_CONTENT_TYPES = new Set([
  "",
  "application/octet-stream",
  "binary/octet-stream",
  "application/binary",
  "content/unknown",
]);

function normalize_content_type(raw: string | undefined | null): string {
  const base = (raw || "").split(";")[0].trim().toLowerCase();

  return CONTENT_TYPE_ALIASES.get(base) ?? base;
}

function extension_content_type(filename: string | undefined | null): string {
  const match = /[.]([a-z0-9]+)\s*$/i.exec((filename || "").trim());

  if (!match) return "";

  return IMAGE_EXTENSION_TYPES.get(match[1].toLowerCase()) ?? "";
}

export function resolved_image_content_type(meta: {
  content_type?: string;
  filename?: string;
  content_id?: string;
  is_inline?: boolean;
}): string | null {
  const declared = normalize_content_type(meta.content_type);

  if (ALLOWED_IMAGE_TYPES.has(declared)) return declared;

  if (GENERIC_CONTENT_TYPES.has(declared)) {
    const inferred = extension_content_type(meta.filename);

    if (inferred) return inferred;

    if (meta.content_id || meta.is_inline === true) return "image/png";
  }

  return null;
}

export function effective_content_type(
  content_type: string,
  filename: string | null,
): string {
  return (
    resolved_image_content_type({ content_type, filename: filename ?? "" }) ??
    content_type
  );
}
