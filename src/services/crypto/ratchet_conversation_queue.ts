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
import { with_cross_tab_lock } from "./ratchet_cross_tab_lock";

import { ignore_error } from "@/lib/ignore_error";

const conversation_queues = new Map<string, Promise<unknown>>();

export async function run_serialized_for_conversation<T>(
  conversation_id: string,
  task: () => Promise<T>,
): Promise<T> {
  const previous =
    conversation_queues.get(conversation_id) ?? Promise.resolve();
  const locked = (): Promise<T> => with_cross_tab_lock(conversation_id, task);
  const current = previous.then(locked, locked);
  const settled: Promise<void> = current
    .catch((caught) =>
      ignore_error(
        "services/crypto/ratchet_conversation:run_serialized_for_conversation",
        caught,
      ),
    )
    .then(() => {
      if (conversation_queues.get(conversation_id) === settled) {
        conversation_queues.delete(conversation_id);
      }
    });

  conversation_queues.set(conversation_id, settled);

  return current;
}
