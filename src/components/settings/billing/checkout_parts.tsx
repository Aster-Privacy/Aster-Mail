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

import { AsterPlanTitle } from "@/components/common/aster_plan_title";

export const choice_group =
  "flex flex-col overflow-hidden [&>*+*]:border-t-[3px] [&>*+*]:border-transparent [&>*+*]:bg-clip-padding rounded-[var(--aster-radius-control)]";

export const choice_row =
  "flex w-full gap-3 border-0 bg-[var(--aster-field-bg)] px-4 py-3.5 text-start transition-colors hover:bg-[var(--aster-field-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-color)] disabled:pointer-events-none disabled:opacity-50";

export function choice_mark(active: boolean) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 flex-shrink-0 overflow-visible"
      fill="none"
      viewBox="0 0 20 20"
    >
      <circle
        cx="10"
        cy="10"
        r="8"
        stroke={
          active
            ? "var(--accent-color)"
            : "color-mix(in srgb, var(--text-primary) 45%, transparent)"
        }
        strokeWidth="2"
      />
      {active && <circle cx="10" cy="10" fill="var(--accent-color)" r="4.25" />}
    </svg>
  );
}

const branded_plan = /^(?:aster )?(star|nova|supernova|duo|family)$/i;

export function plan_title(name: string) {
  const plan = branded_plan.exec(name.trim())?.[1];

  if (!plan) {
    return (
      <p className="text-[20px] font-semibold leading-7 text-txt-primary">
        {name}
      </p>
    );
  }

  return (
    <p className="notranslate w-fit" dir="ltr" translate="no">
      <AsterPlanTitle className="text-[26px] text-txt-primary" name={plan} />
    </p>
  );
}

export function checkout_summary({
  name,
  length,
  total_label,
  total,
}: {
  name: string;
  length: string;
  total_label: string;
  total: ReactNode;
}) {
  return (
    <div className="mb-6 rounded-[var(--aster-radius-control)] bg-[var(--aster-field-bg)] p-5">
      {plan_title(name)}
      <p className="mt-1 text-[13px] text-txt-secondary">{length}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <span className="text-[14px] font-medium text-txt-primary">
          {total_label}
        </span>
        <span className="flex items-baseline gap-2 text-[24px] font-semibold leading-none text-txt-primary">
          {total}
        </span>
      </div>
    </div>
  );
}
