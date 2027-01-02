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
import { read_sender_history } from "./ratchet_identity_pin";
import { open_pin_contact, unpinned_history_refusal } from "./saved_pin_lookup";

export type SenderHistoryRefusal = Awaited<
  ReturnType<typeof unpinned_history_refusal>
>;

export async function unpinned_sender_refusal(
  pin_id: string,
): Promise<SenderHistoryRefusal> {
  try {
    const slot = pin_id ? await open_pin_contact(pin_id) : null;

    if (!slot) return "unreadable";

    return await unpinned_history_refusal(
      await read_sender_history(slot),
      "",
      false,
      [],
    );
  } catch {
    return "unreadable";
  }
}
