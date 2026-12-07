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
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheckIcon } from "@heroicons/react/24/outline";

import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { use_auth } from "@/contexts/auth/use_auth_hook";
import { use_preferences } from "@/contexts/preferences_context";
import { ignore_error } from "@/lib/ignore_error";
import { SETTINGS_ANCHORS, open_settings_target } from "@/lib/settings_links";
import {
  load_two_factor_prompt_state,
  next_two_factor_snooze,
  normalize_two_factor_snooze,
  should_show_two_factor_prompt,
} from "@/lib/two_factor_prompt";

type TwoFactorPromptState = NonNullable<
  Awaited<ReturnType<typeof load_two_factor_prompt_state>>
>;

interface TwoFactorBannerProps {
  is_suppressed?: boolean;
  on_visibility_change?: (is_visible: boolean) => void;
}

function BannerPill({
  label,
  on_click,
  emphasis,
}: {
  label: string;
  on_click: () => void;
  emphasis: boolean;
}) {
  return (
    <button
      className={`px-2.5 py-0.5 text-xs font-medium rounded-[var(--aster-radius-control)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white/70 ${
        emphasis
          ? "bg-white/20 hover:bg-white/30"
          : "bg-white/10 hover:bg-white/20"
      }`}
      style={{ color: "inherit" }}
      type="button"
      onClick={on_click}
    >
      {label}
    </button>
  );
}

export function TwoFactorBanner({
  is_suppressed = false,
  on_visibility_change,
}: TwoFactorBannerProps = {}) {
  const reduce_motion = use_should_reduce_motion();
  const { t } = use_i18n();
  const { user } = use_auth();
  const user_id = user?.id ?? null;
  const { preferences, update_preference, has_loaded_from_server } =
    use_preferences();
  const snoozed_until = normalize_two_factor_snooze(
    preferences.two_factor_prompt_snoozed_until,
  );
  const snoozed_until_ref = useRef(snoozed_until);
  const [loaded, set_loaded] = useState<{
    user_id: string;
    state: TwoFactorPromptState;
  } | null>(null);
  const [is_hidden, set_is_hidden] = useState(false);

  snoozed_until_ref.current = snoozed_until;

  useEffect(() => {
    set_loaded(null);
    set_is_hidden(false);

    if (!user_id || !has_loaded_from_server) return;

    let cancelled = false;

    load_two_factor_prompt_state()
      .then((state) => {
        if (!cancelled && state) set_loaded({ user_id, state });
      })
      .catch((caught) =>
        ignore_error("onboarding/two_factor_banner:load", caught),
      );

    return () => {
      cancelled = true;
    };
  }, [user_id, has_loaded_from_server]);

  const is_eligible =
    loaded !== null &&
    loaded.user_id === user_id &&
    has_loaded_from_server &&
    should_show_two_factor_prompt({
      ...loaded.state,
      now_ms: Date.now(),
      snoozed_until_ms: snoozed_until,
    });
  const is_visible = is_eligible && !is_hidden && !is_suppressed;

  useEffect(() => {
    on_visibility_change?.(is_visible);
  }, [is_visible, on_visibility_change]);

  const snooze = () => {
    set_is_hidden(true);
    update_preference(
      "two_factor_prompt_snoozed_until",
      next_two_factor_snooze(Date.now(), snoozed_until_ref.current),
      true,
    );
  };

  const handle_turn_on = () => {
    snooze();
    open_settings_target({
      section: "security",
      anchor: SETTINGS_ANCHORS.two_factor,
    });
  };

  return (
    <AnimatePresence>
      {is_visible && (
        <motion.div
          animate={{ opacity: 1, height: "auto" }}
          aria-label={t("common.two_factor_prompt_banner")}
          className="w-full text-[var(--accent-fg,#ffffff)] flex-shrink-0 overflow-hidden"
          data-testid="two-factor-banner"
          exit={{ opacity: 0, height: 0, overflow: "hidden" }}
          initial={reduce_motion ? false : { opacity: 0, height: 0 }}
          role="region"
          style={{ backgroundColor: "var(--accent-color)" }}
          transition={{ duration: reduce_motion ? 0 : 0.2 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5">
            <div className="flex items-center gap-1.5 min-w-0 flex-1 basis-60">
              <ShieldCheckIcon className="h-3.5 w-3.5 flex-shrink-0 opacity-90" />
              <span className="text-xs font-medium opacity-95">
                {t("common.two_factor_prompt_banner")}
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <BannerPill
                emphasis
                label={t("common.two_factor_prompt_action")}
                on_click={handle_turn_on}
              />
              <BannerPill
                emphasis={false}
                label={t("common.two_factor_prompt_later")}
                on_click={snooze}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
