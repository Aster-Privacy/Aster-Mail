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
import type { PushQuietHours } from "@/lib/push_notify_policy";

const PUSH_STRINGS_CACHE = "aster_push_strings";
const PUSH_STRINGS_URL = "/__aster_push_strings";
const PUSH_MUTES_URL = "/__aster_push_mutes";

export async function publish_push_strings(
  new_message: string,
  new_reaction?: string,
  guard?: {
    guard_sign_in: string;
    guard_activity: string;
    guard_ended: string;
  },
): Promise<void> {
  if (typeof caches === "undefined" || !new_message) return;

  try {
    const cache = await caches.open(PUSH_STRINGS_CACHE);

    await cache.put(
      PUSH_STRINGS_URL,
      new Response(JSON.stringify({ new_message, new_reaction, ...guard }), {
        headers: { "content-type": "application/json" },
      }),
    );
  } catch {
    return;
  }
}

export async function publish_push_mute_state(
  has_muted_categories: boolean,
  quiet_hours?: PushQuietHours,
): Promise<void> {
  if (typeof caches === "undefined") return;

  try {
    const cache = await caches.open(PUSH_STRINGS_CACHE);

    await cache.put(
      PUSH_MUTES_URL,
      new Response(JSON.stringify({ has_muted_categories, quiet_hours }), {
        headers: { "content-type": "application/json" },
      }),
    );
  } catch {
    return;
  }
}
