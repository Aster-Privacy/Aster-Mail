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
import { useEffect, useSyncExternalStore } from "react";

import { BlockedSection } from "@/components/settings/blocked_section";
import { ScreenerSection } from "@/components/settings/screener_section";
import { load_screener, screener_subscription } from "@/stores/screener_store";

export function ScreenerPage() {
  const screener = useSyncExternalStore(...screener_subscription);
  const is_available = screener.availability === "available";
  const is_missing =
    screener.availability === "unsupported" ||
    (!is_available && screener.load_error);

  useEffect(() => {
    void load_screener();
  }, []);

  if (is_missing) return <BlockedSection />;

  return is_available ? <ScreenerSection /> : null;
}
