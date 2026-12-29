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

import { useEffect, useState } from "react";

import { is_address_change_resumable } from "@/lib/pending_address_change";

export function use_address_change_resumable(
  current_address: string | undefined,
  is_dialog_open: boolean,
): boolean {
  const [is_resumable, set_is_resumable] = useState(false);

  useEffect(() => {
    let active = true;

    void is_address_change_resumable(current_address, is_dialog_open).then(
      (resumable) => {
        if (active) set_is_resumable(resumable);
      },
    );

    return () => {
      active = false;
    };
  }, [current_address, is_dialog_open]);

  return is_resumable && !is_dialog_open;
}
