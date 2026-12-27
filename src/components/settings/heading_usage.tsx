// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
import { useLayoutEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { UpgradeBtn } from "@aster/ui";

import { HeadingRingButton } from "@/components/settings/heading_ring_button";
import { use_i18n } from "@/lib/i18n/context";

export const HEADING_USAGE_SLOT_ID = "settings-heading-usage";

interface HeadingUsageProps {
  used: number;
  limit: number;
  icon: ReactNode;
  tip: string;
  on_upgrade: () => void;
  show_upgrade_action?: boolean;
  slot_id?: string;
  active?: boolean;
  pending?: boolean;
}

export function HeadingUsageSlot() {
  return (
    <span
      className="flex shrink-0 items-center self-center"
      id={HEADING_USAGE_SLOT_ID}
    />
  );
}

export function HeadingUsage({
  used,
  limit,
  icon,
  tip,
  on_upgrade,
  show_upgrade_action = false,
  slot_id = HEADING_USAGE_SLOT_ID,
  active = true,
  pending = false,
}: HeadingUsageProps) {
  const { t } = use_i18n();
  const [slot, set_slot] = useState<HTMLElement | null>(null);

  useLayoutEffect(() => {
    set_slot(document.getElementById(slot_id));
  }, [slot_id]);

  if (!active || limit < 0) return null;

  const at_limit = limit > 0 && used >= limit;
  const approaching = limit > 0 && used / limit >= 0.8;
  const color = at_limit
    ? "var(--destructive)"
    : approaching
      ? "#f59e0b"
      : "var(--accent-color)";
  const label = pending ? t("common.loading") : t("settings.used_count", { current: used, max: limit });
  const meter = (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <HeadingRingButton
        color={color}
        icon={icon}
        label={label}
        percent={limit > 0 ? Math.min(100, (used / limit) * 100) : 0}
        tip={pending ? label : tip}
        pending={pending}
        action={
          show_upgrade_action ? (
            <UpgradeBtn size="sm" onClick={on_upgrade}>
              {t("settings.alias_feature_locked_upgrade_cta")}
            </UpgradeBtn>
          ) : undefined
        }
        on_click={on_upgrade}
      >
        {pending ? "?" : used} / {pending && !limit ? "?" : limit}
      </HeadingRingButton>
    </div>
  );

  return slot ? createPortal(meter, slot) : meter;
}
