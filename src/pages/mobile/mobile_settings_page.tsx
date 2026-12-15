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

import {
  ChevronRightIcon,
  ShieldCheckIcon,
  InformationCircleIcon,
  KeyIcon,
  DocumentTextIcon,
  SwatchIcon,
  EyeIcon,
  BellIcon,
  CreditCardIcon,
  ArrowRightStartOnRectangleIcon,
  ArrowDownTrayIcon,
  PencilSquareIcon,
  AdjustmentsHorizontalIcon,
  FunnelIcon,
  ChatBubbleBottomCenterTextIcon,
  ServerStackIcon,
  ComputerDesktopIcon,
  UserGroupIcon,
  BoltIcon,
  CodeBracketIcon,
  HomeModernIcon,
  SignalIcon,
  FolderIcon,
  GlobeAltIcon,
  CircleStackIcon,
  ArrowsRightLeftIcon,
} from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  useState,
  useCallback,
  useEffect,
  useRef,
  Suspense,
  type ReactNode,
} from "react";

import {
  SettingsGroup,
  SettingsHeader,
  SettingsAnimatedSection,
} from "./settings/shared";
import {
  resolve_mobile_section,
  resolve_mobile_section_tab,
  type SenderFiltersTab,
} from "./settings/section_routing";
import { AccountSection } from "./settings/account_section";
import { AppearanceSection } from "./settings/appearance_section";
import { AccessibilitySection } from "./settings/accessibility_section";
import { SecuritySection } from "./settings/security_section";
import { EncryptionSection } from "./settings/encryption_section";
import { AliasesSection } from "./settings/aliases_section";
import { NotificationsSection } from "./settings/notifications_section";
import { BehaviorSection } from "./settings/behavior_section";
import { SignaturesSection } from "./settings/signatures_section";
import { TemplatesSection } from "./settings/templates_section";
import { ImportSection } from "./settings/import_section";
import { ExternalAccountsSection } from "./settings/external_accounts_section";
import { SenderFiltersSection } from "./settings/sender_filters_section";
import { FeedbackSection } from "./settings/feedback_section";
import { AboutSection } from "./settings/about_section";
import { TrustedDevicesSection } from "./settings/trusted_devices_section";
import { GhostAliasesSection } from "./settings/ghost_aliases_section";
import { ReferralSection } from "./settings/referral_section";
import { MailRulesSection } from "./settings/mail_rules_section";
import { DeveloperSection } from "./settings/developer_section";
import { FamilySection } from "./settings/family_section";
import { ConnectionSection } from "./settings/connection_section";
import { AliasDirectoriesSection } from "./settings/alias_directories_section";
import {
  MobileSettingsSearch,
  is_settings_search_active,
} from "./settings/mobile_settings_search";
import { SettingsSaveIndicatorInline } from "@/components/settings/settings_save_indicator";
import { format_bytes } from "@/lib/utils";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { Spinner } from "@/components/ui/spinner";
import { use_should_reduce_motion } from "@/provider";
import { use_mail_stats } from "@/hooks/use_mail_stats";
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
import { lazy_with_retry } from "@/utils/lazy_with_retry";
import {
  highlight_settings_target,
  start_scroll_seek,
} from "@/components/settings/settings_scroll_target";
import { AliasAtIcon, GhostMaskIcon } from "@/components/icons/alias_icons";

const StorageSection = lazy_with_retry(() =>
  import("./settings/storage_section").then((m) => ({
    default: m.StorageSection,
  })),
);
const DomainsSection = lazy_with_retry(() =>
  import("./settings/domains_section").then((m) => ({
    default: m.DomainsSection,
  })),
);
const BridgeSection = lazy_with_retry(() =>
  import("./settings/bridge_section").then((m) => ({
    default: m.BridgeSection,
  })),
);

const BillingSection = lazy_with_retry(() =>
  import("./settings/billing_section").then((m) => ({
    default: m.BillingSection,
  })),
);

const SECTION_WAIT_INTERVAL_MS = 100;
const SECTION_WAIT_ATTEMPTS = 40;

function SectionFallback() {
  return (
    <div className="flex h-full min-h-0 w-full flex-1 items-center justify-center">
      <Spinner className="h-6 w-6 text-txt-tertiary" size="lg" />
    </div>
  );
}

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
  const { stats } = use_mail_stats();
  const { preferences } = use_preferences();
  const { limits } = use_plan_limits();
  const is_paid_plan = !!limits && limits.plan_code !== "free";
  const reduce_motion = use_should_reduce_motion();
  const [section, set_section] = useState<SettingsSection | null>(null);
  const [section_tab, set_section_tab] = useState<SenderFiltersTab | null>(
    null,
  );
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
  const is_searching = is_settings_search_active(search_query);

  useEffect(() => {
    let cancelled = false;

    list_devices().then((res) => {
      if (cancelled) return;

      if (res.error) {
        set_has_devices(true);

        return;
      }

      set_has_devices(
        (res.data?.devices ?? []).filter((d) => d.device_type !== "bridge")
          .length > 0,
      );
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
    set_section_tab(resolve_mobile_section_tab(s));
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
      open_section(initial_section as SettingsSection);
    }
  }, []);

  const open_search_hit = useCallback(
    (hit: SettingsSearchHit, target: SettingsSection) => {
      set_search_query("");
      set_scroll_request(hit.label);
      open_section(
        resolve_mobile_section_tab(hit.entry.section)
          ? (hit.entry.section as SettingsSection)
          : target,
      );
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
        target.scrollIntoView({
          block: "center",
          behavior: reduce_motion ? "auto" : "smooth",
        });
        highlight_settings_target(target);
      });
    }, SECTION_WAIT_INTERVAL_MS);

    return () => {
      clearInterval(timer);
      cancel_seek?.();
    };
  }, [section, scroll_request, reduce_motion]);

  const navigate_section = useCallback((s: SettingsSection) => {
    section_ref.current = s;
    set_section(s);
    window.history.replaceState({ settings_section: s }, "");
  }, []);

  const close_section = useCallback(() => {
    section_ref.current = null;
    set_section(null);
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
      const { section: requested } = read_settings_navigation(
        (e as CustomEvent<unknown>).detail,
      );

      if (requested) open_section(requested as SettingsSection);
    };

    window.addEventListener("navigate-settings", handler);

    return () => window.removeEventListener("navigate-settings", handler);
  }, [open_section]);

  useEffect(() => {
    const handle_popstate = () => {
      if (section_ref.current) {
        section_ref.current = null;
        set_section(null);
      }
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

  const section_map: Record<SettingsSection, ReactNode> = {
    account: <AccountSection on_back={close_section} on_close={handle_back} />,
    appearance: (
      <AppearanceSection on_back={close_section} on_close={handle_back} />
    ),
    accessibility: (
      <AccessibilitySection on_back={close_section} on_close={handle_back} />
    ),
    security: (
      <SecuritySection
        on_back={close_section}
        on_close={handle_back}
        on_navigate_section={navigate_section}
      />
    ),
    encryption: (
      <EncryptionSection on_back={close_section} on_close={handle_back} />
    ),
    trusted_devices: (
      <TrustedDevicesSection on_back={close_section} on_close={handle_back} />
    ),
    aliases: <AliasesSection on_back={close_section} on_close={handle_back} />,
    ghost_aliases: (
      <GhostAliasesSection on_back={close_section} on_close={handle_back} />
    ),
    referral: (
      <ReferralSection on_back={close_section} on_close={handle_back} />
    ),
    mail_rules: (
      <MailRulesSection on_back={close_section} on_close={handle_back} />
    ),
    developer: (
      <DeveloperSection on_back={close_section} on_close={handle_back} />
    ),
    billing: (
      <Suspense fallback={<SectionFallback />}>
        <BillingSection on_back={close_section} on_close={handle_back} />
      </Suspense>
    ),
    notifications: (
      <NotificationsSection on_back={close_section} on_close={handle_back} />
    ),
    behavior: (
      <BehaviorSection on_back={close_section} on_close={handle_back} />
    ),
    signatures: (
      <SignaturesSection on_back={close_section} on_close={handle_back} />
    ),
    templates: (
      <TemplatesSection on_back={close_section} on_close={handle_back} />
    ),
    import: <ImportSection on_back={close_section} on_close={handle_back} />,
    external_accounts: (
      <ExternalAccountsSection on_back={close_section} on_close={handle_back} />
    ),
    sender_filters: (
      <SenderFiltersSection
        key={section_tab ?? "default"}
        initial_tab={section_tab}
        on_back={close_section}
        on_close={handle_back}
      />
    ),
    family: <FamilySection on_back={close_section} on_close={handle_back} />,
    connection: (
      <ConnectionSection on_back={close_section} on_close={handle_back} />
    ),
    bridge: (
      <Suspense fallback={<SectionFallback />}>
        <BridgeSection on_back={close_section} on_close={handle_back} />
      </Suspense>
    ),
    storage: (
      <Suspense fallback={<SectionFallback />}>
        <StorageSection on_back={close_section} on_close={handle_back} />
      </Suspense>
    ),
    domains: (
      <Suspense fallback={<SectionFallback />}>
        <DomainsSection on_back={close_section} on_close={handle_back} />
      </Suspense>
    ),
    alias_directories: (
      <AliasDirectoriesSection on_back={close_section} on_close={handle_back} />
    ),
    feedback: (
      <FeedbackSection on_back={close_section} on_close={handle_back} />
    ),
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
            {section_map[section]}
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
                    <button
                      className="flex w-full items-center gap-3.5 rounded-xl bg-[var(--mobile-bg-card)] px-4 py-3.5 text-start active:opacity-80"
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
                          size="xl"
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
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>

                    <div className="mt-2.5 rounded-xl bg-[var(--mobile-bg-card)] px-3.5 py-3">
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-[var(--mobile-text-secondary)]">
                          {format_bytes(stats.storage_used_bytes)}
                        </span>
                        <span className="text-[var(--mobile-text-muted)]">
                          {stats.storage_total_bytes > 0
                            ? format_bytes(stats.storage_total_bytes)
                            : "---"}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--mobile-bg-card-hover)]">
                        <div
                          className="h-full rounded-full bg-[var(--mobile-accent)] transition-all"
                          style={{
                            width: `${stats.storage_total_bytes > 0 ? Math.min(Math.round((stats.storage_used_bytes / stats.storage_total_bytes) * 100), 100) : 0}%`,
                          }}
                        />
                      </div>
                      <button
                        className="mt-2.5 w-full rounded-xl py-2 text-[13px] font-semibold text-[var(--accent-fg,#ffffff)]"
                        style={{
                          background:
                            "linear-gradient(180deg, var(--accent-mix-w80, #629bf8) 0%, var(--accent-color) 50%, var(--accent-mix-b80, #2f68c5) 100%)",
                          boxShadow:
                            "0 2px 4px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.15)",
                        }}
                        type="button"
                        onClick={() => open_section("billing")}
                      >
                        {t("common.upgrade")}
                      </button>
                    </div>
                  </div>

                  <SettingsGroup title={t("settings.general")}>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("appearance")}
                    >
                      <SwatchIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.appearance")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("accessibility")}
                    >
                      <EyeIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.accessibility")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                  </SettingsGroup>

                  <SettingsGroup title={t("settings.security")}>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("security")}
                    >
                      <ShieldCheckIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.security")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("encryption")}
                    >
                      <KeyIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.encryption")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("trusted_devices")}
                    >
                      <ComputerDesktopIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.trusted_devices")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                  </SettingsGroup>

                  <SettingsGroup title={t("settings.aliases_and_domains")}>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("aliases")}
                    >
                      <AliasAtIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.alias_tab_aliases")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("domains")}
                    >
                      <GlobeAltIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.alias_tab_domains")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("ghost_aliases")}
                    >
                      <GhostMaskIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.ghost_aliases")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("alias_directories")}
                    >
                      <FolderIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.alias_directories_title")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                  </SettingsGroup>

                  <SettingsGroup title={t("settings.billing")}>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("storage")}
                    >
                      <CircleStackIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.storage")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("billing")}
                    >
                      <CreditCardIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.billing")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("referral")}
                    >
                      <UserGroupIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.invite_friends")}
                      </span>
                      {referral_hint && (
                        <span className="shrink-0 text-[13px] tabular-nums text-[var(--text-muted)]">
                          {referral_hint}
                        </span>
                      )}
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    {is_family_plan && (
                      <button
                        className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                        type="button"
                        onClick={() => open_section("family")}
                      >
                        <HomeModernIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                        <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                          {t("settings.family_plan_title")}
                        </span>
                        <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                      </button>
                    )}
                  </SettingsGroup>

                  <SettingsGroup title={t("settings.mail_section")}>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("notifications")}
                    >
                      <BellIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.notifications")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("behavior")}
                    >
                      <AdjustmentsHorizontalIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.behavior")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("signatures")}
                    >
                      <PencilSquareIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.signature")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("templates")}
                    >
                      <DocumentTextIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.templates")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("sender_filters")}
                    >
                      <FunnelIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.mail_management")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("mail_rules")}
                    >
                      <BoltIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("mail_rules.title")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                  </SettingsGroup>

                  <SettingsGroup title={t("settings.advanced")}>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("import")}
                    >
                      <ArrowDownTrayIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("common.import")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("external_accounts")}
                    >
                      <ServerStackIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.external_accounts")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("connection")}
                    >
                      <SignalIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t(
                          "settings.connection.title" as Parameters<
                            typeof t
                          >[0],
                        )}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("bridge")}
                    >
                      <ArrowsRightLeftIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.bridge")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("about")}
                    >
                      <InformationCircleIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.about")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    <button
                      className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                      type="button"
                      onClick={() => open_section("feedback")}
                    >
                      <ChatBubbleBottomCenterTextIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                      <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                        {t("settings.feedback")}
                      </span>
                      <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                    </button>
                    {dev_mode_enabled && (
                      <button
                        className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
                        type="button"
                        onClick={() => open_section("developer")}
                      >
                        <CodeBracketIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                        <span className="min-w-0 flex-1 text-[15px] text-[var(--text-primary)]">
                          {t("settings.developer")}
                        </span>
                        <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
                      </button>
                    )}
                  </SettingsGroup>

                  <div className="px-4 pt-4 pb-2">
                    <motion.button
                      className="flex w-full items-center justify-center gap-2.5 rounded-2xl px-4 py-3.5 text-white active:opacity-90"
                      style={{
                        background:
                          "linear-gradient(180deg, #ef4444 0%, #dc2626 100%)",
                        boxShadow:
                          "0 2px 4px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.15)",
                      }}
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
