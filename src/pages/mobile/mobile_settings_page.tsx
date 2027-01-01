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

import type { SettingsSection } from "./settings/shared";
import type { SettingsSearchHit } from "@/components/settings/use_settings_search";

import { ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/solid";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { motion, AnimatePresence } from "framer-motion";
import { Capacitor } from "@capacitor/core";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  useState,
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { SettingsHeader, SettingsAnimatedSection } from "./settings/shared";
import { resolve_mobile_section } from "./settings/section_routing";
import {
  MOBILE_SETTINGS_LAYOUT,
  build_settings_list_pages,
} from "./settings/settings_layout";
import {
  OpenSettingsSectionContext,
  SettingsListPageSection,
  SettingsPageRows,
} from "./settings/settings_page_rows";
import { AboutSection } from "./settings/about_section";
import { PHONE_SETTINGS_PAGES } from "./settings/phone_pages";
import { PhoneSettingsPage } from "./settings/phone_page";
import {
  MobileSettingsSearch,
  is_settings_search_active,
} from "./settings/mobile_settings_search";
import { SettingsSaveIndicatorInline } from "@/components/settings/settings_save_indicator";
import { format_bytes } from "@/lib/utils";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { use_should_reduce_motion } from "@/provider";
import { load_screener, screener_subscription } from "@/stores/screener_store";
import {
  consume_pending_settings_anchor,
  scroll_to_settings_anchor,
  show_settings_element,
} from "@/lib/settings_anchor";
import { read_settings_navigation } from "@/lib/settings_links";
import { use_i18n } from "@/lib/i18n/context";
import { use_primary_identity } from "@/lib/primary_identity";
import { use_referral_summary } from "@/hooks/use_referral_summary";
import { use_preferences } from "@/contexts/preferences_context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { use_auth } from "@/contexts/auth_context";
import { list_devices } from "@/services/api/devices";
import { get_dev_mode } from "@/services/api/preferences";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import {
  read_dev_mode_cache,
  write_dev_mode_cache,
} from "@/lib/dev_mode_cache";
import { refresh_family_plan_flag } from "@/services/api/family";
import { ignore_error } from "@/lib/ignore_error";
import {
  highlight_settings_target,
  start_scroll_seek,
} from "@/components/settings/settings_scroll_target";

const SECTION_WAIT_INTERVAL_MS = 100;
const SECTION_WAIT_ATTEMPTS = 40;

function MobileSettingsPage() {
  const navigate = useNavigate();
  const { t } = use_i18n();
  const { referral_info } = use_referral_summary();
  const referral_hint =
    referral_info && referral_info.bonus_bytes_earned > 0
      ? t("settings.invite_sidebar_earned", {
          amount: format_bytes(referral_info.bonus_bytes_earned),
        })
      : null;
  const { user, logout, current_account_id } = use_auth();
  const primary_identity = use_primary_identity(user?.email ?? "");
  const { preferences } = use_preferences();
  const { limits } = use_plan_limits();
  const is_paid_plan = !!limits && limits.plan_code !== "free";
  const reduce_motion = use_should_reduce_motion();
  const [section, set_section] = useState<SettingsSection | null>(null);
  const [is_closing, set_is_closing] = useState(false);
  const [has_devices, set_has_devices] = useState(false);
  const [dev_mode_enabled, set_dev_mode_enabled] = useState(
    () => read_dev_mode_cache(current_account_id) ?? false,
  );
  const [is_family_plan, set_is_family_plan] = useState(
    () => localStorage.getItem("aster_is_family_plan") === "1",
  );
  const section_ref = useRef<SettingsSection | null>(null);
  const [search_query, set_search_query] = useState("");
  const [scroll_request, set_scroll_request] = useState<string | null>(null);
  const screener_available =
    useSyncExternalStore(...screener_subscription).availability === "available";
  const is_searching = is_settings_search_active(search_query);

  useEffect(() => {
    let cancelled = false;

    const load_devices = async () => {
      const res = await list_devices();

      if (cancelled) return;

      if (res.error) {
        set_has_devices(true);

        return;
      }

      set_has_devices(
        (res.data?.devices ?? []).filter((d) => d.device_type !== "bridge")
          .length > 0,
      );
    };

    load_devices().catch((caught) => {
      ignore_error("pages/mobile/mobile_settings_page:load_devices", caught);
    });

    const cached = read_dev_mode_cache(current_account_id);

    if (cached !== null) set_dev_mode_enabled(cached);

    const load_dev_mode = async () => {
      const vault = get_vault_from_memory();
      const result = await get_dev_mode(vault);

      if (cancelled || result.data === null) return;

      set_dev_mode_enabled(result.data);
      write_dev_mode_cache(current_account_id, result.data);
    };

    load_dev_mode();
    void load_screener();

    refresh_family_plan_flag(set_is_family_plan);

    return () => {
      cancelled = true;
    };
  }, [current_account_id]);

  useEffect(() => {
    const handle_dev_mode_change = (e: Event) => {
      const enabled = (e as CustomEvent<boolean>).detail;

      set_dev_mode_enabled(enabled);
      write_dev_mode_cache(current_account_id, enabled);
    };

    window.addEventListener("dev-mode-changed", handle_dev_mode_change);

    return () =>
      window.removeEventListener("dev-mode-changed", handle_dev_mode_change);
  }, [current_account_id]);

  const [search_params, set_search_params] = useSearchParams();
  const { section: path_section } = useParams<{ section?: string }>();

  const open_section = useCallback((s: SettingsSection) => {
    const resolved = resolve_mobile_section(s);

    if (!resolved) return;
    section_ref.current = resolved;
    set_section(resolved);
    window.history.pushState({ settings_section: resolved }, "");
  }, []);

  useEffect(() => {
    const initial_section = path_section ?? search_params.get("section");

    if (initial_section) {
      if (path_section) {
        navigate(
          { pathname: "/settings", search: window.location.search },
          { replace: true },
        );
      } else {
        set_search_params({}, { replace: true });
      }
      open_section(
        initial_section === "aliases" && search_params.has("domain_order")
          ? "domains"
          : (initial_section as SettingsSection),
      );

      return;
    }

    const restored = resolve_mobile_section(
      (window.history.state as { settings_section?: string } | null)
        ?.settings_section,
    );

    if (!restored) return;
    section_ref.current = restored;
    set_section(restored);
  }, []);

  useEffect(() => {
    if (!section) return;

    const anchor = consume_pending_settings_anchor();

    if (anchor) scroll_to_settings_anchor(anchor, true);
  }, [section]);

  const open_search_hit = useCallback(
    (hit: SettingsSearchHit, target: SettingsSection) => {
      set_search_query("");
      set_scroll_request(hit.label);
      open_section(target);
    },
    [open_section],
  );

  useEffect(() => {
    if (!section || !scroll_request) return;
    let cancel_seek: (() => void) | null = null;
    let attempts = 0;

    const timer = setInterval(() => {
      attempts += 1;
      const container = document.querySelector<HTMLElement>(
        "[data-settings-section]",
      );

      if (!container && attempts < SECTION_WAIT_ATTEMPTS) return;
      clearInterval(timer);
      if (!container) {
        set_scroll_request(null);

        return;
      }
      cancel_seek = start_scroll_seek(container, scroll_request, (target) => {
        set_scroll_request(null);
        if (!target) return;
        show_settings_element(target);
        highlight_settings_target(target);
      });
    }, SECTION_WAIT_INTERVAL_MS);

    return () => {
      clearInterval(timer);
      cancel_seek?.();
    };
  }, [section, scroll_request]);

  const close_section = useCallback(() => {
    window.history.back();
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ section: SettingsSection }>).detail;

      if (detail?.section) {
        open_section(detail.section);
      }
    };

    window.addEventListener("aster:open-settings-section", handler);

    return () =>
      window.removeEventListener("aster:open-settings-section", handler);
  }, [open_section]);

  useEffect(() => {
    const handler = (e: Event) => {
      const { section: requested, anchor } = read_settings_navigation(
        (e as CustomEvent<unknown>).detail,
      );

      if (
        requested &&
        resolve_mobile_section(requested) !== section_ref.current
      ) {
        open_section(requested as SettingsSection);
      }
      if (anchor) scroll_to_settings_anchor(anchor, true);
    };

    window.addEventListener("navigate-settings", handler);

    return () => window.removeEventListener("navigate-settings", handler);
  }, [open_section]);

  useEffect(() => {
    const handle_popstate = (event: PopStateEvent) => {
      const previous = resolve_mobile_section(
        (event.state as { settings_section?: string } | null)?.settings_section,
      );

      section_ref.current = previous;
      set_section(previous);
    };

    window.addEventListener("popstate", handle_popstate);

    return () => window.removeEventListener("popstate", handle_popstate);
  }, []);

  const handle_logout = useCallback(async () => {
    try {
      await logout();
    } catch (caught) {
      ignore_error(
        "pages/mobile/mobile_settings_page:MobileSettingsPage",
        caught,
      );
    }
  }, [logout]);

  const handle_back = useCallback(() => {
    if (section_ref.current) {
      section_ref.current = null;
      set_section(null);
    }
    if (reduce_motion) {
      navigate("/", { replace: true });

      return;
    }
    set_is_closing(true);
  }, [navigate, reduce_motion]);

  const list_pages = build_settings_list_pages({
    is_family_plan,
    dev_mode_enabled,
    screener_available,
    is_web: !Capacitor.isNativePlatform(),
  });

  const list_page = (id: keyof typeof list_pages) => (
    <SettingsListPageSection
      hints={{ referral: referral_hint }}
      page={list_pages[id]}
      on_back={close_section}
      on_close={handle_back}
      on_open={open_section}
    />
  );

  const phone_page = section ? PHONE_SETTINGS_PAGES[section] : undefined;

  const section_map: Partial<Record<SettingsSection, ReactNode>> = {
    addresses: list_page("addresses"),
    plan: list_page("plan"),
    organize: list_page("organize"),
    spam_and_blocking: list_page("spam_and_blocking"),
    import_and_export: list_page("import_and_export"),
    help: list_page("help"),
    about: <AboutSection on_back={close_section} on_close={handle_back} />,
  };

  return (
    <motion.div
      animate={is_closing ? { opacity: 0 } : { opacity: 1 }}
      className="relative flex h-full flex-col"
      initial={reduce_motion ? false : { opacity: 0 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      onAnimationComplete={() => {
        if (is_closing) navigate("/", { replace: true });
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <SettingsSaveIndicatorInline className="pointer-events-auto shadow-lg" />
      </div>
      <AnimatePresence mode="wait">
        {section ? (
          <SettingsAnimatedSection key={section}>
            <OpenSettingsSectionContext.Provider value={open_section}>
              {phone_page ? (
                <PhoneSettingsPage
                  section={section}
                  title={phone_page.title}
                  on_back={close_section}
                  on_close={handle_back}
                >
                  {phone_page.render({
                    is_family_plan,
                    on_close: handle_back,
                    on_account_deleted: () => navigate("/sign-in"),
                  })}
                </PhoneSettingsPage>
              ) : (
                section_map[section]
              )}
            </OpenSettingsSectionContext.Provider>
          </SettingsAnimatedSection>
        ) : (
          <motion.div
            key="main"
            animate={{ opacity: 1 }}
            className="flex h-full flex-col"
            exit={reduce_motion ? undefined : { opacity: 0 }}
            initial={reduce_motion ? false : { opacity: 0 }}
            transition={reduce_motion ? { duration: 0 } : { duration: 0.15 }}
          >
            <SettingsHeader
              on_close={handle_back}
              title={t("settings.title")}
            />

            <div className="flex-1 overflow-y-auto pb-12">
              <MobileSettingsSearch
                dev_mode_enabled={dev_mode_enabled}
                has_devices={has_devices}
                is_family_plan={is_family_plan}
                query={search_query}
                on_query_change={set_search_query}
                on_select={open_search_hit}
              />
              {!is_searching && (
                <>
                  <div className="px-4 pt-3 pb-1">
                    <div className="settings_mobile_list">
                      <div className="flex items-center gap-3 px-4 py-3">
                        <button
                          className="flex min-w-0 flex-1 items-center gap-3 text-start active:opacity-80"
                          type="button"
                          onClick={() => open_section("account")}
                        >
                          <span
                            className={
                              is_paid_plan
                                ? "plan_ring"
                                : "inline-flex leading-none"
                            }
                          >
                            <ProfileAvatar
                              email={user?.email ?? ""}
                              image_url={user?.profile_picture}
                              name={user?.display_name ?? ""}
                              profile_color={
                                user?.profile_color || preferences.profile_color
                              }
                              size="lg"
                            />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[16px] font-semibold text-[var(--text-primary)]">
                              {user?.display_name ?? user?.username ?? ""}
                            </p>
                            <p className="truncate text-[13px] text-[var(--text-muted)]">
                              {primary_identity.email || (user?.email ?? "")}
                            </p>
                            {primary_identity.is_custom && user?.email && (
                              <p className="truncate text-[12px] text-[var(--text-muted)]">
                                {t("common.signs_in_as", { email: user.email })}
                              </p>
                            )}
                          </div>
                          {is_paid_plan && (
                            <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                          )}
                        </button>
                        {limits && !is_paid_plan && (
                          <button
                            className="aster_btn_depth shrink-0 rounded-xl px-4 py-2 text-[13px] font-semibold text-[var(--accent-fg,#ffffff)]"
                            type="button"
                            onClick={() => open_section("billing")}
                          >
                            {t("common.upgrade")}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {MOBILE_SETTINGS_LAYOUT.map((group) => (
                    <SettingsPageRows
                      key={group.id}
                      rows={group.rows}
                      title={group.title && t(group.title)}
                      on_open={open_section}
                    />
                  ))}

                  <div className="px-4 pt-4 pb-2">
                    <motion.button
                      className="aster_btn_depth_destructive flex w-full items-center justify-center gap-2.5 rounded-2xl px-4 py-3.5 text-white active:opacity-90"
                      type="button"
                      onClick={handle_logout}
                    >
                      <ArrowRightStartOnRectangleIcon className="h-5 w-5 shrink-0" />
                      <span className="text-[16px] font-semibold">
                        {t("auth.sign_out")}
                      </span>
                    </motion.button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default MobileSettingsPage;
