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
import type { ComponentType, SVGProps } from "react";

import { Suspense, useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeftIcon,
  ArrowUturnLeftIcon,
  ChevronRightIcon,
  Cog6ToothIcon,
  GlobeAltIcon,
  ServerStackIcon,
  TableCellsIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Button, IslandEmpty } from "@aster/ui";

import { TopBar } from "@/components/layout/top_bar";
import { DomainPurchaseFlow } from "@/components/settings/aliases/domain_purchase_flow/flow";
import {
  PurchasedDnsPanel,
  PurchasedDomainSettingsPanel,
} from "@/components/settings/aliases/purchased_domain_panels";
import {
  type ManageTab,
  ManageSkeleton,
  PurchasedDomainManage,
  default_manage_tab,
  manage_summary,
  use_domain_order,
} from "@/components/settings/aliases/purchased_domain_manage";
import { DomainsSection } from "@/components/settings/domains_section";
import {
  SETTINGS_ASIDE_CLASS,
  SETTINGS_ASIDE_FILL_CLASS,
  SETTINGS_BACK_BUTTON_CLASS,
  SETTINGS_BACK_ICON_CLASS,
  SETTINGS_BACK_WRAP_CLASS,
  SETTINGS_BREADCRUMB_LINK_CLASS,
  SETTINGS_CARD_CLASS,
  SETTINGS_CARD_HEADER_CLASS,
  SETTINGS_CARD_HEADER_LEAD_CLASS,
  SETTINGS_CARD_HEADER_TRAIL_CLASS,
  SETTINGS_CARD_RADIUS_CLASS,
  SETTINGS_CARD_TITLE_CLASS,
  SETTINGS_COLUMN_CLASS,
  SETTINGS_CONTENT_WRAP_CLASS,
  SETTINGS_CONTENT_WRAP_PADDING_CLASS,
  SETTINGS_CRUMB_CHEVRON_CLASS,
  SETTINGS_CRUMBS_CLASS,
  SETTINGS_MOBILE_NAV_CLASS,
  SETTINGS_MOBILE_NAV_ICON_CLASS,
  SETTINGS_MOBILE_NAV_ITEM_CLASS,
  SETTINGS_NAV_CLASS,
  SETTINGS_NAV_GROUP_LABEL_CLASS,
  SETTINGS_NAV_ICON_CLASS,
  SETTINGS_PAGE_HEADER_CLASS,
  SETTINGS_PAGE_TITLE_CLASS,
  SETTINGS_SCROLL_CLASS,
  SETTINGS_SCROLL_PADDING_CLASS,
  SETTINGS_SCROLL_STYLE,
  SETTINGS_SHELL_ROOT_CLASS,
  settings_nav_item_class,
  settings_nav_item_color,
} from "@/components/settings/settings_shell_parts";
import { request_settings_target } from "@/components/settings/settings_content_helpers";
import { use_preferences_optional } from "@/contexts/preferences_context/provider";
import { use_i18n } from "@/lib/i18n/context";
import {
  set_pending_compose,
  type pending_compose_detail,
} from "@/lib/pending_compose";
import { set_pending_settings_anchor } from "@/lib/settings_anchor";
import { read_settings_navigation } from "@/lib/settings_links";
import { lazy_with_retry } from "@/utils/lazy_with_retry";

const KeyboardShortcutsModal = lazy_with_retry(() =>
  import("@/components/modals/keyboard_shortcuts_modal").then((m) => ({
    default: m.KeyboardShortcutsModal,
  })),
);

export const DOMAINS_PAGE_PATH = "/domains";

export const DOMAINS_MANAGE_PATH = "/domains/manage";

export const DOMAINS_DNS_PATH = "/domains/dns";

export const DOMAINS_SETTINGS_PATH = "/domains/settings";

export function domain_manage_path(order_id: string, tab?: ManageTab): string {
  const base = `${DOMAINS_MANAGE_PATH}/${encodeURIComponent(order_id)}`;

  return tab ? `${base}?tab=${tab}` : base;
}

function read_manage_order_id(pathname: string): string | null {
  const prefix = `${DOMAINS_MANAGE_PATH}/`;

  if (!pathname.startsWith(prefix)) return null;
  const rest = pathname.slice(prefix.length).split("/")[0];

  return rest ? decodeURIComponent(rest) : null;
}

function read_tab(value: string | null): ManageTab | null {
  return value === "dns" || value === "registration" ? value : null;
}

const DOMAINS_PATHS = [
  DOMAINS_PAGE_PATH,
  DOMAINS_MANAGE_PATH,
  DOMAINS_DNS_PATH,
  DOMAINS_SETTINGS_PATH,
];

export type domains_page_state = {
  domain_purchase_pushed?: boolean;
  open_create_address?: boolean;
} & Record<string, unknown>;

type domains_nav_item = {
  path: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

type domains_nav_group = {
  label: string;
  items: domains_nav_item[];
};

export default function DomainsPage() {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const location = useLocation();
  const preferences = use_preferences_optional()?.preferences;
  const params = new URLSearchParams(location.search);
  const order_id = params.get("domain_order");
  const query = params.get("q");
  const state = (location.state ?? null) as domains_page_state | null;
  const manage_order_id = read_manage_order_id(location.pathname);
  const active_path = manage_order_id
    ? DOMAINS_MANAGE_PATH
    : (DOMAINS_PATHS.find((path) => path === location.pathname) ??
      DOMAINS_PAGE_PATH);
  const [show_mobile_nav, set_show_mobile_nav] = useState(false);
  const [shortcuts_open, set_shortcuts_open] = useState(false);
  const [shortcuts_mounted, set_shortcuts_mounted] = useState(false);
  const sidebar_width = Math.min(
    360,
    Math.max(200, preferences?.sidebar_width ?? 256),
  );
  const product_label = t("settings.domain_purchase_nav_group");

  useEffect(() => {
    set_show_mobile_nav(false);
  }, [location.pathname]);

  useEffect(() => {
    const handle_navigate = (event: Event) => {
      const { section: requested, anchor } = read_settings_navigation(
        (event as CustomEvent<unknown>).detail,
      );
      const section = request_settings_target(requested);

      if (anchor) set_pending_settings_anchor(anchor);
      navigate(section ? `/settings/${section}` : "/settings");
    };

    const handle_compose = (event: Event) => {
      set_pending_compose(
        (event as CustomEvent).detail as pending_compose_detail,
      );
      navigate("/");
    };

    window.addEventListener("navigate-settings", handle_navigate);
    window.addEventListener("aster:open-compose-prefilled", handle_compose);

    return () => {
      window.removeEventListener("navigate-settings", handle_navigate);
      window.removeEventListener(
        "aster:open-compose-prefilled",
        handle_compose,
      );
    };
  }, [navigate]);

  const close = () => {
    if (state?.domain_purchase_pushed) {
      navigate(-1);

      return;
    }
    navigate("/", { replace: true });
  };

  const open_shortcuts = () => {
    set_shortcuts_mounted(true);
    set_shortcuts_open(true);
  };

  const go_buy = () => navigate(DOMAINS_PAGE_PATH);

  const nav_groups: domains_nav_group[] = [
    {
      label: product_label,
      items: [
        {
          path: DOMAINS_PAGE_PATH,
          label: t("settings.domain_purchase_title"),
          icon: GlobeAltIcon,
        },
        {
          path: DOMAINS_MANAGE_PATH,
          label: t("settings.domain_purchase_my_domains"),
          icon: ServerStackIcon,
        },
        {
          path: DOMAINS_DNS_PATH,
          label: t("settings.domain_purchase_nav_dns"),
          icon: TableCellsIcon,
        },
      ],
    },
    {
      label: t("settings.general"),
      items: [
        {
          path: DOMAINS_SETTINGS_PATH,
          label: t("settings.title"),
          icon: Cog6ToothIcon,
        },
      ],
    },
  ];
  const nav_items = nav_groups.flatMap((group) => group.items);
  const active_item =
    nav_items.find((item) => item.path === active_path) ?? nav_items[0];

  return (
    <div
      className="h-screen w-full flex flex-col overflow-clip"
      data-testid="domain-purchase-page"
      style={{ height: "100dvh", backgroundColor: "var(--bg-secondary)" }}
    >
      <TopBar
        hide_search
        is_settings_view
        on_brand_click={go_buy}
        on_mobile_menu_toggle={() => set_show_mobile_nav((open) => !open)}
        on_settings_click={() => navigate("/settings")}
        on_shortcuts_click={open_shortcuts}
        product="domains"
      />

      <div className="relative flex min-h-0 flex-1 transition-colors duration-200 overflow-clip">
        <div className={SETTINGS_SHELL_ROOT_CLASS}>
          <aside
            className={`${SETTINGS_ASIDE_CLASS} ${SETTINGS_ASIDE_FILL_CLASS}`}
            style={{
              width: sidebar_width,
              minWidth: sidebar_width,
              maxWidth: sidebar_width,
            }}
          >
            <div className={SETTINGS_BACK_WRAP_CLASS}>
              <Button
                className={SETTINGS_BACK_BUTTON_CLASS}
                variant="depth"
                onClick={() => navigate("/")}
              >
                <ArrowLeftIcon className={SETTINGS_BACK_ICON_CLASS} />
                <span className="truncate">{t("common.back_to_inbox")}</span>
              </Button>
            </div>
            <nav
              aria-label={product_label}
              className={`${SETTINGS_NAV_CLASS} pt-2`}
            >
              {nav_groups.map((group, index) => (
                <div key={group.label} className={index === 0 ? "" : "mt-5"}>
                  <div className={SETTINGS_NAV_GROUP_LABEL_CLASS}>
                    {group.label}
                  </div>
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const is_selected = item.path === active_path;

                      return (
                        <Link
                          key={item.path}
                          aria-current={is_selected ? "page" : undefined}
                          className={settings_nav_item_class(is_selected)}
                          style={{
                            color: settings_nav_item_color(is_selected),
                            backgroundColor: is_selected
                              ? "var(--aster-selected)"
                              : undefined,
                          }}
                          to={item.path}
                        >
                          <item.icon
                            className={SETTINGS_NAV_ICON_CLASS}
                            style={{ transform: "translateZ(0)" }}
                          />
                          <span className="truncate">{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </aside>

          <div
            className={`${SETTINGS_CONTENT_WRAP_CLASS} ${SETTINGS_CONTENT_WRAP_PADDING_CLASS}`}
          >
            <div
              className={`${SETTINGS_CARD_CLASS} ${SETTINGS_CARD_RADIUS_CLASS}`}
              id="main-content"
              role="main"
              tabIndex={-1}
            >
              <div className={SETTINGS_CARD_HEADER_CLASS}>
                <div className={SETTINGS_CARD_HEADER_LEAD_CLASS}>
                  {!show_mobile_nav && (
                    <span className="md:hidden -ms-1.5 inline-flex">
                      <Button
                        aria-label={t("common.back")}
                        size="icon"
                        variant="ghost"
                        onClick={() => set_show_mobile_nav(true)}
                      >
                        <ArrowUturnLeftIcon className="w-5 h-5 rtl:-scale-x-100" />
                      </Button>
                    </span>
                  )}
                  <h2 className={SETTINGS_CARD_TITLE_CLASS}>
                    <span className="hidden md:inline">{product_label}</span>
                    <span className="md:hidden">
                      {show_mobile_nav ? product_label : active_item.label}
                    </span>
                  </h2>
                </div>
                <div className={SETTINGS_CARD_HEADER_TRAIL_CLASS}>
                  <Button
                    aria-label={t("common.close")}
                    size="icon"
                    variant="ghost"
                    onClick={close}
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {show_mobile_nav && (
                <div className={SETTINGS_MOBILE_NAV_CLASS}>
                  {nav_items.map((item) => (
                    <Link
                      key={item.path}
                      aria-current={
                        item.path === active_path ? "page" : undefined
                      }
                      className={SETTINGS_MOBILE_NAV_ITEM_CLASS}
                      to={item.path}
                      onClick={() => set_show_mobile_nav(false)}
                    >
                      <item.icon className={SETTINGS_MOBILE_NAV_ICON_CLASS} />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              )}

              <div
                className={`@container ${SETTINGS_SCROLL_PADDING_CLASS} ${SETTINGS_SCROLL_CLASS} ${show_mobile_nav ? "hidden md:flex" : "flex"}`}
                style={SETTINGS_SCROLL_STYLE}
              >
                <div
                  key={manage_order_id ?? active_path}
                  className={SETTINGS_COLUMN_CLASS}
                >
                  {manage_order_id ? (
                    <DomainManageScreen
                      order_id={manage_order_id}
                      product_label={product_label}
                      section_label={active_item.label}
                    />
                  ) : (
                    <>
                      <div className={SETTINGS_PAGE_HEADER_CLASS}>
                        <nav
                          aria-label={product_label}
                          className={SETTINGS_CRUMBS_CLASS}
                        >
                          <Link
                            className={SETTINGS_BREADCRUMB_LINK_CLASS}
                            to={DOMAINS_PAGE_PATH}
                          >
                            {product_label}
                          </Link>
                          <ChevronRightIcon
                            className={SETTINGS_CRUMB_CHEVRON_CLASS}
                          />
                          <span
                            aria-current="page"
                            className="text-txt-secondary"
                          >
                            {active_item.label}
                          </span>
                        </nav>
                        <h1 className={SETTINGS_PAGE_TITLE_CLASS}>
                          {active_item.label}
                        </h1>
                      </div>
                      {active_path === DOMAINS_MANAGE_PATH ? (
                        <DomainsSection />
                      ) : active_path === DOMAINS_DNS_PATH ? (
                        <PurchasedDnsPanel on_buy={go_buy} />
                      ) : active_path === DOMAINS_SETTINGS_PATH ? (
                        <PurchasedDomainSettingsPanel on_buy={go_buy} />
                      ) : (
                        <DomainPurchaseFlow
                          key={order_id ?? "search"}
                          hide_hero
                          initial_order_id={order_id}
                          initial_query={query}
                          on_create_address={() =>
                            navigate(DOMAINS_MANAGE_PATH, {
                              state: { open_create_address: true },
                            })
                          }
                          on_done={() =>
                            navigate(DOMAINS_MANAGE_PATH, { replace: true })
                          }
                          on_manage={(id, tab) =>
                            navigate(domain_manage_path(id, tab))
                          }
                          on_purchased={() => {}}
                        />
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {shortcuts_mounted && (
        <Suspense fallback={null}>
          <KeyboardShortcutsModal
            is_open={shortcuts_open}
            on_close={() => set_shortcuts_open(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

function DomainManageScreen({
  order_id,
  product_label,
  section_label,
}: {
  order_id: string;
  product_label: string;
  section_label: string;
}) {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const location = useLocation();
  const { order, set_order, status, refresh } = use_domain_order(order_id);
  const requested_tab = read_tab(
    new URLSearchParams(location.search).get("tab"),
  );
  const tab = requested_tab ?? (order ? default_manage_tab(order) : "dns");
  const set_tab = useCallback(
    (next: ManageTab) => {
      navigate(domain_manage_path(order_id, next), {
        replace: true,
        state: location.state,
      });
    },
    [navigate, order_id, location.state],
  );
  const title = order?.domain ?? (status === "missing" ? section_label : "");

  return (
    <>
      <div className="mb-7">
        <nav
          aria-label={product_label}
          className={`max-md:!hidden ${SETTINGS_CRUMBS_CLASS}`}
          data-testid="domain-manage-crumbs"
        >
          <Link
            className={SETTINGS_BREADCRUMB_LINK_CLASS}
            to={DOMAINS_PAGE_PATH}
          >
            {product_label}
          </Link>
          <ChevronRightIcon className={SETTINGS_CRUMB_CHEVRON_CLASS} />
          <Link
            className={SETTINGS_BREADCRUMB_LINK_CLASS}
            to={DOMAINS_MANAGE_PATH}
          >
            {section_label}
          </Link>
          <ChevronRightIcon className={SETTINGS_CRUMB_CHEVRON_CLASS} />
          <span aria-current="page" className="truncate text-txt-secondary">
            {title}
          </span>
        </nav>
        <h1
          className={`break-all ${SETTINGS_PAGE_TITLE_CLASS}`}
          data-testid="domain-manage-title"
        >
          {title}
        </h1>
        {order && (
          <p className="mt-1.5 text-[14px] leading-relaxed text-txt-muted">
            {manage_summary(order, t)}
          </p>
        )}
      </div>
      {status === "loading" ? (
        <ManageSkeleton />
      ) : !order ? (
        <IslandEmpty
          action={
            <Button
              variant="secondary"
              onClick={() => navigate(DOMAINS_MANAGE_PATH)}
            >
              {t("settings.domain_manage_back_to_list")}
            </Button>
          }
          description={t("settings.domain_manage_missing_desc")}
          icon={<GlobeAltIcon />}
          title={t("settings.domain_manage_missing_title")}
        />
      ) : (
        <PurchasedDomainManage
          on_order_change={set_order}
          on_refresh={refresh}
          on_tab_change={set_tab}
          order={order}
          tab={tab}
        />
      )}
    </>
  );
}
