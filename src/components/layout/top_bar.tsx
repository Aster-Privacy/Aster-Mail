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
import { AsterMarkIcon } from "@/components/common/aster_mark_icon";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TagIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  LifebuoyIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import { Bars3Icon } from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";

import { is_tablet_layout } from "@/lib/tablet_layout";
import { with_shortcut_hint } from "@/constants/keyboard_shortcuts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { SearchBar } from "@/components/search/search_bar";
import { WorkspaceSwitcher } from "@/components/layout/workspace_switcher";
import { AppSwitcher } from "@/components/layout/app_switcher";
import {
  TopBarLogo,
  type TopBarProduct,
} from "@/components/layout/top_bar_logo";
import { GiftTopBarButton } from "@/components/layout/gift_top_bar_button";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { use_preferences } from "@/contexts/preferences_context";
import { use_primary_identity } from "@/lib/primary_identity";
import { open_external } from "@/utils/open_link";
import { show_upgrade_plans } from "@/stores/upgrade_store";
import { show_special_offer } from "@/stores/special_offer_store";
import { use_special_offer_status } from "@/stores/special_offer_status";
import { is_special_offer_pill_visible } from "@/lib/special_offer";
import { special_offer_copy } from "@/lib/special_offer_copy";
import { help_center_url, marketing_url } from "@/lib/site_hosts";

const HELP_CENTER_URL = help_center_url();
const SUPPORT_ADDRESS = "hello@aster.me";
const PRIVACY_URL = marketing_url("/privacy");
const TERMS_URL = marketing_url("/terms");

interface TopBarProps {
  hide_search?: boolean;
  is_settings_view?: boolean;
  on_brand_click?: () => void;
  on_mobile_menu_toggle: () => void;
  on_search_result_click?: (id: string) => void;
  on_search_submit?: (query: string) => void;
  on_settings_click: () => void;
  on_shortcuts_click: () => void;
  product?: TopBarProduct;
  search_context?: string;
}

function KeyboardIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        clipRule="evenodd"
        d="M4.5 5.25a3 3 0 0 0-3 3v7.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-7.5a3 3 0 0 0-3-3h-15ZM5 8.75h1.75v1.75H5V8.75Zm4.1 0h1.75v1.75H9.1V8.75Zm4.1 0h1.75v1.75H13.2V8.75Zm4.1 0H19v1.75h-1.7V8.75ZM5 13.5h1.75v1.75H5V13.5Zm4.1 0h5.85v1.75H9.1V13.5Zm8.2 0H19v1.75h-1.7V13.5Z"
        fillRule="evenodd"
      />
    </svg>
  );
}

function IconButton({
  children,
  label,
  on_click,
  onboarding_key,
}: {
  children: React.ReactNode;
  label: string;
  on_click: () => void;
  onboarding_key?: string;
}) {
  return (
    <Tooltip tip={label}>
      <button
        aria-label={label}
        className="flex items-center justify-center w-9 h-9 rounded-full transition-colors text-[var(--text-primary)] hover:bg-[var(--bg-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
        data-onboarding={onboarding_key}
        type="button"
        onClick={on_click}
      >
        {children}
      </button>
    </Tooltip>
  );
}

function top_bar_base({
  hide_search = false,
  is_settings_view = false,
  on_brand_click,
  on_mobile_menu_toggle,
  on_search_result_click,
  on_search_submit,
  on_settings_click,
  on_shortcuts_click,
  product = "mail",
  search_context,
}: TopBarProps) {
  const { t } = use_i18n();
  const { user } = use_auth();
  const { preferences, update_preference } = use_preferences();
  const { plan_code } = use_plan_limits();
  const is_free_plan = plan_code === "free";
  const is_paid_plan = plan_code !== null && plan_code !== "free";
  const { status: special_offer_status } = use_special_offer_status();
  const special_offer_tip = special_offer_copy(special_offer_status);
  const has_special_offer = is_special_offer_pill_visible(
    special_offer_status,
    plan_code,
  );
  const navigate = useNavigate();
  const is_mounted = useRef(true);
  const [is_accounts_open, set_is_accounts_open] = useState(false);
  const [is_mobile, set_is_mobile] = useState(false);
  const [is_tablet, set_is_tablet] = useState(
    () => typeof window !== "undefined" && is_tablet_layout(window.innerWidth),
  );
  const [show_account_tip, set_show_account_tip] = useState(false);
  const account_tip_timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const account_tip_blocked = useRef(false);
  const account_tip_anchor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    is_mounted.current = true;

    return () => {
      is_mounted.current = false;
    };
  }, []);

  const open_special_offer = useCallback(() => {
    show_special_offer("manual");
  }, []);

  const close_account_tip = useCallback(() => {
    if (account_tip_timer.current) clearTimeout(account_tip_timer.current);
    set_show_account_tip(false);
  }, []);

  const open_account_tip = useCallback(() => {
    if (account_tip_blocked.current) return;
    if (account_tip_timer.current) clearTimeout(account_tip_timer.current);
    account_tip_timer.current = setTimeout(() => {
      if (!account_tip_anchor.current?.matches(":hover")) return;
      set_show_account_tip(true);
    }, 500);
  }, []);

  const open_feedback_settings = useCallback(() => {
    window.dispatchEvent(
      new CustomEvent("navigate-settings", { detail: "feedback" }),
    );
  }, []);

  const open_support_compose = useCallback(() => {
    if (window.location.pathname.startsWith("/settings")) {
      navigate("/");
    }
    window.dispatchEvent(
      new CustomEvent("aster:open-compose-prefilled", {
        detail: { to: [SUPPORT_ADDRESS], subject: "", body: "" },
      }),
    );
  }, [navigate]);

  const leave_account_tip = useCallback(() => {
    account_tip_blocked.current = false;
    close_account_tip();
  }, [close_account_tip]);

  const handle_accounts_open_change = useCallback(
    (next_open: boolean) => {
      account_tip_blocked.current = true;
      close_account_tip();
      set_is_accounts_open(next_open);
    },
    [close_account_tip],
  );

  useEffect(() => {
    return () => {
      if (account_tip_timer.current) clearTimeout(account_tip_timer.current);
    };
  }, []);

  useEffect(() => {
    const check_breakpoint = () => {
      const width = window.innerWidth;

      set_is_mobile(width < 768);
      set_is_tablet(is_tablet_layout(width));
    };

    const handle_visibility = () => {
      if (document.visibilityState === "visible") check_breakpoint();
    };

    check_breakpoint();
    window.addEventListener("resize", check_breakpoint);
    window.addEventListener("focus", check_breakpoint);
    document.addEventListener("visibilitychange", handle_visibility);

    return () => {
      window.removeEventListener("resize", check_breakpoint);
      window.removeEventListener("focus", check_breakpoint);
      document.removeEventListener("visibilitychange", handle_visibility);
    };
  }, []);

  const account_email = user?.email ?? "";
  const primary_identity = use_primary_identity(account_email);
  const display_name =
    user?.display_name ||
    user?.username ||
    (primary_identity.email || account_email).split("@")[0];

  const sidebar_expanded_width = Math.min(
    360,
    Math.max(200, preferences.sidebar_width ?? 256),
  );
  const is_rail_header = is_tablet && !is_mobile && !is_settings_view;
  const left_cluster_width = is_rail_header ? 64 : sidebar_expanded_width;

  const brand_label =
    product === "domains" ? t("common.aster_domains") : t("common.aster_mail");

  const go_home = useCallback(() => {
    navigate("/");
    window.dispatchEvent(new CustomEvent("astermail:inbox-home"));
  }, [navigate]);

  const handle_menu_click = useCallback(() => {
    if (is_mobile) {
      on_mobile_menu_toggle();

      return;
    }
    const toggle_event = new CustomEvent("astermail:sidebar-toggle", {
      cancelable: true,
    });

    if (!window.dispatchEvent(toggle_event)) return;

    update_preference(
      "sidebar_minimized",
      !(preferences.sidebar_minimized ?? false),
      true,
    );
  }, [
    is_mobile,
    on_mobile_menu_toggle,
    preferences.sidebar_minimized,
    update_preference,
  ]);

  return (
    <header
      data-toast-clear="controls"
      className="flex items-center h-14 pe-2 flex-shrink-0 select-none"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div
        className={
          is_rail_header
            ? "flex items-center justify-center flex-shrink-0"
            : "flex items-center justify-between gap-2 flex-shrink-0 px-2 sm:ps-5 sm:pe-2.5"
        }
        style={is_mobile ? undefined : { width: left_cluster_width }}
      >
        {is_mobile && (
          <IconButton
            label={t("common.open_menu")}
            on_click={handle_menu_click}
          >
            <Bars3Icon className="w-5 h-5" />
          </IconButton>
        )}
        <Tooltip delay={1200} tip={brand_label}>
          <button
            aria-label={brand_label}
            className="hidden sm:flex min-w-0 items-center select-none overflow-hidden px-2 py-2 -mx-2 rounded-[var(--aster-radius-item)] outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
            data-no-press=""
            type="button"
            onClick={on_brand_click ?? go_home}
          >
            <TopBarLogo is_rail_header={is_rail_header} product={product} />
          </button>
        </Tooltip>
      </div>

      <div
        className={`flex-1 min-w-0 flex items-center ${is_rail_header ? "ps-2" : "ps-1 md:ps-2"}`}
      >
        {hide_search ? (
          <div className="w-full" />
        ) : is_settings_view ? (
          <div className="w-full" id="settings_search_slot" />
        ) : (
          <SearchBar
            is_full_width={is_mobile}
            is_pill
            on_result_click={on_search_result_click}
            on_search_submit={on_search_submit}
            search_context={search_context}
          />
        )}
      </div>

      <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0 ms-auto ps-2">
        {is_free_plan && has_special_offer && (
          <span className="hidden sm:inline-flex">
            <Tooltip
              tip={t(special_offer_tip.tip_key, special_offer_tip.params)}
            >
              <Button
                className="special_offer_pill !h-9 !rounded-[var(--aster-radius-control)] !text-[14px] !font-medium !px-5 me-1 sm:me-2 gap-1.5"
                size="sm"
                variant="depth"
                onClick={open_special_offer}
              >
                <TagIcon className="w-4 h-4" />
                {t("settings.special_offer_button")}
              </Button>
            </Tooltip>
          </span>
        )}

        {is_paid_plan && <GiftTopBarButton />}

        {is_free_plan && !has_special_offer && (
          <span className="hidden sm:inline-flex">
            <Tooltip tip={t("common.upgrade_tooltip")}>
              <Button
                className="!h-9 !rounded-[var(--aster-radius-control)] !text-[14px] !font-medium !px-5 me-1 sm:me-2"
                size="sm"
                variant="depth"
                onClick={() => show_upgrade_plans()}
              >
                {t("common.upgrade")}
              </Button>
            </Tooltip>
          </span>
        )}

        <DropdownMenu>
          <Tooltip tip={with_shortcut_hint(t("common.help"), "show_shortcuts")}>
            <DropdownMenuTrigger asChild>
              <button
                aria-label={t("common.help")}
                className="flex items-center justify-center w-9 h-9 rounded-full transition-colors text-[var(--text-primary)] hover:bg-[var(--bg-hover)] aria-expanded:bg-[var(--bg-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                type="button"
              >
                <QuestionMarkCircleIcon className="w-5 h-5" />
              </button>
            </DropdownMenuTrigger>
          </Tooltip>
          <DropdownMenuContent align="end" className="min-w-56">
            <DropdownMenuItem onClick={() => open_external(HELP_CENTER_URL)}>
              <LifebuoyIcon className="w-4 h-4 me-2" />
              {t("settings.bridge_support_help")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={on_shortcuts_click}>
              <KeyboardIcon className="w-4 h-4 me-2" />
              {t("common.keyboard_shortcuts")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={open_support_compose}>
              <AsterMarkIcon className="w-4 h-4 me-2" />
              {t("common.contact_support")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={open_feedback_settings}>
              <ChatBubbleLeftRightIcon className="w-4 h-4 me-2" />
              {t("common.send_feedback_to_aster")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => open_external(PRIVACY_URL)}>
              <ShieldCheckIcon className="w-4 h-4 me-2" />
              {t("auth.privacy_policy")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => open_external(TERMS_URL)}>
              <DocumentTextIcon className="w-4 h-4 me-2" />
              {t("auth.terms_of_service")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <IconButton
          label={t("settings.title")}
          on_click={on_settings_click}
          onboarding_key="settings-button"
        >
          <Cog6ToothIcon className="w-5 h-5" />
        </IconButton>

        <div className="hidden sm:flex flex-shrink-0 items-center">
          <AppSwitcher />
        </div>

        <div
          ref={account_tip_anchor}
          className="relative ms-1 sm:ms-2"
          onMouseEnter={open_account_tip}
          onMouseLeave={leave_account_tip}
          onPointerDownCapture={close_account_tip}
        >
          <WorkspaceSwitcher
            align="end"
            is_open={is_accounts_open}
            on_open_change={handle_accounts_open_change}
            trigger={
              <button
                aria-label={t("auth.your_accounts")}
                className="account_avatar_button flex flex-shrink-0 items-center justify-center w-9 h-9 rounded-full p-0 leading-none outline-none focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                type="button"
                onClick={close_account_tip}
              >
                <span
                  style={{ width: 36, height: 36 }}
                  className={`account_avatar_ring inline-flex leading-none ${is_paid_plan ? "plan_ring" : ""}`}
                >
                  <ProfileAvatar
                    className={
                      is_paid_plan
                        ? "!h-7 !w-7 [&>svg]:size-full"
                        : "!h-9 !w-9 [&>svg]:size-full"
                    }
                    email={account_email}
                    image_url={user?.profile_picture}
                    name={display_name}
                    profile_color={
                      user?.profile_color || preferences.profile_color
                    }
                    size="sm"
                  />
                </span>
              </button>
            }
          />
          {show_account_tip && !is_accounts_open && (
            <div className="aster_tip_portal pointer-events-none absolute end-0 top-full mt-1.5 z-[70] text-start">
              <p className="font-medium text-[var(--text-primary)]">
                {t("common.aster_account")}
              </p>
              <p>{display_name}</p>
              <p className="text-[var(--text-muted)]">
                {primary_identity.email || account_email}
              </p>
              {primary_identity.is_custom && account_email && (
                <p className="text-[var(--text-muted)]">
                  {t("common.signs_in_as", { email: account_email })}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export const TopBar = memo(top_bar_base);
