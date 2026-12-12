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
//
import type { HandshakeChangeKind } from "./ratchet_verification_status";

const CHANGE_RANK: Record<HandshakeChangeKind, number> = {
  older_opening: 0,
  lowered: 1,
  unsigned: 2,
  pq_stripped: 3,
};

export function change_rank(change: HandshakeChangeKind | undefined): number {
  return change && change in CHANGE_RANK
    ? CHANGE_RANK[change]
    : CHANGE_RANK.pq_stripped;
}

export function stronger_handshake_change(
  left: HandshakeChangeKind | undefined,
  right: HandshakeChangeKind | undefined,
): HandshakeChangeKind {
  return change_rank(left) > change_rank(right)
    ? (left ?? "pq_stripped")
    : (right ?? "pq_stripped");
}
