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

type CoverageStatus = "supported" | "unsupported" | "downgraded" | "untrusted";

export async function with_remembered_post_quantum<
  Status extends CoverageStatus,
>(recipient: string, status: Status): Promise<Status | "downgraded"> {
  if (status !== "unsupported") return status;

  const floor = await Promise.resolve()
    .then(() => read_peer_downgrade_floor(recipient.trim().toLowerCase()))
    .catch(() => "unreadable" as const);

  if (floor === "unreadable") return status;

  return floor.pq_seen || floor.pq_signed_seen ? "downgraded" : status;
}
