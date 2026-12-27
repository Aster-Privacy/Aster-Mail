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

import { GlobeAltIcon as GlobeOutlineIcon } from "@heroicons/react/20/solid";
import { HeadingUsage } from "@/components/settings/heading_usage";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  PlusIcon,
  GlobeAltIcon,
  ShoppingBagIcon,
  MagnifyingGlassIcon,
  ChevronRightIcon,
} from "@/components/icons/theme_icons";
import {
  Button,
  Input,
  Island,
  IslandEmpty,
  IslandSection,
  IslandSections,
  PillButton,
  Skeleton,
} from "@aster/ui";

import { show_toast } from "@/components/toast/simple_toast";
import { show_plan_limit_upgrade } from "@/stores/upgrade_store";
import { DomainsWordmark } from "@/components/settings/aliases/domain_purchase_flow/domains_wordmark";
import { use_i18n } from "@/lib/i18n/context";
import { cancel_domain_order, type DomainOrder } from "@/services/api/domains";
import { FLOATING_ROW_CLASS } from "@/components/settings/aliases/domain_purchase_flow/shared";
import {
  fetch_domain_orders,
  read_domain_orders_cache,
} from "@/components/settings/aliases/domain_orders_cache";
import { ButtonSpinner } from "@/components/ui/spinner";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { InfoPopover } from "@/components/ui/info_popover";
import { use_aliases } from "@/components/settings/hooks/use_aliases";
import { CreateAliasModal } from "@/components/settings/aliases/alias_form";
import { DomainSetupWizard } from "@/components/settings/aliases/domain_setup_wizard";
import { DomainPurchasePage } from "@/components/settings/aliases/domain_purchase_flow/page";
import { DomainCardV2 } from "@/components/settings/aliases/domain_card_v2";
import { DomainDeleteModal } from "@/components/settings/aliases/domain_delete_modal";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { ignore_error } from "@/lib/ignore_error";
import { format_registry_day } from "@/components/settings/aliases/registry_date";

export const BUY_DOMAIN_PATH = "/domains";

const PURCHASE_FLAG_KEY = "alias_domains_purchase_open";

function take_purchase_flag(): boolean {
  try {
    const set = sessionStorage.getItem(PURCHASE_FLAG_KEY) === "1";

    if (set) sessionStorage.removeItem(PURCHASE_FLAG_KEY);

    return set;
  } catch {
    return false;
  }
}

type purchase_route_state = {
  domain_purchase_pushed?: boolean;
  open_create_address?: boolean;
  open_domain_setup?: string;
} & Record<string, unknown>;

function is_listed_order(order: DomainOrder): boolean {
  return (
    order.order_type === "registration" &&
    !["expired", "refunded", "failed"].includes(order.status)
  );
}

export function DomainsSection({
  use_route = true,
}: { use_route?: boolean } = {}) {
  const { t } = use_i18n();
  const hook = use_aliases();
  const location = useLocation();
  const navigate = useNavigate();
  const route_state = (location.state ?? null) as purchase_route_state | null;
  const route_location_ref = useRef(location);

  route_location_ref.current = location;

  const [purchase_open_state, set_purchase_open_state] = useState(() => {
    if (use_route) return false;
    try {
      return sessionStorage.getItem(PURCHASE_FLAG_KEY) === "1";
    } catch {
      return false;
    }
  });
  const purchase_open = use_route ? false : purchase_open_state;
  const open_purchase_route = (search: string, replace: boolean) => {
    navigate(`${BUY_DOMAIN_PATH}${search}`, {
      replace,
      state: replace ? null : { domain_purchase_pushed: true },
    });
  };
  const purchase_search = (params: Record<string, string | null>) => {
    const search = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value) search.set(key, value);
    });
    const text = search.toString();

    return text ? `?${text}` : "";
  };
  const set_purchase_open = (open: boolean) => {
    if (use_route) {
      try {
        sessionStorage.removeItem(PURCHASE_FLAG_KEY);
      } catch (caught) {
        ignore_error(
          "components/settings/domains_section:clear_purchase_flag",
          caught,
        );
      }
      if (open) open_purchase_route("", false);

      return;
    }
    set_purchase_open_state(open);
    try {
      if (open) {
        sessionStorage.setItem(PURCHASE_FLAG_KEY, "1");
      } else {
        sessionStorage.removeItem(PURCHASE_FLAG_KEY);
      }
    } catch (caught) {
      ignore_error(
        "components/settings/domains_section:set_purchase_open",
        caught,
      );
    }
  };
  const [purchase_order_id, set_purchase_order_id] = useState<string | null>(
    null,
  );
  const [purchase_initial_query, set_purchase_initial_query] = useState<
    string | null
  >(null);
  const clear_purchase_url_param = () => {
    try {
      const url = new URL(window.location.href);

      if (url.searchParams.has("domain_order")) {
        url.searchParams.delete("domain_order");
        window.history.replaceState({}, "", url.toString());
      }
    } catch (caught) {
      ignore_error(
        "components/settings/domains_section:clear_purchase_url_param",
        caught,
      );
    }
  };
  const close_purchase = () => {
    set_purchase_order_id(null);
    set_purchase_initial_query(null);
    if (use_route) {
      set_purchase_open(false);

      return;
    }
    set_purchase_open(false);
    clear_purchase_url_param();
  };
  const [search_query, set_search_query] = useState("");
  const [purchased_orders, set_purchased_orders] = useState<DomainOrder[]>(
    () => read_domain_orders_cache()?.filter(is_listed_order) ?? [],
  );
  const [purchased_loaded, set_purchased_loaded] = useState(
    () => read_domain_orders_cache() !== null,
  );
  const [purchased_load_failed, set_purchased_load_failed] = useState(false);
  const [purchased_reload, set_purchased_reload] = useState(0);
  const [cancelling_order_id, set_cancelling_order_id] = useState<
    string | null
  >(null);
  const [pending_cancel_order_id, set_pending_cancel_order_id] = useState<
    string | null
  >(null);
  const open_manage = (order_id: string) =>
    navigate(`/domains/manage/${encodeURIComponent(order_id)}`, {
      state: { domain_purchase_pushed: true },
    });

  const order_by_domain_id = new Map(
    purchased_orders
      .filter((order) => order.custom_domain_id)
      .map((order) => [order.custom_domain_id as string, order.id]),
  );

  useEffect(() => {
    if (purchase_open) return;
    let cancelled = false;

    fetch_domain_orders()
      .then((r) => {
        if (cancelled) return;
        if (r.data) {
          set_purchased_load_failed(false);
          set_purchased_orders(r.data.orders.filter(is_listed_order));

          return;
        }
        set_purchased_load_failed(true);
      })
      .catch((caught) => {
        if (cancelled) return;
        set_purchased_load_failed(true);
        ignore_error(
          "components/settings/domains_section:load_purchased_orders",
          caught,
        );
      })
      .finally(() => {
        if (!cancelled) set_purchased_loaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [purchase_open, purchased_reload]);

  useEffect(() => {
    const params = new URLSearchParams(
      use_route ? route_location_ref.current.search : window.location.search,
    );
    const url_order_id = params.get("domain_order");
    let stashed_order_id: string | null = null;

    try {
      stashed_order_id = sessionStorage.getItem("aster_pending_domain_order");
      if (stashed_order_id) {
        sessionStorage.removeItem("aster_pending_domain_order");
      }
    } catch (caught) {
      ignore_error(
        "components/settings/domains_section:read_pending_order",
        caught,
      );
    }

    if (params.get("cancelled") === "1") {
      const cancelled_id = url_order_id ?? stashed_order_id;

      try {
        const url = new URL(window.location.href);

        url.searchParams.delete("domain_order");
        url.searchParams.delete("cancelled");
        window.history.replaceState({}, "", url.toString());
      } catch (caught) {
        ignore_error(
          "components/settings/domains_section:clear_cancelled_params",
          caught,
        );
      }

      if (cancelled_id) {
        cancel_domain_order(cancelled_id).catch((caught) =>
          ignore_error(
            "components/settings/domains_section:cancel_pending_order",
            caught,
          ),
        );
      }

      return;
    }

    const order_id = url_order_id ?? stashed_order_id;

    if (!order_id) {
      if (use_route && take_purchase_flag()) {
        open_purchase_route("", true);
      }

      return;
    }
    if (use_route) {
      open_purchase_route(purchase_search({ domain_order: order_id }), true);

      return;
    }
    if (!url_order_id) {
      try {
        const url = new URL(window.location.href);

        url.searchParams.set("domain_order", order_id);
        window.history.replaceState({}, "", url.toString());
      } catch (caught) {
        ignore_error(
          "components/settings/domains_section:restore_order_param",
          caught,
        );
      }
    }
    set_purchase_order_id(order_id);
    set_purchase_open(true);
  }, []);

  useEffect(() => {
    if (use_route || !purchase_open) return;
    window.history.pushState({ aster_domain_purchase: true }, "");
    const handle_pop = () => {
      close_purchase();
    };

    window.addEventListener("popstate", handle_pop);

    return () => window.removeEventListener("popstate", handle_pop);
  }, [purchase_open, use_route]);

  const owned_domain_count = hook.domains.filter(
    (domain) => !domain.purchased && !domain.is_shared,
  ).length;
  const display_max = hook.domains_loading
    ? (hook.domain_usage?.limit ?? hook.max_domains)
    : hook.max_domains;
  const display_used = hook.domains_loading
    ? hook.domain_usage?.current
    : owned_domain_count;
  const at_domain_limit =
    !hook.domains_loading &&
    hook.max_domains > 0 &&
    owned_domain_count >= hook.max_domains;
  const request_add_domain = () => {
    if (hook.max_domains === 0) return;
    if (at_domain_limit) {
      show_plan_limit_upgrade({ resource: "domains" });

      return;
    }
    hook.handle_open_add_domain();
  };

  const wants_add_domain =
    use_route && new URLSearchParams(location.search).get("add") === "1";

  useEffect(() => {
    if (!wants_add_domain || hook.domains_loading) return;
    const current = route_location_ref.current;
    const params = new URLSearchParams(current.search);

    params.delete("add");
    const search = params.toString();

    navigate(`${current.pathname}${search ? `?${search}` : ""}`, {
      replace: true,
      state: current.state,
    });
    request_add_domain();
  }, [wants_add_domain, hook.domains_loading]);

  useEffect(() => {
    if (!use_route || !route_state?.open_create_address) return;
    const current = route_location_ref.current;

    hook.set_show_create_alias_modal(true);
    navigate(`${current.pathname}${current.search}`, {
      replace: true,
      state: null,
    });
  }, [use_route, route_state?.open_create_address]);

  const setup_target = use_route ? route_state?.open_domain_setup : undefined;

  useEffect(() => {
    if (!setup_target || hook.domains_loading) return;
    const current = route_location_ref.current;
    const target = hook.domains.find((domain) => domain.id === setup_target);

    navigate(`${current.pathname}${current.search}`, {
      replace: true,
      state: null,
    });
    if (target) void hook.handle_open_setup(target);
  }, [setup_target, hook.domains_loading, hook.domains]);

  useEffect(() => {
    const open_purchase = () => {
      set_purchase_order_id(null);
      set_purchase_initial_query(null);
      set_purchase_open(true);
    };

    window.addEventListener("aster:open-domain-purchase", open_purchase);

    return () =>
      window.removeEventListener("aster:open-domain-purchase", open_purchase);
  }, []);

  const handle_cancel_order = async (order_id: string) => {
    set_cancelling_order_id(order_id);
    try {
      const response = await cancel_domain_order(order_id);

      if (response.data?.success) {
        set_purchased_orders((prev) =>
          prev.filter((order) => order.id !== order_id),
        );
      } else {
        show_toast(
          response.error || t("common.something_went_wrong_try_again"),
          "error",
        );
      }
    } catch (caught) {
      ignore_error(
        "components/settings/domains_section:handle_cancel_order",
        caught,
      );
      show_toast(t("common.something_went_wrong_try_again"), "error");
    } finally {
      set_cancelling_order_id(null);
    }
  };

  const open_purchase_flow = (initial_query: string | null = null) => {
    if (use_route) {
      open_purchase_route(purchase_search({ q: initial_query }), false);

      return;
    }
    set_purchase_order_id(null);
    set_purchase_initial_query(initial_query);
    set_purchase_open(true);
  };

  const [empty_query, set_empty_query] = useState("");
  const normalized_query = search_query.trim().toLowerCase();
  const listed_domains = useMemo(() => {
    const ordered = new Set(
      purchased_orders.map((order) => order.domain.toLowerCase()),
    );

    return hook.domains.filter(
      (domain) =>
        !(domain.purchased && ordered.has(domain.domain_name.toLowerCase())),
    );
  }, [hook.domains, purchased_orders]);
  const visible_domains = useMemo(
    () =>
      normalized_query
        ? listed_domains.filter((domain) =>
            domain.domain_name.toLowerCase().includes(normalized_query),
          )
        : listed_domains,
    [listed_domains, normalized_query],
  );
  const visible_orders = useMemo(
    () =>
      normalized_query
        ? purchased_orders.filter((order) =>
            order.domain.toLowerCase().includes(normalized_query),
          )
        : purchased_orders,
    [purchased_orders, normalized_query],
  );
  const searching_with_no_results =
    normalized_query.length > 0 &&
    visible_domains.length === 0 &&
    visible_orders.length === 0;

  const show_domain_content = !(
    !hook.domains_loading &&
    (hook.domains_load_failed || hook.max_domains === 0)
  );
  const lists_loading = hook.domains_loading || !purchased_loaded;
  const has_purchased =
    purchased_orders.length > 0 || (purchased_loaded && purchased_load_failed);
  const empty_search_shown =
    !lists_loading &&
    !has_purchased &&
    visible_domains.length === 0 &&
    !normalized_query;

  const create_alias_modal = (
    <CreateAliasModal
      available_domains={hook.available_domains_for_aliases}
      current_count={hook.alias_counts?.count ?? hook.aliases.length}
      custom_domains={hook.domains}
      domain_addresses={hook.domain_addresses}
      is_open={hook.show_create_alias_modal}
      max_aliases={hook.alias_counts?.max ?? hook.max_aliases}
      on_close={() => hook.set_show_create_alias_modal(false)}
      on_created={() => {
        hook.load_aliases();
        hook.load_alias_counts();
        hook.load_domain_addresses(hook.domains);
      }}
    />
  );

  if (purchase_open) {
    return (
      <>
        <DomainPurchasePage
          initial_order_id={purchase_order_id}
          initial_query={purchase_initial_query}
          on_close={close_purchase}
          on_create_address={() => {
            close_purchase();
            hook.set_show_create_alias_modal(true);
          }}
          on_purchased={hook.load_domains}
        />
        {create_alias_modal}
      </>
    );
  }

  return (
    <div className="space-y-4">
      {display_max > 0 && (
        <HeadingUsage
          icon={<GlobeOutlineIcon className="size-3.5 text-txt-primary" />}
          limit={display_max}
          pending={display_used == null}
          on_upgrade={() => show_plan_limit_upgrade({ resource: "domains" })}
          tip={t("settings.domains_usage_tip", {
            current: display_used ?? 0,
            max: display_max,
          })}
          used={display_used ?? 0}
        />
      )}
      <IslandSections>
        <IslandSection
          bare
          description={t("settings.domains_page_description")}
          title={t("settings.alias_tab_domains")}
        >
          {!hook.domains_loading && hook.domains_load_failed ? (
            <IslandEmpty
              action={
                <PillButton
                  size="sm"
                  variant="outline"
                  onClick={() => void hook.load_domains()}
                >
                  {t("common.retry")}
                </PillButton>
              }
              title={t("common.something_went_wrong_try_again")}
            />
          ) : !hook.domains_loading && hook.max_domains === 0 ? (
            <IslandEmpty
              action={
                <PillButton
                  variant="filled"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("navigate-settings", {
                        detail: "billing",
                      }),
                    )
                  }
                >
                  {t("common.upgrade_plan")}
                </PillButton>
              }
              description={t("settings.upgrade_plan_more_domains")}
              icon={<GlobeAltIcon />}
              title={t("settings.custom_domains_not_available")}
            />
          ) : (
            <>
              <div className="space-y-2 pb-2">
                {!lists_loading && !empty_search_shown && (
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      className="shrink-0 whitespace-nowrap"
                      size="md"
                      variant="depth"
                      onClick={() => open_purchase_flow()}
                    >
                      <ShoppingBagIcon className="w-4 h-4" />
                      {t("settings.domain_purchase_title")}
                    </Button>
                    <Button
                      className="shrink-0 whitespace-nowrap"
                      size="md"
                      variant="outline"
                      onClick={request_add_domain}
                    >
                      <PlusIcon className="w-4 h-4" />
                      {t("settings.add_domain_you_own")}
                    </Button>
                  </div>
                )}
                {hook.domains.length + purchased_orders.length >= 5 && (
                  <div className="relative">
                    <MagnifyingGlassIcon className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-txt-muted" />
                    <Input
                      placeholder={t("settings.search_domains_placeholder")}
                      size="md"
                      style={{ paddingInlineStart: "38px" }}
                      value={search_query}
                      onChange={(event) => set_search_query(event.target.value)}
                    />
                  </div>
                )}
              </div>

              {searching_with_no_results ? (
                <IslandEmpty
                  icon={<MagnifyingGlassIcon />}
                  title={t("settings.no_matching_domains")}
                />
              ) : lists_loading ? (
                <Island
                  aria-busy="true"
                  className="!border-0 !rounded-[20px]"
                  data-testid="island-empty-loading"
                >
                  <div className="flex items-center gap-3 p-4">
                    <Skeleton className="size-6 rounded-md" />
                    <Skeleton className="size-5 rounded-md" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-40" />
                      <Skeleton className="h-3 w-28" />
                    </div>
                    <Skeleton className="h-9 w-32 rounded-full" />
                  </div>
                </Island>
              ) : visible_domains.length === 0 && !normalized_query ? (
                has_purchased ? null : (
                  <div className="grid gap-2" data-testid="domains-empty">
                    <Island className="free_plan_banner" padding="none">
                      <div className="flex flex-col items-center px-5 pb-8 pt-9 text-center">
                        <DomainsWordmark className="h-9" />
                        <h3 className="mt-6 text-[20px] font-semibold leading-7 text-txt-primary">
                          {t("settings.no_domains_yet")}
                        </h3>
                        <p className="mt-1.5 max-w-[440px] text-balance text-sm leading-5 text-txt-secondary">
                          {t("settings.domain_purchase_hero_sub")}
                        </p>
                        <form
                          className="relative mt-6 w-full max-w-[520px] text-start"
                          data-testid="domains-empty-search"
                          dir="ltr"
                          role="search"
                          onSubmit={(event) => {
                            event.preventDefault();
                            const value = empty_query.trim().slice(0, 253);

                            open_purchase_flow(value || null);
                          }}
                        >
                          <MagnifyingGlassIcon
                            aria-hidden="true"
                            className="pointer-events-none absolute start-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-txt-muted"
                          />
                          <Input
                            aria-label={t(
                              "settings.domain_purchase_search_placeholder",
                            )}
                            autoCapitalize="off"
                            autoComplete="off"
                            className="ps-11 pe-[92px]"
                            enterKeyHint="search"
                            maxLength={253}
                            placeholder={t(
                              "settings.domain_purchase_search_placeholder",
                            )}
                            size="xl"
                            spellCheck={false}
                            type="text"
                            value={empty_query}
                            onChange={(event) =>
                              set_empty_query(event.target.value)
                            }
                          />
                          <Button
                            className="absolute end-1.5 top-1/2 -translate-y-1/2"
                            size="md"
                            type="submit"
                            variant="primary"
                          >
                            {t("common.search")}
                          </Button>
                        </form>
                      </div>
                    </Island>
                    <button
                      className={`flex w-full items-center gap-3 px-5 py-4 text-start text-sm font-medium text-txt-primary transition-colors hover:!bg-[var(--settings-hover)] ${FLOATING_ROW_CLASS} !rounded-[20px]`}
                      type="button"
                      onClick={request_add_domain}
                    >
                      <PlusIcon className="h-5 w-5 shrink-0 text-txt-secondary" />
                      <span className="flex-1">
                        {t("settings.add_domain_you_own")}
                      </span>
                      <ChevronRightIcon className="h-4 w-4 shrink-0 text-txt-muted rtl:-scale-x-100" />
                    </button>
                  </div>
                )
              ) : visible_domains.length === 0 ? null : (
                <div className="flex flex-col gap-0.5">
                  {visible_domains.map((domain) => (
                    <DomainCardV2
                      key={domain.id}
                      deleting={hook.domain_deleting_id === domain.id}
                      domain={domain}
                      on_delete={hook.handle_domain_delete}
                      on_domains_changed={hook.load_domains}
                      on_manage={
                        order_by_domain_id.has(domain.id)
                          ? (tab) =>
                              navigate(
                                `/domains/manage/${encodeURIComponent(order_by_domain_id.get(domain.id) ?? "")}?tab=${tab}`,
                                { state: { domain_purchase_pushed: true } },
                              )
                          : undefined
                      }
                      on_setup={hook.handle_open_setup}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </IslandSection>

        {show_domain_content &&
          !searching_with_no_results &&
          !lists_loading &&
          (visible_orders.length > 0 || purchased_load_failed) && (
            <IslandSection
              bare
              icon={<GlobeAltIcon className="size-5" />}
              title={t("settings.domain_purchase_purchased_label")}
              title_info={
                <InfoPopover
                  description={t("settings.domain_purchase_purchased_info")}
                  title={t("settings.domain_purchase_purchased_label")}
                />
              }
            >
              {purchased_load_failed && purchased_orders.length === 0 ? (
                <LoadFailedNotice
                  on_retry={() => set_purchased_reload((value) => value + 1)}
                />
              ) : (
                <Island divided>
                  {visible_orders.map((order) => (
                    <div
                      key={order.id}
                      className={`flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-[var(--aster-island-divider,var(--border-secondary))] px-4 py-3 text-start first:border-t-0 ${
                        order.status === "pending_payment"
                          ? "cursor-default"
                          : "cursor-pointer transition-colors hover:bg-[var(--aster-island-hover)]"
                      }`}
                      onClick={() => {
                        if (order.status === "pending_payment") {
                          return;
                        }
                        if (order.status === "complete") {
                          open_manage(order.id);

                          return;
                        }
                        if (use_route) {
                          open_purchase_route(
                            purchase_search({
                              domain_order:
                                order.status === "lapsed" ? null : order.id,
                            }),
                            false,
                          );

                          return;
                        }
                        set_purchase_order_id(
                          order.status === "lapsed" ? null : order.id,
                        );
                        set_purchase_open(true);
                      }}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-txt-primary">
                          {order.domain}
                        </span>
                        <span
                          className={`mt-0.5 block text-[13px] ${
                            order.status === "lapsed"
                              ? "text-[var(--color-danger)]"
                              : "text-txt-muted"
                          }`}
                        >
                          {order.status === "complete"
                            ? order.expires_at
                              ? t(
                                  "settings.domain_purchase_purchased_expires",
                                  {
                                    date: format_registry_day(order.expires_at),
                                  },
                                )
                              : ""
                            : order.status === "lapsed"
                              ? t("settings.domain_purchase_purchased_lapsed")
                              : order.status === "pending_payment"
                                ? t(
                                    "settings.domain_purchase_purchased_awaiting",
                                  )
                                : t(
                                    "settings.domain_purchase_purchased_in_progress",
                                  )}
                        </span>
                      </span>
                      <span className="ms-auto flex flex-shrink-0 flex-wrap items-center justify-end gap-2">
                        {order.status === "pending_payment" && (
                          <>
                            <PillButton
                              size="sm"
                              variant="filled"
                              onClick={(event) => {
                                event.stopPropagation();
                                open_purchase_flow(order.domain);
                              }}
                            >
                              {t("settings.domain_purchase_complete_cta")}
                            </PillButton>
                            <PillButton
                              disabled={cancelling_order_id === order.id}
                              leading={
                                cancelling_order_id === order.id ? (
                                  <ButtonSpinner size="xs" />
                                ) : undefined
                              }
                              size="sm"
                              variant="outline"
                              onClick={(event) => {
                                event.stopPropagation();
                                set_pending_cancel_order_id(order.id);
                              }}
                            >
                              {t("common.cancel")}
                            </PillButton>
                          </>
                        )}
                        {order.status === "complete" && (
                          <PillButton
                            size="sm"
                            variant="outline"
                            onClick={(event) => {
                              event.stopPropagation();
                              open_manage(order.id);
                            }}
                          >
                            {t("settings.domain_purchase_manage")}
                          </PillButton>
                        )}
                      </span>
                    </div>
                  ))}
                </Island>
              )}
            </IslandSection>
          )}
      </IslandSections>

      <DomainSetupWizard
        current_count={owned_domain_count}
        dns_records={hook.wizard_dns_records}
        domain_id={hook.wizard_domain_id}
        domain_name={hook.wizard_domain_name}
        is_open={hook.wizard_open}
        max_domains={hook.max_domains}
        mode={hook.wizard_mode}
        on_close={hook.handle_wizard_close}
        on_domain_added={hook.handle_domain_added}
        on_domains_changed={hook.load_domains}
      />

      <DomainDeleteModal
        domain_name={
          hook.domains.find((d) => d.id === hook.domain_delete_confirm.id)
            ?.domain_name ?? ""
        }
        is_open={hook.domain_delete_confirm.is_open}
        on_cancel={() =>
          hook.set_domain_delete_confirm({ is_open: false, id: null })
        }
        on_confirm={hook.confirm_domain_delete}
      />

      <ConfirmationModal
        cancel_text={t("settings.domain_purchase_cancel_payment_keep")}
        confirm_text={t("settings.domain_purchase_cancel_payment_confirm")}
        is_open={pending_cancel_order_id !== null}
        message={t("settings.domain_purchase_cancel_payment_message")}
        on_cancel={() => set_pending_cancel_order_id(null)}
        on_confirm={() => {
          const order_id = pending_cancel_order_id;

          set_pending_cancel_order_id(null);
          if (order_id) void handle_cancel_order(order_id);
        }}
        title={t("settings.domain_purchase_cancel_payment_title")}
        variant="danger"
      />
      {create_alias_modal}
    </div>
  );
}
