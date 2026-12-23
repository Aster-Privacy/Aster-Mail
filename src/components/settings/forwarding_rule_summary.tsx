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
import { Fragment } from "react";

import type { ForwardingRuleResponse } from "@/services/api/auto_forward";
import type { Condition } from "@/services/api/mail_rules";

import {
  summarize_conditions,
  type RuleSummaryContext,
} from "@/components/mail_rules/rule_summary";
import { use_external_sources } from "@/hooks/use_external_sources";
import { use_i18n } from "@/lib/i18n/context";
import {
  stored_scope,
  type ForwardingScope,
} from "@/lib/mail_rules/forwarding_filter";

function uses_source(condition: Condition): boolean {
  if (condition.type === "and" || condition.type === "or") {
    return condition.conditions.some(uses_source);
  }
  if (condition.type === "not") return uses_source(condition.condition);

  return condition.type === "source";
}

interface ScopeTextProps {
  scope: Extract<ForwardingScope, { kind: "filter" }>;
  source_label?: RuleSummaryContext["source_label"];
}

function ScopeText({ scope, source_label }: ScopeTextProps) {
  const { t } = use_i18n();

  return (
    <>
      {summarize_conditions(scope.conditions, scope.match_mode, {
        t,
        folders: [],
        tags: [],
        source_label,
      })}
    </>
  );
}

function SourceScopeText({ scope }: ScopeTextProps) {
  const { label_for } = use_external_sources();

  return <ScopeText scope={scope} source_label={label_for} />;
}

interface ForwardingRuleSummaryProps {
  rule: ForwardingRuleResponse;
  className: string;
}

export function ForwardingRuleSummary({
  rule,
  className,
}: ForwardingRuleSummaryProps) {
  const { t } = use_i18n();
  const scope = stored_scope(rule);

  if (scope.kind === "unreadable") {
    return (
      <p className={className}>
        {t("settings.forwarding_conditions_unreadable")}
      </p>
    );
  }

  let text = <>{t("settings.all_emails_filter")}</>;

  if (scope.kind === "newer") {
    text = <>{t("settings.forwarding_conditions_newer")}</>;
  } else if (scope.kind === "filter") {
    text = scope.conditions.some(uses_source) ? (
      <SourceScopeText scope={scope} />
    ) : (
      <ScopeText scope={scope} />
    );
  }

  return (
    <p className={`${className} break-words`}>
      <bdi
        className={
          scope.kind === "newer"
            ? undefined
            : "line-clamp-2 [display:-webkit-inline-box]! max-w-full align-bottom"
        }
      >
        {text}
      </bdi>{" "}
      <span className="inline-block rtl:-scale-x-100">{"\u2192"}</span>{" "}
      {rule.forward_to.map((address, index) => (
        <Fragment key={address}>
          {index > 0 && ", "}
          <bdi dir="ltr">{address}</bdi>
        </Fragment>
      ))}
    </p>
  );
}
