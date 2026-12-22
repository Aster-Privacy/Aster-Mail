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
import { useSyncExternalStore } from "react";

import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { use_i18n } from "@/lib/i18n/context";
import { use_loading_toast } from "@/lib/loading_toast_store";
import {
  is_refreshing_mail,
  subscribe_refreshing,
} from "@/services/inbox_refresh";

export const REFRESH_NOTICE_MIN_VISIBLE_MS = 600;

export function RefreshLoadingNotice() {
  const refreshing = useSyncExternalStore(
    subscribe_refreshing,
    is_refreshing_mail,
    () => false,
  );
  const { t } = use_i18n();
  const due = use_delayed_flag(refreshing, 0, REFRESH_NOTICE_MIN_VISIBLE_MS);

  use_loading_toast(
    due
      ? {
          due,
          priority: true,
          content: { kind: "page", label: t("common.loading"), spinner: true },
        }
      : null,
  );

  return null;
}
