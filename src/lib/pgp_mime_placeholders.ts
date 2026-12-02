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

const VERSION_PART_MAX_BYTES = 64;

interface PlaceholderCandidate {
  filename: string;
  content_type: string;
  size_bytes: number;
}

export function is_pgp_mime_placeholder(
  candidate: PlaceholderCandidate,
): boolean {
  const content_type = candidate.content_type.trim().toLowerCase();
  const filename = candidate.filename.trim().toLowerCase();

  if (content_type === "application/pgp-encrypted") return true;

  if (filename === "encrypted.asc") {
    return (
      content_type === "application/octet-stream" ||
      content_type === "application/pgp-encrypted"
    );
  }

  return (
    filename === "version.txt" &&
    candidate.size_bytes > 0 &&
    candidate.size_bytes <= VERSION_PART_MAX_BYTES
  );
}

export function without_pgp_mime_placeholders<T extends PlaceholderCandidate>(
  items: T[],
): T[] {
  return items.some(is_pgp_mime_placeholder)
    ? items.filter((item) => !is_pgp_mime_placeholder(item))
    : items;
}
