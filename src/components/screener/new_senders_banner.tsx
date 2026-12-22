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
import { useEffect, useSyncExternalStore } from "react";
import { UserPlusIcon } from "@/components/icons/theme_icons";
import { IslandSection, PillButton } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { oldest_waited_days } from "@/components/screener/screener_model";
import {
  load_screener,
  refresh_screener_if_stale,
  screener_subscription,
  session_subscription,
  waiting_senders,
} from "@/stores/screener_store";

interface NewSendersBannerProps {
  on_review: () => void;
}

export function should_show_screener_banner(input: {
  view: string;
  categories_enabled: boolean;
  active_category: string;
  full_viewer_open: boolean;
  selection_mode: boolean;
}): boolean {
  if (input.view !== "inbox") return false;
  if (input.full_viewer_open || input.selection_mode) return false;

  return !input.categories_enabled || input.active_category === "primary";
}

export function watch_screener(with_items: boolean): () => void {
  void load_screener({ with_items });

  const refresh = () => {
    if (document.visibilityState === "hidden") return;
    void refresh_screener_if_stale({ with_items });
  };

  window.addEventListener("focus", refresh);
  document.addEventListener("visibilitychange", refresh);

  return () => {
    window.removeEventListener("focus", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

export function NewSendersBanner({ on_review }: NewSendersBannerProps) {
  const { t } = use_i18n();
  const screener = useSyncExternalStore(...screener_subscription);

  const session = useSyncExternalStore(...session_subscription);

  useEffect(() => watch_screener(false), [session]);

  const waiting = waiting_senders(screener);

  if (screener.availability !== "available") return null;
  if (!screener.settings?.enabled || waiting.length === 0) return null;

  const days = oldest_waited_days(waiting);
  const body =
    days === 0
      ? t("mail.screener_banner_body_today")
      : t("mail.screener_banner_body", { count: days });

  return (
    <div className="mx-3 mt-2 mb-1" data-testid="new-senders-banner">
      <IslandSection padding="md">
        <div
          aria-live="polite"
          className="flex items-start gap-3 sm:items-center"
          role="status"
        >
          <UserPlusIcon
            aria-hidden
            className="mt-0.5 h-5 w-5 flex-shrink-0 self-start sm:self-center"
            style={{ color: "var(--accent-color)" }}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold leading-5 text-txt-primary">
                {t("mail.screener_banner_title", { count: waiting.length })}
              </p>
              <p className="mt-1 text-[14px] leading-5 text-txt-secondary">
                {body}
              </p>
            </div>
            <div className="flex flex-shrink-0 items-center">
              <PillButton
                className="max-sm:min-h-11"
                size="sm"
                type="button"
                variant="filled"
                onClick={on_review}
              >
                {t("mail.screener_review")}
              </PillButton>
            </div>
          </div>
        </div>
      </IslandSection>
    </div>
  );
}
