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
import type { ReactNode } from "react";

import { useContext, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AtSymbolIcon } from "@heroicons/react/24/outline";
import { UpgradeBtn } from "@aster/ui";

import {
  AliasUsageTabContext,
  AliasUsagePublishContext,
} from "@/components/settings/aliases/alias_usage_context";
import { HeadingRingButton } from "@/components/settings/heading_ring_button";
import { use_i18n } from "@/lib/i18n/context";
import { compute_alias_usage, type AliasUsageLevel } from "@/lib/alias_usage";
import { show_alias_cap_upsell } from "@/stores/alias_cap_upsell_store";

export const ALIAS_USAGE_HEADING_ID = "settings-alias-usage";

export interface AliasUsageMeterProps {
  used: number;
  limit: number;
  on_upgrade?: () => void;
  show_upgrade_action?: boolean;
  in_heading?: boolean;
  className?: string;
  icon?: ReactNode;
  label?: string;
  tip?: string;
  pending?: boolean;
}

const RING_COLOR: Record<AliasUsageLevel, string> = {
  normal: "var(--accent-color)",
  approaching: "#f59e0b",
  at_limit: "var(--destructive)",
};

export function AliasUsageMeter(props: AliasUsageMeterProps) {
  const tab = useContext(AliasUsageTabContext);
  const publish = useContext(AliasUsagePublishContext);

  if (props.in_heading && tab && publish) {
    return <PublishedUsage {...props} publish={publish} tab={tab} />;
  }

  return <UsageMeter {...props} />;
}

function PublishedUsage({
  tab,
  publish,
  ...usage
}: AliasUsageMeterProps & {
  tab: string;
  publish: (tab: string, usage: AliasUsageMeterProps | null) => void;
}) {
  const latest = useRef(usage);

  latest.current = usage;

  useLayoutEffect(() => {
    publish(tab, latest.current);
  }, [
    publish,
    tab,
    usage.used,
    usage.limit,
    usage.label,
    usage.tip,
    usage.pending,
    usage.show_upgrade_action,
  ]);

  useLayoutEffect(() => () => publish(tab, null), [publish, tab]);

  return null;
}

function UsageMeter({
  used,
  limit,
  on_upgrade,
  show_upgrade_action = true,
  in_heading = false,
  className,
  icon,
  label,
  tip,
  pending = false,
}: AliasUsageMeterProps) {
  const { t } = use_i18n();
  const usage = compute_alias_usage(used, limit);
  const [heading, set_heading] = useState<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (in_heading) {
      set_heading(document.getElementById(ALIAS_USAGE_HEADING_ID));
    }
  }, [in_heading]);

  const handle_upgrade =
    on_upgrade ??
    (() => show_alias_cap_upsell({ used: usage.used, limit: usage.limit }));

  const used_of =
    label ??
    t("settings.alias_usage_used_of", {
      used: usage.used,
      max: usage.limit,
    });
  const meter = usage.is_unlimited ? (
    <div
      className={[
        "inline-flex h-9 items-center gap-1.5 text-sm font-medium text-txt-secondary",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-testid="alias-usage-meter"
    >
      <span aria-hidden="true" className="text-lg leading-none">
        ∞
      </span>
      {t("settings.unlimited")}
    </div>
  ) : (
    <div
      className={["flex flex-wrap items-center gap-x-3 gap-y-2", className]
        .filter(Boolean)
        .join(" ")}
      data-testid="alias-usage-meter"
    >
      <HeadingRingButton
        color={RING_COLOR[usage.level]}
        icon={
          icon ?? (
            <AtSymbolIcon
              className="size-3.5 text-txt-primary"
              strokeWidth={2.2}
            />
          )
        }
        label={used_of}
        action={
          show_upgrade_action ? (
            <UpgradeBtn size="sm" onClick={handle_upgrade}>
              {t("settings.alias_feature_locked_upgrade_cta")}
            </UpgradeBtn>
          ) : undefined
        }
        percent={usage.percent}
        pending={pending}
        tip={
          tip ?? t("settings.alias_usage_remaining", { count: usage.remaining })
        }
        on_click={handle_upgrade}
      >
        {used_of}
      </HeadingRingButton>
    </div>
  );

  return heading ? createPortal(meter, heading) : meter;
}
