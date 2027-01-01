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
import type { use_i18n } from "@/lib/i18n/context";

import { show_toast } from "@/components/toast/simple_toast";
import { open_external } from "@/utils/open_link";

const HELP_URL = "https://help.aster.me";
const SESSION_ENDED_TOAST_MS = 10_000;

export function show_session_ended_toast(
  t: ReturnType<typeof use_i18n>["t"],
): void {
  show_toast(
    t("common.session_expired_sign_in"),
    "info",
    SESSION_ENDED_TOAST_MS,
    {
      label: t("common.get_help"),
      on_click: () => open_external(HELP_URL),
    },
  );
}
