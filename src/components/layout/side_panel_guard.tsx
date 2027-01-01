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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { useCallback } from "react";

import {
  use_any_rail_panel_open,
  use_rail_panels,
} from "@/components/layout/rail_panels_context";
import {
  SIDEBAR_COLLAPSED_WIDTH_PX,
  SIDEBAR_WIDTH_PX,
  use_side_panel_limit,
} from "@/components/layout/side_panel_limit";
import { write_rail_contacts_open } from "@/lib/rail_contacts_open";
import { write_rail_security_open } from "@/lib/rail_security_open";

interface SidePanelGuardProps {
  is_quick_settings_open: boolean;
  is_sidebar_collapsed: boolean;
  on_quick_settings_close: () => void;
}

export function SidePanelGuard({
  is_quick_settings_open,
  is_sidebar_collapsed,
  on_quick_settings_close,
}: SidePanelGuardProps) {
  const { set_calendar_open, set_contacts_open, set_security_open } =
    use_rail_panels();
  const is_rail_panel_open = use_any_rail_panel_open();

  const close_rail_panel = useCallback(() => {
    write_rail_contacts_open(false);
    write_rail_security_open(false);
    set_calendar_open(false);
    set_contacts_open(false);
    set_security_open(false);
  }, [set_calendar_open, set_contacts_open, set_security_open]);

  use_side_panel_limit(
    [
      {
        kind: "quick_settings",
        is_open: is_quick_settings_open,
        close: on_quick_settings_close,
      },
      { kind: "rail", is_open: is_rail_panel_open, close: close_rail_panel },
    ],
    is_sidebar_collapsed ? SIDEBAR_COLLAPSED_WIDTH_PX : SIDEBAR_WIDTH_PX,
  );

  return null;
}
