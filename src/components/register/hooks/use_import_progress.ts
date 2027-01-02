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
import type { ImportProgress } from "@/components/register/import_progress";

import { useEffect, useState } from "react";

import {
  get_sync_progress_state,
  is_syncing,
  subscribe_sync_manager,
} from "@/services/sync_manager";

export interface ImportAccount {
  id: string;
  provider_name: string;
  is_new_only?: boolean;
  is_finished?: boolean;
}

export function use_import_progress(
  account: ImportAccount | null,
): ImportProgress | null {
  const [progress, set_progress] = useState<ImportProgress | null>(null);

  useEffect(() => {
    if (!account) {
      set_progress(null);

      return;
    }
    let was_syncing = false;
    const read = () => {
      const state = get_sync_progress_state(account.id);
      const is_active = is_syncing(account.id);

      set_progress((previous) => {
        const base = previous ?? {
          status: account.is_finished
            ? ("done" as const)
            : ("starting" as const),
          provider_name: account.provider_name,
          is_new_only: account.is_new_only,
          done: 0,
          total: 0,
          size_bytes: 0,
        };

        if (base.status === "done" || base.status === "failed") {
          if (!is_active) return base;
        }
        if (!state) {
          return was_syncing && !is_active
            ? { ...base, status: "failed" }
            : base;
        }
        if (state.status === "error") return { ...base, status: "failed" };

        return {
          ...base,
          status: state.status === "complete" ? "done" : "running",
          done: state.processed,
          total: state.total,
        };
      });
      was_syncing = is_active;
    };

    set_progress(null);
    read();

    return subscribe_sync_manager(read);
  }, [account]);

  return progress;
}
