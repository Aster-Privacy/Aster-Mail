//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";
import type { ThreadDecryptProgress } from "@/services/thread_service";

import { merge_loaded_thread } from "./thread_message_merge";

export interface ThreadPartialRelay {
  report: (progress: ThreadDecryptProgress) => void;
  attach: (listener: (progress: ThreadDecryptProgress) => void) => void;
  detach: () => void;
}

export function create_thread_partial_relay(): ThreadPartialRelay {
  let latest: ThreadDecryptProgress | null = null;
  let listener: ((progress: ThreadDecryptProgress) => void) | null = null;

  return {
    report: (progress) => {
      latest = progress;
      listener?.(progress);
    },
    attach: (next) => {
      listener = next;
      if (latest) next(latest);
    },
    detach: () => {
      listener = null;
    },
  };
}

export function pending_besides_opened(
  progress: ThreadDecryptProgress,
  opened_id: string,
): number {
  const opened_still_pending = !progress.messages.some(
    (msg) => msg.id === opened_id,
  );

  return Math.max(0, progress.pending - (opened_still_pending ? 1 : 0));
}

export function show_partial_thread(
  previous: DecryptedThreadMessage[],
  progress: ThreadDecryptProgress,
  opened: DecryptedThreadMessage,
): DecryptedThreadMessage[] {
  return merge_loaded_thread(previous, progress.messages, opened);
}
