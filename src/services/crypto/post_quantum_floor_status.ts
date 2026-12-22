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
import { read_peer_downgrade_floor } from "./ratchet_identity_pin";

type CoverageStatus =
  | "supported"
  | "unsupported"
  | "unverified"
  | "downgraded"
  | "untrusted";

export type SessionPostQuantumStatus =
  | "supported"
  | "unsupported"
  | "unverified"
  | "renewing";

export function uncovered_status(
  advertised_key: string | null | undefined,
): "unsupported" | "unverified" {
  return advertised_key ? "unverified" : "unsupported";
}

export async function with_remembered_post_quantum<
  Status extends CoverageStatus,
>(recipient: string, status: Status): Promise<Status | "downgraded"> {
  if (status !== "unsupported" && status !== "unverified") return status;

  const floor = await Promise.resolve()
    .then(() => read_peer_downgrade_floor(recipient.trim().toLowerCase()))
    .catch(() => "unreadable" as const);

  if (floor === "unreadable") return status;

  const seen_before =
    floor.pq_signed_seen || (status === "unsupported" && floor.pq_seen);

  return seen_before ? "downgraded" : status;
}
