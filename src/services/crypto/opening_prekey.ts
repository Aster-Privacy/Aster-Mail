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
import { type BootstrapClaim } from "./bootstrap_replay";
import { discard_used_one_time_prekey } from "./ratchet_receive_io";
import { type RatchetRecipientData } from "./ratchet_types";

export async function discard_opening_one_time_prekey(
  data: RatchetRecipientData,
  claim: BootstrapClaim | null,
): Promise<void> {
  if (claim === "disputed") return;

  await discard_used_one_time_prekey(data);
}
