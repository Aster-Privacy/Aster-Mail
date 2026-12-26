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
export const RATCHET_UNDECRYPTABLE_SENTINEL =
  "\x00ASTER_RATCHET_UNDECRYPTABLE\x00";

export const PGP_UNDECRYPTABLE_SENTINEL = "\x00ASTER_PGP_UNDECRYPTABLE\x00";

export function is_undecryptable_body(body: string | null | undefined) {
  return (
    typeof body === "string" &&
    (body === RATCHET_UNDECRYPTABLE_SENTINEL ||
      body.includes(PGP_UNDECRYPTABLE_SENTINEL))
  );
}

export const RATCHET_PENDING_SENTINEL = "\x00ASTER_RATCHET_PENDING\x00";

export function is_pending_decrypt_body(body: string | null | undefined) {
  return body === RATCHET_PENDING_SENTINEL;
}

export function is_unreadable_body(body: string | null | undefined) {
  return (
    typeof body === "string" &&
    (is_undecryptable_body(body) ||
      body.includes(RATCHET_UNDECRYPTABLE_SENTINEL) ||
      body.includes(RATCHET_PENDING_SENTINEL))
  );
}
