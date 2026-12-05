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
import { useEffect, useRef } from "react";

import {
  peek_preloaded_email,
  preload_email_detail,
} from "@/components/email/hooks/preload_cache";
import { wait_for_background_window } from "@/services/api/client/request_governor";
import { ignore_error } from "@/lib/ignore_error";

export const EAGER_PRELOAD_COUNT = 10;
export const EAGER_PRELOAD_DELAY_MS = 250;

export interface EagerPreloadOptions {
  email_ids: string[];
  enabled: boolean;
  user_email?: string;
  conversation_grouping: boolean;
}

export function eager_preload_candidates(
  emails: { id: string; item_type?: string }[],
): string[] {
  return emails
    .filter(
      (email) =>
        email.item_type !== "draft" && email.item_type !== "scheduled",
    )
    .slice(0, EAGER_PRELOAD_COUNT)
    .map((email) => email.id);
}

export function use_eager_preload(options: EagerPreloadOptions): void {
  const { enabled, user_email, conversation_grouping } = options;
  const ids_ref = useRef<string[]>([]);

  ids_ref.current = options.email_ids.slice(0, EAGER_PRELOAD_COUNT);

  const ids_key = ids_ref.current.join(",");

  useEffect(() => {
    if (!enabled || !ids_key) return;

    let cancelled = false;

    const run = async () => {
      for (const email_id of ids_ref.current) {
        await wait_for_background_window();
        if (cancelled || document.visibilityState === "hidden") return;

        const cached = peek_preloaded_email(email_id, user_email);

        await preload_email_detail(
          email_id,
          user_email,
          cached?.is_stale === true,
          conversation_grouping,
          { ready_at: Date.now(), is_wanted: () => true, skip_previews: true },
        );
      }
    };

    const start = () => {
      run().catch((caught) =>
        ignore_error("components/email/hooks/use_eager_preload:run", caught),
      );
    };

    const timer = window.setTimeout(start, EAGER_PRELOAD_DELAY_MS);
    const on_visible = () => {
      if (document.visibilityState === "visible") start();
    };

    document.addEventListener("visibilitychange", on_visible);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", on_visible);
    };
  }, [ids_key, enabled, user_email, conversation_grouping]);
}
