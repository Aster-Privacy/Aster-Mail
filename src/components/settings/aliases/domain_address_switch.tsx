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
import { useState } from "react";
import { Switch } from "@aster/ui";

import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import {
  update_domain_address,
  type DecryptedDomainAddress,
} from "@/services/api/domains";

export function DomainAddressSwitch({
  address,
  domain_name,
  on_toggled,
}: {
  address: DecryptedDomainAddress;
  domain_name: string;
  on_toggled: (enabled: boolean) => void;
}) {
  const { t } = use_i18n();
  const [saving, set_saving] = useState(false);

  const toggle = async (enabled: boolean) => {
    set_saving(true);
    try {
      const response = await update_domain_address(
        address.domain_id,
        address.id,
        { is_enabled: enabled },
      );

      if (response.error) throw new Error(response.error);
      on_toggled(enabled);
    } catch {
      show_toast(t("settings.alias_toggle_failed"), "error");
    } finally {
      set_saving(false);
    }
  };

  return (
    <>
      <Switch
        aria-label={`${address.local_part}@${domain_name}`}
        checked={address.is_enabled}
        disabled={saving}
        onCheckedChange={(enabled) => void toggle(enabled)}
      />
      <span
        className={`text-[12px] font-medium ${address.is_enabled ? "text-[var(--color-success,#22c55e)]" : "text-[var(--mobile-text-muted)]"}`}
      >
        {address.is_enabled ? t("common.enabled") : t("common.disabled")}
      </span>
    </>
  );
}
