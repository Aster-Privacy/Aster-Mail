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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";

import { is_local_reply } from "@/components/email/thread_message_keys";

export interface OpenReplyTarget {
  anchor: DecryptedThreadMessage;
  source: DecryptedThreadMessage;
  reply_target: DecryptedThreadMessage;
  is_removed: boolean;
}

export function resolve_open_reply_target(
  opened: DecryptedThreadMessage,
  messages: DecryptedThreadMessage[],
  message_keys: Map<string, string>,
  has_been_shown: boolean,
): OpenReplyTarget | null {
  const exact = messages.find((message) => message.id === opened.id);
  const replacement =
    exact ??
    messages.find((message) => message_keys.get(message.id) === opened.id);
  const anchor =
    replacement ?? (has_been_shown ? messages[messages.length - 1] : undefined);

  if (!anchor) return null;

  const delivered = is_local_reply(anchor)
    ? messages
        .slice(0, messages.indexOf(anchor))
        .reverse()
        .find((message) => !is_local_reply(message))
    : anchor;

  return {
    anchor,
    source: exact ?? opened,
    reply_target: delivered ?? anchor,
    is_removed: !replacement,
  };
}
