//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { KeyboardEvent, ReactNode } from "react";

import { useRef } from "react";
import { CheckIcon } from "@heroicons/react/24/outline";

export interface PlanChooserOption {
  id: string;
  name: string;
  description: string;
  is_recommended: boolean;
  price_label: string;
  unit_label: string;
  note: ReactNode;
  strike_label: string | null;
}

interface PlanChooserProps {
  options: PlanChooserOption[];
  selected_id: string;
  on_select: (id: string) => void;
  aria_label: string;
  recommended_label: string;
  disabled?: boolean;
}

const selected_tint =
  "color-mix(in srgb, var(--accent-color) 10%, var(--aster-field-bg))";

export function PlanChooser({
  options,
  selected_id,
  on_select,
  aria_label,
  recommended_label,
  disabled = false,
}: PlanChooserProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const backward = event.key === "ArrowUp" || event.key === "ArrowLeft";

    if (!forward && !backward) return;
    event.preventDefault();
    const next =
      (index + (forward ? 1 : -1) + options.length) % options.length;

    on_select(options[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      aria-label={aria_label}
      className="flex flex-col gap-2"
      role="radiogroup"
    >
      {options.map((option, index) => {
        const active = option.id === selected_id;

        return (
          <button
            key={option.id}
            ref={(node) => {
              refs.current[index] = node;
            }}
            aria-checked={active}
            className="flex w-full items-center gap-3.5 rounded-[var(--aster-radius-control)] px-4 py-3.5 text-start transition-[background-color,box-shadow] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] disabled:pointer-events-none disabled:opacity-50"
            disabled={disabled}
            role="radio"
            style={{
              backgroundColor: active ? selected_tint : "var(--aster-field-bg)",
              boxShadow: active
                ? "inset 0 0 0 2px var(--accent-color)"
                : undefined,
            }}
            tabIndex={active ? 0 : -1}
            type="button"
            onClick={() => on_select(option.id)}
            onKeyDown={(event) => move(event, index)}
          >
            <span
              aria-hidden="true"
              className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full transition-colors"
              style={
                active
                  ? { backgroundColor: "var(--accent-color)" }
                  : { boxShadow: "inset 0 0 0 1.5px var(--border-primary)" }
              }
            >
              {active && (
                <CheckIcon
                  className="h-3 w-3"
                  strokeWidth={3}
                  style={{ color: "var(--accent-fg, #ffffff)" }}
                />
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-[16px] font-semibold leading-6 text-txt-primary">
                  {option.name}
                </span>
                {option.is_recommended && (
                  <span className="text-[12.5px] font-semibold text-[var(--accent-color)]">
                    {recommended_label}
                  </span>
                )}
              </span>
              <span className="mt-0.5 block text-[13px] leading-5 text-txt-muted">
                {option.description}
              </span>
            </span>
            <span className="flex flex-shrink-0 flex-col items-end text-end">
              <span className="flex items-baseline gap-1">
                {option.strike_label && (
                  <span className="text-[13px] tabular-nums text-txt-muted line-through">
                    {option.strike_label}
                  </span>
                )}
                <span className="text-[17px] font-semibold leading-6 tabular-nums text-txt-primary">
                  {option.price_label}
                </span>
                <span className="text-[12.5px] text-txt-muted">
                  {option.unit_label}
                </span>
              </span>
              <span className="text-[12.5px] leading-5 text-txt-secondary">
                {option.note}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

interface PlanCheckoutBarProps {
  terms: string;
  cta: ReactNode;
  guarantee: string;
  free_label: string;
  on_free: () => void;
  free_note: ReactNode;
  disabled?: boolean;
}

export function PlanCheckoutBar({
  terms,
  cta,
  guarantee,
  free_label,
  on_free,
  free_note,
  disabled = false,
}: PlanCheckoutBarProps) {
  return (
    <div className="sticky bottom-0 z-10 -mx-5 mt-6 flex flex-col items-center border-t border-[var(--border-secondary)] bg-surf-primary px-5 pb-4 pt-4 md:static md:mx-0 md:border-t-0 md:bg-transparent md:px-0 md:pb-0 md:pt-0">
      <p className="mb-3 max-w-[460px] text-center text-[12.5px] leading-5 text-txt-muted">
        {terms}
      </p>
      {cta}
      <p className="mt-2.5 text-center text-[12.5px] font-medium text-txt-secondary">
        {guarantee}
      </p>
      <button
        className="mt-1 inline-flex min-h-[40px] items-center px-3 text-[14px] font-medium text-txt-secondary transition-colors hover:text-txt-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] disabled:opacity-50"
        disabled={disabled}
        type="button"
        onClick={on_free}
      >
        {free_label}
      </button>
      <p className="max-w-[460px] text-center text-[12.5px] leading-5 text-txt-muted">
        {free_note}
      </p>
    </div>
  );
}
