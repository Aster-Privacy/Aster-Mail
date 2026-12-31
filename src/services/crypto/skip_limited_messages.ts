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
import { is_skip_limit_error } from "./double_ratchet";

const MAX_SKIP_LIMITED_MESSAGES = 1024;
const skip_limit_hits = new Set<string>();
const skip_limited_messages = new Map<string, string>();

export function note_session_decrypt_failure(
  message_key: string,
  error: unknown,
): void {
  if (message_key && is_skip_limit_error(error)) {
    skip_limit_hits.add(message_key);
  }
}

export function remember_skip_limited_message(
  skip_key: string,
  conversation_id: string,
): void {
  skip_limited_messages.delete(skip_key);
  skip_limited_messages.set(skip_key, conversation_id);

  while (skip_limited_messages.size > MAX_SKIP_LIMITED_MESSAGES) {
    const oldest = skip_limited_messages.keys().next();

    if (oldest.done) return;

    skip_limited_messages.delete(oldest.value);
  }
}

export function forget_skip_limited_conversation(
  conversation_id: string,
): void {
  for (const [key, conversation] of skip_limited_messages) {
    if (conversation === conversation_id) {
      skip_limited_messages.delete(key);
    }
  }
}

export function reset_skip_limited_messages(): void {
  skip_limit_hits.clear();
  skip_limited_messages.clear();
}

export function is_skip_limited(skip_key: string): boolean {
  return skip_limited_messages.has(skip_key);
}

export function take_skip_limit_hit(message_key: string): boolean {
  return skip_limit_hits.delete(message_key);
}
