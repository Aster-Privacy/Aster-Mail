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
import { clear_purchase_storage } from "@/components/settings/aliases/domain_purchase_flow/purchase_storage";
import { account_index_path, account_index_url } from "@/lib/account_index_url";
import { hard_redirect } from "@/lib/hard_redirect";
import { clear_tab_account } from "@/lib/tab_account";
import { has_tauri_runtime } from "@/lib/tauri_runtime";
import { sync_client } from "@/services/sync_client";
import { stop_session_timeout } from "@/services/session_timeout_service";

const INSTALLED_DISPLAY_MODES = [
  "(display-mode: standalone)",
  "(display-mode: window-controls-overlay)",
  "(display-mode: minimal-ui)",
];

function matches_display_mode(query: string): boolean {
  try {
    return window.matchMedia?.(query).matches === true;
  } catch {
    return false;
  }
}

export function runs_as_installed_app(): boolean {
  if (typeof window === "undefined") return false;
  if (has_tauri_runtime()) return true;

  const ios_standalone = (window.navigator as { standalone?: boolean })
    .standalone;

  if (ios_standalone === true) return true;

  return INSTALLED_DISPLAY_MODES.some(matches_display_mode);
}

export function open_account_by_index(
  index: number,
  return_path: string | null = null,
): void {
  const url = return_path
    ? account_index_path(index, return_path)
    : account_index_url(index);

  if (!return_path && !runs_as_installed_app()) {
    window.open(url, "_blank", "noopener");

    return;
  }

  sync_client.disconnect();
  stop_session_timeout();
  clear_tab_account();
  clear_purchase_storage();
  hard_redirect(url);
}
