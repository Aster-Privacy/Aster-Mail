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
import { use_i18n } from "@/lib/i18n/context";

export type SidebarCountKind = "unread" | "total" | "contacts";

export function sidebar_count_class(
  kind: SidebarCountKind,
  is_active: boolean,
): string {
  if (kind !== "unread") return "font-medium tabular-nums text-txt-muted";

  return is_active
    ? "font-semibold tabular-nums text-txt-primary"
    : "font-semibold tabular-nums text-txt-secondary";
}

export function use_sidebar_count_label() {
  const { t } = use_i18n();

  return (kind: SidebarCountKind, count: number): string => {
    if (kind === "unread") return t("mail.tab_unread_count", { count });
    if (kind === "contacts") return t("common.contact_count", { count });

    return t("common.n_messages_count", { count });
  };
}
