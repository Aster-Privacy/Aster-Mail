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
import type { IndexingProgress } from "@/hooks/use_search/types";

import { useSyncExternalStore } from "react";

import { use_auth } from "@/contexts/auth_context";
import { cached_index } from "@/hooks/use_search/index_cache";
import {
  subscribe_index_refresh,
  use_indexing_progress,
} from "@/hooks/use_search/progress";

function read_ready(user_email: string | undefined): boolean {
  const index = cached_index;

  return (
    !!user_email && !!index && index.user_email === user_email && index.complete
  );
}

export function use_sort_index_ready(): {
  ready: boolean;
  progress: IndexingProgress;
} {
  const { user } = use_auth();
  const progress = use_indexing_progress();
  const ready = useSyncExternalStore(
    subscribe_index_refresh,
    () => read_ready(user?.email),
    () => read_ready(user?.email),
  );

  return { ready, progress };
}
