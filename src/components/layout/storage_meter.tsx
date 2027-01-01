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
import { memo } from "react";

import { format_bytes, format_decimal } from "@/lib/utils";
import { use_i18n } from "@/lib/i18n/context";

const CRITICAL_STORAGE_PERCENT = 90;
const SCROLL_LAYOUT_TOLERANCE_PX = 24;

function visible_storage_addons(): HTMLElement | undefined {
  return Array.from(
    document.querySelectorAll<HTMLElement>("#additional_storage_section"),
  ).find((node) => node.getClientRects().length > 0);
}

export function scroll_to_storage_addons() {
  const prefers_reduced_motion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = prefers_reduced_motion ? "auto" : "smooth";

  let attempts = 0;
  let stable_checks = 0;
  let last_offset: number | null = null;

  const scroll = () => {
    const el = visible_storage_addons();

    if (!el) {
      attempts += 1;
      if (attempts < 60) setTimeout(scroll, 50);

      return;
    }

    if (last_offset === null) {
      window.dispatchEvent(new Event("aster:open-storage-addons"));
    }

    const offset = el.getBoundingClientRect().height;
    const moved =
      last_offset === null ||
      Math.abs(offset - last_offset) > SCROLL_LAYOUT_TOLERANCE_PX;

    if (moved) {
      el.scrollIntoView({ behavior, block: "start" });
      last_offset = offset;
      stable_checks = 0;
    } else {
      stable_checks += 1;
    }

    if (stable_checks < 3) setTimeout(scroll, 240);
  };

  setTimeout(scroll, 60);
}

interface StorageMeterProps {
  storage_percentage: number;
  storage_used_bytes: number;
  storage_total_bytes: number;
  on_buy_more?: () => void;
  on_open?: () => void;
  className?: string;
}

export const StorageMeter = memo(function StorageMeter({
  storage_percentage,
  storage_used_bytes,
  storage_total_bytes,
  on_buy_more,
  on_open,
  className = "",
}: StorageMeterProps) {
  const { t } = use_i18n();

  if (storage_total_bytes <= 0) {
    return (
      <div aria-busy="true" className={className}>
        <div className="flex items-center justify-between mb-1.5 h-5">
          <span className="aster_skeleton h-3 w-24 rounded" />
          <span className="aster_skeleton h-3 w-8 rounded" />
        </div>
        <div className="aster_skeleton h-1.5 w-full rounded-full" />
        <div className="flex items-center mt-2 h-4">
          <span className="aster_skeleton h-3 w-28 rounded" />
        </div>
      </div>
    );
  }

  const filled_percent = Math.min(100, Math.max(0, storage_percentage));
  const is_critical = storage_percentage >= CRITICAL_STORAGE_PERCENT;
  const percent_text =
    storage_used_bytes > 0 && storage_percentage < 1
      ? t("common.storage_under_one_percent")
      : `${format_decimal(storage_percentage, 0)}%`;

  return (
    <div className={className}>
      <button
        aria-label={t("settings.storage")}
        className="block w-full text-start rounded-md"
        type="button"
        onClick={on_open}
      >
        <span className="flex items-baseline justify-between gap-2 mb-1.5">
          <span className="text-[13px] font-medium text-txt-secondary truncate">
            {t("common.storage_used")}
          </span>
          <span
            className="text-[13px] font-medium tabular-nums flex-shrink-0"
            style={{
              color: is_critical
                ? "var(--color-danger)"
                : "var(--text-tertiary)",
            }}
          >
            {percent_text}
          </span>
        </span>
        <span
          aria-label={t("common.storage_used")}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={Math.round(filled_percent)}
          className="block h-1.5 w-full rounded-full overflow-hidden"
          role="progressbar"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--text-muted) 26%, transparent)",
          }}
        >
          {storage_used_bytes > 0 && (
            <span
              className="block h-full rounded-full"
              style={{
                minWidth: "6px",
                width: `${filled_percent}%`,
                backgroundColor: is_critical
                  ? "var(--color-danger)"
                  : "var(--accent-color)",
              }}
            />
          )}
        </span>
      </button>
      <div className="flex items-center justify-between gap-2 mt-2">
        <p className="text-xs text-txt-muted truncate tabular-nums">
          {format_bytes(storage_used_bytes)} {t("common.of")}{" "}
          {format_bytes(storage_total_bytes)}
        </p>
        {on_buy_more && (
          <button
            className="text-xs font-medium flex-shrink-0 text-txt-secondary hover:text-brand"
            type="button"
            onClick={on_buy_more}
          >
            {t("common.buy_more_storage")}
          </button>
        )}
      </div>
    </div>
  );
});
