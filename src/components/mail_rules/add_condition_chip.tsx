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
import type { ConditionField } from "@/services/api/mail_rules";

import * as React from "react";
import { PlusIcon } from "@heroicons/react/24/outline";

import {
  ADD_ROW_SLOT_CLASS,
  ADD_ROW_TRIGGER_CLASS,
  CHIP_ADD_TRIGGER_CLASS,
  use_chip_layout,
} from "@/components/mail_rules/chip_pill";
import { use_i18n } from "@/lib/i18n/context";
import { FieldDropdown } from "@/components/mail_rules/dropdowns/field_dropdown";

interface AddConditionChipProps {
  on_pick: (field: ConditionField) => void;
  force_open?: boolean;
  on_force_open_handled?: () => void;
  allowed_fields?: ConditionField[];
}

export function AddConditionChip({
  on_pick,
  force_open,
  on_force_open_handled,
  allowed_fields,
}: AddConditionChipProps) {
  const { t } = use_i18n();
  const [open, set_open] = React.useState(false);
  const is_row = use_chip_layout() === "row";
  const trigger_ref = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (force_open) {
      set_open(true);
      on_force_open_handled?.();
    }
  }, [force_open, on_force_open_handled]);

  const dropdown = (
    <FieldDropdown
      allowed_fields={allowed_fields}
      on_open_change={set_open}
      on_pick={(f) => {
        set_open(false);
        on_pick(f);
      }}
      open={open}
      trigger={
        <button
          ref={trigger_ref}
          data-add-trigger=""
          className={is_row ? ADD_ROW_TRIGGER_CLASS : CHIP_ADD_TRIGGER_CLASS}
          type="button"
          onClick={() => set_open(true)}
        >
          <PlusIcon className={is_row ? "w-4 h-4" : "w-3.5 h-3.5"} />
          <span>{t("mail_rules.add_condition")}</span>
        </button>
      }
    />
  );

  if (!is_row) return dropdown;

  return (
    <div className={ADD_ROW_SLOT_CLASS} data-add-row="">
      {dropdown}
    </div>
  );
}
