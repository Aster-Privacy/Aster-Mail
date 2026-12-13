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
import { lookup_lane_key_pin, pin_lane_key } from "./ratchet_lane_sender_pin";
import {
  note_lane_drop,
  settle_lane_drop,
} from "./ratchet_verification_status";

export async function note_lane_key_present(
  recipient_email: string,
): Promise<void> {
  await pin_lane_key(recipient_email);
  settle_lane_drop(recipient_email);
}

export async function long_term_lane_allowed(
  recipient_email: string,
): Promise<boolean> {
  const pin = await lookup_lane_key_pin(recipient_email);

  if (pin === "unpinned") return true;

  if (pin === "pinned") note_lane_drop(recipient_email);

  return false;
}
