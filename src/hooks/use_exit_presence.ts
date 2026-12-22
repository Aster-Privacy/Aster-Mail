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

export const EXIT_PRESENCE_MS = 180;

export function use_exit_presence(show: boolean, exit_ms = EXIT_PRESENCE_MS) {
  const [mounted, set_mounted] = useState(show);

  useEffect(() => {
    if (show) {
      set_mounted(true);
      return;
    }
    const timer = window.setTimeout(() => set_mounted(false), exit_ms);
    return () => window.clearTimeout(timer);
  }, [show, exit_ms]);

  return show || mounted;
}
