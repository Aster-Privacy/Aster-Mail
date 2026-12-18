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
import type { RefreshOutcome } from "@/services/inbox_refresh";
import type { TranslationKey } from "@/lib/i18n/types";

import { REFRESH_STATE_MS } from "@/constants/timings";
import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";

export function show_refresh_result(
  outcome: RefreshOutcome,
  t: (key: TranslationKey) => string,
): void {
  if (outcome === "refreshed") {
    show_action_toast({
      message: t("common.inbox_refreshed"),
      action_type: "refresh",
      email_ids: [],
      duration_ms: REFRESH_STATE_MS,
    });
  } else if (outcome === "failed") {
    show_toast(t("common.something_went_wrong_try_again"), "error");
  } else if (outcome === "pending") {
    show_toast(t("common.loading_stuck"), "info");
  }
}
