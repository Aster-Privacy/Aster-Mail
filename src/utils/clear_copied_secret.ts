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
import { has_tauri_runtime } from "@/lib/tauri_runtime";

const CLEAR_COPIED_SECRET_MS = 60_000;

async function can_read_quietly(): Promise<boolean> {
  if (has_tauri_runtime()) return true;

  try {
    const permission = await navigator.permissions?.query({
      name: "clipboard-read" as PermissionName,
    });

    return permission?.state === "granted";
  } catch {
    return false;
  }
}

export function clear_copied_secret(value: string): void {
  setTimeout(() => {
    void (async () => {
      try {
        if (!(await can_read_quietly())) return;

        const current = await navigator.clipboard.readText();

        if (current === value) await navigator.clipboard.writeText("");
      } catch (clipboard_error) {
        if (import.meta.env.DEV) console.error(clipboard_error);
      }
    })();
  }, CLEAR_COPIED_SECRET_MS);
}
