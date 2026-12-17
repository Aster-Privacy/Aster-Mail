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
import { useCallback, useRef } from "react";

import { opened_send_owner } from "@/services/compose_owner";

export function use_send_owner_snapshot(
  visible_account_id: string | null | undefined,
  is_open: boolean = true,
): () => string | null {
  const owner_ref = useRef<string | null>(null);

  if (!is_open) {
    owner_ref.current = null;
  } else if (!owner_ref.current) {
    owner_ref.current = opened_send_owner(visible_account_id);
  }

  return useCallback(() => owner_ref.current, []);
}
