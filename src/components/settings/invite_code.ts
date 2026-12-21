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
const INVITE_CODE_MIN = 4;
const INVITE_CODE_MAX = 16;

function safe_decode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function extract_invite_code(raw: string): string | null {
  const value = raw.trim();

  if (!value) return null;

  let candidate = value;
  const path_match = value.match(/\/invite\/([^/?#\s]+)/i);

  if (path_match) {
    candidate = safe_decode(path_match[1]);
  } else {
    const query_match = value.match(/[?&](?:ref|code|invite)=([^&#\s]+)/i);

    if (query_match) candidate = safe_decode(query_match[1]);
  }

  const code = candidate.replace(/[^a-z0-9]/gi, "").toUpperCase();

  if (code.length < INVITE_CODE_MIN || code.length > INVITE_CODE_MAX) {
    return null;
  }

  return code;
}
