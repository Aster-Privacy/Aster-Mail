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

import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/24/solid";

import {
  is_announcement_inbox,
  mark_new_domain_seen,
  should_announce_new_domain,
} from "./new_domain_state";
import {
  use_new_domain_status,
  use_new_domain_synced_seen,
} from "./use_new_domain_status";

import { Button } from "@/components/ui/button";
import { Modal, ModalTitle } from "@/components/ui/modal";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences_optional } from "@/contexts/preferences_context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { use_i18n } from "@/lib/i18n/context";
import { open_settings_target } from "@/lib/settings_links";
import { has_free_address_move } from "@/services/api/primary_address";
import {
  is_on_auth_route,
  show_upgrade_plans,
  use_upgrade_state,
} from "@/stores/upgrade_store";
import { open_external } from "@/utils/open_link";
import { marketing_url } from "@/lib/site_hosts";

const REVEAL_DELAY_MS = 1500;
const DOMAIN_COST = "$15,000";
const FREE_PLAN_CODE = "free";
const TERMS_URL = marketing_url("/terms");

function PointAction({
  children,
  on_click,
}: {
  children: ReactNode;
  on_click: () => void;
}) {
  return (
    <button
      className="font-medium text-[var(--accent-color)] hover:underline"
      type="button"
      onClick={on_click}
    >
      {children}
    </button>
  );
}

function Point({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-[14px] font-semibold text-txt-primary">{title}</h3>
      <p className="mt-0.5 text-[13px] leading-relaxed text-txt-secondary">
        {children}
      </p>
    </div>
  );
}

export function NewDomainModal() {
  const { t } = use_i18n();
  const { user, is_authenticated, is_adding_account } = use_auth();
  const { plan_code } = use_plan_limits();
  const { pathname, search } = useLocation();
  const upgrade_state = use_upgrade_state();
  const [is_open, set_is_open] = useState(false);

  const user_id = user?.id ?? null;
  const email = user?.email ?? "";
  const status = use_new_domain_status(is_authenticated ? user_id : null);
  const synced = use_new_domain_synced_seen();
  const preferences = use_preferences_optional();
  const synced_ref = useRef(synced);
  const update_preference_ref = useRef(preferences?.update_preference);

  synced_ref.current = synced;
  update_preference_ref.current = preferences?.update_preference;
  const is_blocked =
    is_on_auth_route(pathname) ||
    !is_announcement_inbox(pathname, search) ||
    !is_authenticated ||
    is_adding_account ||
    upgrade_state.is_open;

  useEffect(() => {
    set_is_open(false);

    if (is_blocked || !user_id) return;
    if (!should_announce_new_domain(user_id, status, synced_ref.current)) {
      return;
    }

    const reveal = () => {
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) {
        observer.observe(document.body, { childList: true, subtree: true });

        return;
      }
      observer.disconnect();
      if (!should_announce_new_domain(user_id, status, synced_ref.current)) {
        return;
      }
      mark_new_domain_seen(user_id);
      update_preference_ref.current?.(
        "new_domain_announcement_seen",
        true,
        true,
      );
      set_is_open(true);
    };
    const observer = new MutationObserver(reveal);
    const timer = window.setTimeout(reveal, REVEAL_DELAY_MS);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [user_id, status, is_blocked, synced.is_loaded]);

  const handle_close = () => set_is_open(false);

  const handle_move = () => {
    set_is_open(false);
    open_settings_target({ section: "account" });
  };

  const handle_choose_plan = () => {
    set_is_open(false);
    show_upgrade_plans();
  };

  if (!user_id || status.user_id !== user_id) return null;

  const move = has_free_address_move(status.eligibility)
    ? status.eligibility?.new_domain_move
    : undefined;
  const is_free = plan_code === FREE_PLAN_CODE;

  return (
    <Modal
      is_open={is_open && !is_blocked && !upgrade_state.is_open}
      on_close={handle_close}
      panel_class_name="special_offer_panel"
      show_close_button={false}
      size="md"
    >
      <div className="new_domain_hero" dir="ltr" translate="no">
        <div className="new_domain_lockup">
          <span aria-label="Aster" className="new_domain_wordmark" role="img" />
          <span className="new_domain_suffix">.me</span>
        </div>
      </div>

      <button
        aria-label={t("common.close")}
        className="absolute end-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full text-txt-secondary transition-colors hover:bg-black/5 hover:text-txt-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-color)] dark:hover:bg-white/10"
        type="button"
        onClick={handle_close}
      >
        <XMarkIcon className="h-4 w-4" />
      </button>

      <div className="px-6 pt-1">
        <ModalTitle className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-txt-primary">
          {t("settings.new_domain_title")}
        </ModalTitle>
        <p className="mt-2 text-[14px] leading-relaxed text-txt-secondary">
          {t("settings.new_domain_intro")}
        </p>

        <div className="mt-5 space-y-4">
          <Point title={t("settings.new_domain_keep_title")}>
            {t("settings.new_domain_keep_body", { address: email })}
          </Point>
          {move && (
            <Point title={t("settings.new_domain_move_title")}>
              {move.own_name_available
                ? t("settings.new_domain_move_body", {
                    address: move.suggested_address,
                  })
                : t("settings.new_domain_move_body_any")}{" "}
              <PointAction on_click={handle_move}>
                {t("settings.new_domain_move_action")}
              </PointAction>
            </Point>
          )}
          <Point title={t("settings.new_domain_cx_title")}>
            {t("settings.new_domain_cx_body")}
          </Point>
          <Point title={t("settings.new_domain_terms_title")}>
            {t("settings.new_domain_terms_body")}{" "}
            <PointAction on_click={() => open_external(TERMS_URL)}>
              {t("settings.new_domain_terms_action")}
            </PointAction>
          </Point>
        </div>

        <div className="mt-5 border-t border-edge-secondary pt-5">
          <Point title={t("settings.new_domain_support_title")}>
            {t(
              is_free
                ? "settings.new_domain_support_body"
                : "settings.new_domain_support_paid",
              { amount: DOMAIN_COST },
            )}
          </Point>
        </div>
      </div>

      <div className="sticky bottom-0 bg-[var(--modal-bg)] px-6 pb-6 pt-5">
        <Button
          className="w-full !h-11 !text-[15px] !font-semibold"
          variant="depth"
          onClick={is_free ? handle_choose_plan : handle_close}
        >
          {is_free ? t("settings.upgrade_view_plans") : t("common.done")}
        </Button>
        {is_free && (
          <button
            className="mt-3.5 w-full text-center text-[12px] text-txt-secondary underline underline-offset-2 transition-colors hover:text-txt-primary"
            type="button"
            onClick={handle_close}
          >
            {t("common.not_now")}
          </button>
        )}
      </div>
    </Modal>
  );
}
