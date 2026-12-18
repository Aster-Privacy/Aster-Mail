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

import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
} from "@heroicons/react/20/solid";
import { Island } from "@aster/ui";

export type result_state_kind = "available" | "taken" | "unchecked";

const STATE_COLOR: Record<result_state_kind, string> = {
  available: "var(--accent-color, var(--color-primary))",
  taken: "var(--text-muted)",
  unchecked: "var(--color-warning)",
};

export const HERO_PRICE =
  "text-[26px] font-semibold leading-8 tracking-tight tabular-nums text-txt-primary";

export function PriceWithUnit({
  text,
  price,
  className = "",
}: {
  text: string;
  price: string;
  className?: string;
}) {
  const at = text.indexOf(price);

  if (at < 0) return <span className={className}>{text}</span>;

  return (
    <span className={className}>
      {text.slice(0, at)}
      {price}
      <span className="ms-0.5 text-[0.55em] font-medium tracking-normal text-txt-muted">
        {text.slice(at + price.length)}
      </span>
    </span>
  );
}
export function DomainSearchNotice({
  title,
  hint,
  action,
  role,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
  role: "alert" | "status";
}) {
  return (
    <Island data-testid="domain-search-notice" padding="lg" role={role}>
      <div className="flex flex-col items-center px-2 py-5 text-center @lg:py-8">
        <p className="max-w-[48ch] text-[15px] font-medium text-txt-primary">
          {title}
        </p>
        {hint && (
          <p className="mt-2 max-w-[48ch] text-[13px] text-txt-muted">{hint}</p>
        )}
        {action && <div className="mt-5">{action}</div>}
      </div>
    </Island>
  );
}

export function DomainName({
  domain,
  className = "",
}: {
  domain: string;
  className?: string;
}) {
  const dot = domain.indexOf(".");

  if (dot <= 0) return <span className={className}>{domain}</span>;

  return (
    <span
      className={`inline-flex min-w-0 max-w-full ${className}`}
      dir="ltr"
      title={domain}
    >
      <span className="min-w-0 truncate font-normal">
        {domain.slice(0, dot)}
      </span>
      <span className="flex-shrink-0 font-semibold">{domain.slice(dot)}</span>
    </span>
  );
}

function StateMark({ state }: { state: result_state_kind }) {
  const Icon =
    state === "available"
      ? CheckCircleIcon
      : state === "taken"
        ? XCircleIcon
        : ExclamationTriangleIcon;

  return (
    <Icon
      aria-hidden="true"
      className="h-4 w-4 flex-shrink-0"
      data-testid={`domain-state-icon-${state}`}
      style={{ color: STATE_COLOR[state] }}
    />
  );
}

export function AvailabilityLine({
  state,
  label,
  className = "",
}: {
  state: result_state_kind;
  label: string;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-1.5 text-[13.5px] font-medium leading-5 ${state === "available" ? "" : "text-txt-secondary"} ${className}`}
      data-testid="domain-spotlight-state"
      style={state === "available" ? { color: STATE_COLOR.available } : undefined}
    >
      <StateMark state={state} />
      <span className="self-baseline">{label}</span>
    </p>
  );
}
