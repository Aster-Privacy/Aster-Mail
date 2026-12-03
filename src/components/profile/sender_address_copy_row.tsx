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
import { Square2StackIcon } from "@heroicons/react/24/outline";

import { DropdownMenuItem } from "@/components/ui/dropdown_menu";
import { use_i18n } from "@/lib/i18n/context";

interface SenderAddressCopyRowProps {
  email: string;
  on_copy: () => Promise<boolean>;
}

export function SenderAddressCopyRow({ on_copy }: SenderAddressCopyRowProps) {
  const { t } = use_i18n();

  return (
    <DropdownMenuItem
      className="gap-2 cursor-pointer"
      data-testid="sender_address_copy_row"
      onSelect={() => {
        void on_copy();
      }}
    >
      <Square2StackIcon
        aria-hidden="true"
        className="w-4 h-4 flex-shrink-0"
        data-testid="sender_address_copy_icon"
      />
      <span className="flex-1" data-testid="sender_address_copy_label">
        {t("common.copy_address")}
      </span>
    </DropdownMenuItem>
  );
}
