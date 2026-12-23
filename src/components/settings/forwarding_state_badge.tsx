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
import type { ComponentProps } from "react";
import type { TranslationKey } from "@/lib/i18n/types";
import type { ForwardingRuleResponse } from "@/services/api/auto_forward";

import { Badge } from "@aster/ui";

import {
  forwarding_rule_state,
  type ForwardingRuleState,
} from "@/components/settings/forwarding_destination_confirm";
import { use_i18n } from "@/lib/i18n/context";

const STATE_LOOKS: Record<
  Exclude<ForwardingRuleState, "pending">,
  { label_key: TranslationKey; color: ComponentProps<typeof Badge>["color"] }
> = {
  active: { label_key: "common.active", color: "green" },
  paused: { label_key: "common.paused", color: "gray" },
  unreadable: {
    label_key: "settings.forwarding_unreadable_badge",
    color: "red",
  },
};

export function ForwardingStateBadge({
  rule,
}: {
  rule: ForwardingRuleResponse;
}) {
  const { t } = use_i18n();
  const state = forwarding_rule_state(rule);

  if (state === "pending") return null;

  const { label_key, color } = STATE_LOOKS[state];

  return (
    <Badge className="flex-shrink-0" color={color}>
      {t(label_key)}
    </Badge>
  );
}
