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
import { LockClosedIcon } from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";
import { SHORT_DOMAIN, is_new_domain_live } from "@/lib/mail_domains";
import { PlanLockedPanel } from "@/components/common/plan_locked";
import { show_plan_limit_upgrade } from "@/stores/upgrade_store";
import { show_alias_cap_upsell } from "@/stores/alias_cap_upsell_store";
import {
  is_premium_alias_domain,
  min_plan_for_feature,
} from "@/components/settings/billing/billing_constants";

export function prompt_upgrade(
  msg: string,
  resource?: string,
  feature?: string,
) {
  show_plan_limit_upgrade({
    message: msg,
    resource: resource ?? null,
    feature: feature ?? null,
  });
}

interface AliasCreateErrorResponse {
  error?: string | null;
  server_code?: string | null;
  details?: Record<string, unknown> | null;
}

function is_short_domain_refusal(
  response: AliasCreateErrorResponse,
  domain: string,
): boolean {
  return (
    is_new_domain_live() &&
    domain.toLowerCase() === SHORT_DOMAIN &&
    typeof response.details?.resource !== "string"
  );
}

export function is_alias_domain_plan_error(
  response: AliasCreateErrorResponse,
  domain: string | null | undefined,
  premium_domains_allowed: boolean,
): boolean {
  return (
    response.server_code === "PLAN_LIMIT_EXCEEDED" &&
    !premium_domains_allowed &&
    !!domain &&
    (is_premium_alias_domain(domain) ||
      is_short_domain_refusal(response, domain))
  );
}

export function is_alias_limit_error(
  response: AliasCreateErrorResponse,
  domain?: string | null,
  premium_domains_allowed = false,
): boolean {
  if (is_alias_domain_plan_error(response, domain, premium_domains_allowed)) {
    return false;
  }

  return (
    response.server_code === "PLAN_LIMIT_EXCEEDED" ||
    /alias limit/i.test(response.error ?? "")
  );
}

export function prompt_alias_limit_upgrade(opts?: {
  used?: number | null;
  limit?: number | null;
}) {
  show_alias_cap_upsell({
    used: opts?.used ?? null,
    limit: opts?.limit ?? null,
  });
}

export function RequiredPlanPill({
  feature,
  className = "",
}: {
  feature?: string;
  className?: string;
}) {
  const { t } = use_i18n();
  const tier = min_plan_for_feature(feature ?? null);

  if (!tier) return null;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-2 py-0.5 text-[12px] font-medium text-txt-secondary ${className}`}
      style={{
        borderColor: "color-mix(in srgb, var(--text-primary) 14%, transparent)",
      }}
    >
      <LockClosedIcon aria-hidden="true" className="h-3.5 w-3.5" />
      {t("settings.requires_plan", { plan: tier.name })}
    </span>
  );
}

export function FeatureLockOverlay({
  message,
  feature,
}: {
  message: string;
  feature?: string;
}) {
  return <PlanLockedPanel description={message} feature={feature} />;
}

export function LockedFeature({
  locked,
  message,
  feature,
  hide_preview = false,
  children,
}: {
  locked: boolean;
  message: string;
  feature?: string;
  hide_preview?: boolean;
  children: React.ReactNode;
}) {
  if (!locked) {
    return <>{children}</>;
  }

  if (hide_preview) {
    return <PlanLockedPanel description={message} feature={feature} />;
  }

  return (
    <div className="relative space-y-2">
      <PlanLockedPanel description={message} feature={feature} />
      <fieldset
        disabled
        aria-hidden="true"
        ref={(node) => {
          if (node) node.inert = true;
        }}
        className="pointer-events-none m-0 min-w-0 border-0 p-0 opacity-75"
      >
        {children}
      </fieldset>
    </div>
  );
}

export function LockedFeatureCard({
  message,
  detail,
  feature,
}: {
  message: string;
  detail?: string;
  feature?: string;
}) {
  return (
    <PlanLockedPanel
      description={detail ?? message}
      feature={feature}
      title={detail ? message : undefined}
    />
  );
}
