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
import { useCallback, useEffect, useRef } from "react";

import { show_action_toast } from "@/components/toast/action_toast";
import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";

const MUTE_TOAST_MS = 5000;

export function use_category_mute() {
  const { preferences, update_preference } = use_preferences();
  const { t } = use_i18n();
  const muted_ref = useRef<string[]>([]);

  useEffect(() => {
    muted_ref.current = preferences.muted_notification_categories ?? [];
  }, [preferences.muted_notification_categories]);

  return useCallback(
    (id: string, name: string) => {
      const set_muted = (is_muted: boolean) => {
        const others = muted_ref.current.filter((value) => value !== id);

        muted_ref.current = is_muted ? [...others, id] : others;
        update_preference(
          "muted_notification_categories",
          muted_ref.current,
          true,
        );
      };
      const should_mute = !muted_ref.current.includes(id);

      set_muted(should_mute);
      show_action_toast({
        message: t(
          should_mute
            ? "settings.category_muted_toast"
            : "settings.category_unmuted_toast",
          { name },
        ),
        action_type: "read",
        email_ids: [],
        duration_ms: MUTE_TOAST_MS,
        on_undo: async () => {
          set_muted(!should_mute);
        },
      });
    },
    [t, update_preference],
  );
}
