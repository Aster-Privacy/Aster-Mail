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
import { MinusIcon, PlusIcon } from "@heroicons/react/20/solid";

import { LiveRange } from "@/components/settings/live_range";
import {
  FONT_SIZE_DEFAULT,
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
} from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";

export function clamp_font_size(n: number): number {
  if (!Number.isFinite(n)) return FONT_SIZE_DEFAULT;

  return Math.max(FONT_SIZE_MIN, Math.min(FONT_SIZE_MAX, Math.round(n)));
}

const STEP_BUTTON =
  "inline-flex h-8 w-8 items-center justify-center rounded-full text-txt-secondary transition-colors hover:bg-[var(--bg-hover)] hover:text-txt-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-35";

export function FontSizeControl({
  value,
  on_change,
}: {
  value: number;
  on_change: (value: number, immediate: boolean) => void;
}) {
  const { t } = use_i18n();
  const [draft, set_draft] = useState<number | null>(null);
  const size = clamp_font_size(draft ?? value);

  const commit = () => {
    if (draft === null) return;
    set_draft(null);
    if (draft !== clamp_font_size(value)) on_change(draft, true);
  };
  const is_default = size === FONT_SIZE_DEFAULT;

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <div className="flex min-w-[220px] flex-1 items-center gap-3">
        <span
          aria-hidden="true"
          className="w-3 text-center text-[12px] font-semibold leading-none text-txt-muted"
        >
          A
        </span>
        <LiveRange
          className="flex-1"
          label={t("settings.font_size")}
          max={FONT_SIZE_MAX}
          min={FONT_SIZE_MIN}
          on_change={(next) => set_draft(clamp_font_size(next))}
          on_commit={commit}
          value={size}
          value_text={`${size} px`}
        />
        <span
          aria-hidden="true"
          className="w-4 text-center text-[19px] font-semibold leading-none text-txt-muted"
        >
          A
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="inline-flex items-center rounded-full bg-[var(--aster-field-bg,var(--bg-hover))] p-0.5">
          <button
            aria-label={t("settings.font_size_decrease")}
            className={STEP_BUTTON}
            disabled={size <= FONT_SIZE_MIN}
            type="button"
            onClick={() => on_change(size - 1, true)}
          >
            <MinusIcon aria-hidden="true" className="h-4 w-4" />
          </button>
          <output
            aria-live="polite"
            className="w-12 text-center text-[13px] font-semibold tabular-nums text-txt-primary"
          >
            {size} px
          </output>
          <button
            aria-label={t("settings.font_size_increase")}
            className={STEP_BUTTON}
            disabled={size >= FONT_SIZE_MAX}
            type="button"
            onClick={() => on_change(size + 1, true)}
          >
            <PlusIcon aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        <button
          aria-hidden={is_default}
          className={`text-[13px] font-medium text-brand transition-opacity hover:underline focus:outline-none focus-visible:underline ${is_default ? "hidden" : ""}`}
          tabIndex={is_default ? -1 : 0}
          type="button"
          onClick={() => on_change(FONT_SIZE_DEFAULT, true)}
        >
          {t("settings.font_size_reset")}
        </button>
      </div>
    </div>
  );
}
