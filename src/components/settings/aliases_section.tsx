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
import type { ReactNode } from "react";

import { useCallback, useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  PlusIcon,
} from "@heroicons/react/16/solid";
import { GlobeAltIcon } from "@heroicons/react/24/outline";
import { Button, IslandSection, IslandSections, PillButton } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { use_kept_signature_note } from "@/hooks/use_kept_signature_note";
import { count_toward_alias_limit } from "@/lib/alias_limit_count";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import {
  prompt_alias_limit_upgrade,
  prompt_upgrade,
} from "@/components/settings/aliases/feature_lock";
import {
  AliasUsageMeter,
  type AliasUsageMeterProps,
} from "@/components/settings/aliases/alias_usage_meter";
import {
  AliasUsagePublishContext,
  AliasUsageTabContext,
} from "@/components/settings/aliases/alias_usage_context";
import { SettingsPageBoundary } from "@/components/settings/settings_page_boundary";
import { resolve_alias_limit } from "@/lib/alias_usage";
import { plan_allows_premium_alias_domains } from "@/components/settings/billing/billing_constants";
import { get_alias_preferences } from "@/services/api/aliases";
import { DomainsAppCard } from "@/components/settings/domains_app_card";
import {
  FIRST_SETTINGS_TAB,
  SETTINGS_TAB_EVENT,
  consume_settings_tab,
} from "@/components/settings/settings_content_helpers";
import { SettingsTabBar } from "@/components/settings/settings_tab_bar";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import {
  show_plan_limit_upgrade,
  show_upgrade_plans,
} from "@/stores/upgrade_store";
import { use_aliases } from "@/components/settings/hooks/use_aliases";
import {
  CreateAliasModal,
  compute_alias_at_limit,
} from "@/components/settings/aliases/alias_form";
import { AliasEditorPage } from "@/components/settings/aliases/alias_editor_page";
import { AliasList } from "@/components/settings/aliases/alias_list";
import { TwinAddressCard } from "@/components/settings/aliases/twin_address_card";
import { use_twin_address } from "@/components/settings/aliases/use_twin_address";
import { AliasDirectoriesSection } from "@/components/settings/alias_directories_section";
import { GhostAliasesSection } from "@/components/settings/ghost_aliases_section";
import { AliasImportModal } from "@/components/settings/aliases/alias_import_modal";
import { AliasExportModal } from "@/components/settings/aliases/alias_export_modal";
import { AliasPreferencesPanel } from "@/components/settings/aliases/alias_preferences_panel";
import { AliasSendingBlocksSection } from "@/components/settings/aliases/alias_sending_blocks_section";
import { ignore_error } from "@/lib/ignore_error";
import { emit_aliases_changed } from "@/hooks/mail_events";
import {
  AUTO_OPEN_CREATE_ALIAS_EVENT,
  consume_auto_open_create_alias,
} from "@/components/settings/aliases/create_alias_request";
import {
  OPEN_ALIAS_SETTINGS_EVENT,
  consume_alias_settings_request,
} from "@/components/settings/aliases/manage_alias_request";
import { AliasAtIcon } from "@/components/icons/alias_icons";

export { DomainSetupWizard } from "@/components/settings/aliases/domain_setup_wizard";

const ALIAS_TABS = [
  "aliases",
  "domains",
  "directories",
  "ghost",
  "sending",
  "preferences",
] as const;

type AliasTab = (typeof ALIAS_TABS)[number];

function to_alias_tab(value: string | null): AliasTab | undefined {
  return ALIAS_TABS.find((known_tab) => known_tab === value);
}

const SESSION_TAB_KEY = "alias_tab";
const PRELOAD_DELAY_MS = 250;

function read_initial_tab(): AliasTab {
  try {
    const stored = to_alias_tab(sessionStorage.getItem(SESSION_TAB_KEY));

    if (stored) {
      return stored;
    }
  } catch (caught) {
    ignore_error(
      "components/settings/aliases_section:read_initial_tab",
      caught,
    );
  }

  return "aliases";
}

export function AliasesSection({ page }: { page?: AliasTab } = {}) {
  const { t } = use_i18n();
  const { is_feature_locked, plan_code, limits } = use_plan_limits();
  const with_signature_note = use_kept_signature_note();
  const alias_csv_locked = is_feature_locked("has_advanced_aliases");
  const hook = use_aliases();

  const alias_pending_delete = hook.aliases.find(
    (a) => a.id === hook.alias_delete_confirm.id,
  );
  const domain_addr_pending_delete = hook.domain_addresses.find(
    (a) => a.id === hook.domain_addr_delete_confirm.id,
  );

  const location = useLocation();
  const navigate = useNavigate();
  const [active_tab, set_active_tab] = useState<AliasTab>(
    () =>
      page ??
      to_alias_tab(new URLSearchParams(location.search).get("tab")) ??
      read_initial_tab(),
  );
  const [opened_tabs, set_opened_tabs] = useState<ReadonlySet<AliasTab>>(
    () => new Set([active_tab]),
  );
  const [tab_usage, set_tab_usage] = useState<
    Partial<Record<string, AliasUsageMeterProps>>
  >({});
  const publish_usage = useCallback(
    (tab: string, usage: AliasUsageMeterProps | null) =>
      set_tab_usage((previous) => ({ ...previous, [tab]: usage ?? undefined })),
    [],
  );

  useEffect(() => {
    set_opened_tabs((previous) =>
      previous.has(active_tab) ? previous : new Set(previous).add(active_tab),
    );
  }, [active_tab]);

  useEffect(() => {
    if (page || hook.aliases_loading) return;
    const timer = window.setTimeout(
      () => set_opened_tabs(new Set(ALIAS_TABS)),
      PRELOAD_DELAY_MS,
    );

    return () => window.clearTimeout(timer);
  }, [page, hook.aliases_loading]);

  useEffect(() => {
    if (page) return;
    const tab =
      to_alias_tab(new URLSearchParams(location.search).get("tab")) ??
      "aliases";
    set_active_tab(tab);
  }, [location.search, page]);
  const [editing_alias_id, set_editing_alias_id] = useState<string | null>(
    null,
  );
  const [editing_address_id, set_editing_address_id] = useState<string | null>(
    null,
  );
  const [twin_refresh, set_twin_refresh] = useState(0);
  const twin = use_twin_address(
    twin_refresh,
    plan_allows_premium_alias_domains(plan_code),
  );
  const [twin_prefill, set_twin_prefill] = useState<{
    local_part: string;
    domain: string;
  } | null>(null);
  const [show_import_modal, set_show_import_modal] = useState(false);
  const [show_export_modal, set_show_export_modal] = useState(false);
  const [default_alias_domain, set_default_alias_domain] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    get_alias_preferences()
      .then((r) => {
        if (r.data?.alias_default_domain) {
          set_default_alias_domain(r.data.alias_default_domain);
        }
      })
      .catch((caught) =>
        ignore_error(
          "components/settings/aliases_section:load_alias_preferences",
          caught,
        ),
      );
  }, []);

  const handle_tab = (tab: AliasTab) => {
    if (page) return;
    set_active_tab(tab);
    const stored_tab = to_alias_tab(tab);

    if (!stored_tab) return;
    const params = new URLSearchParams(location.search);
    if (params.get("tab") !== tab) {
      params.set("tab", tab);
      navigate(
        {
          pathname: location.pathname,
          search: `?${params.toString()}`,
          hash: location.hash,
        },
        { state: location.state, preventScrollReset: true },
      );
    }

    try {
      sessionStorage.setItem(SESSION_TAB_KEY, stored_tab);
    } catch (caught) {
      ignore_error("components/settings/aliases_section:handle_tab", caught);
    }
  };

  useEffect(() => {
    const handle_auto_open = () => {
      consume_auto_open_create_alias();
      handle_tab("aliases");
      hook.set_show_create_alias_modal(true);
    };

    if (consume_auto_open_create_alias()) {
      handle_tab("aliases");
      hook.set_show_create_alias_modal(true);
    }

    window.addEventListener(AUTO_OPEN_CREATE_ALIAS_EVENT, handle_auto_open);

    return () => {
      window.removeEventListener(
        AUTO_OPEN_CREATE_ALIAS_EVENT,
        handle_auto_open,
      );
    };
  }, [hook.set_show_create_alias_modal]);

  useEffect(() => {
    const open_requested_alias = () => {
      const requested_id = consume_alias_settings_request();

      if (!requested_id) return;

      const domain_address_id = requested_id.startsWith("domain-")
        ? requested_id.slice("domain-".length)
        : null;

      handle_tab("aliases");
      set_editing_address_id(domain_address_id);
      set_editing_alias_id(domain_address_id ? null : requested_id);
    };

    open_requested_alias();
    window.addEventListener(OPEN_ALIAS_SETTINGS_EVENT, open_requested_alias);

    return () => {
      window.removeEventListener(
        OPEN_ALIAS_SETTINGS_EVENT,
        open_requested_alias,
      );
    };
  }, []);

  const alias_used =
    (hook.alias_counts?.count ?? count_toward_alias_limit(hook.aliases)) +
    hook.domain_addresses.length;
  const alias_limit = hook.alias_counts?.max ?? hook.max_aliases;
  const usage_snapshot = limits?.limits?.["max_email_aliases"];
  const usage_limit = resolve_alias_limit(
    hook.alias_counts?.max ?? usage_snapshot?.limit,
    plan_code,
  );
  const display_used = hook.alias_counts
    ? alias_used
    : (usage_snapshot?.current ?? alias_used);

  const domain_limit = resolve_alias_limit(hook.domain_usage?.limit, null);
  const domains_used = hook.domains_loading
    ? hook.domain_usage?.current
    : hook.domains.filter((domain) => !domain.purchased && !domain.is_shared)
        .length;
  const domain_usage_label = t("settings.domain_usage_used_of", {
    used: domains_used ?? 0,
    max: domain_limit ?? 0,
  });
  const alias_usage: AliasUsageMeterProps | undefined =
    usage_limit === null
      ? undefined
      : { in_heading: true, limit: usage_limit, used: display_used };
  const domain_usage: AliasUsageMeterProps | undefined =
    domain_limit === null || domain_limit === 0 || domains_used === undefined
      ? undefined
      : {
          in_heading: true,
          icon: (
            <GlobeAltIcon
              className="size-3.5 text-txt-primary"
              strokeWidth={2.2}
            />
          ),
          label: domain_usage_label,
          limit: domain_limit,
          tip: domain_usage_label,
          used: domains_used,
          on_upgrade: () => show_plan_limit_upgrade({ resource: "domains" }),
        };
  const heading_usage: Partial<
    Record<AliasTab, AliasUsageMeterProps | undefined>
  > = {
    aliases: alias_usage,
    domains: domain_usage,
    ghost: tab_usage.ghost,
  };
  const shown_usage = heading_usage[active_tab];

  const render_tab = (tab: AliasTab, content: ReactNode, shown = true) => {
    if (tab !== active_tab && (page || !opened_tabs.has(tab))) return null;

    return (
      <div hidden={tab !== active_tab || !shown}>
        <AliasUsageTabContext.Provider value={page ? null : tab}>
          <SettingsPageBoundary page={tab}>{content}</SettingsPageBoundary>
        </AliasUsageTabContext.Provider>
      </div>
    );
  };

  const editing_alias = hook.aliases.find(
    (item) => item.id === editing_alias_id && !item.removed_for_safety,
  );
  const editing_domain_address = hook.domain_addresses.find(
    (item) => item.id === editing_address_id,
  );
  const is_editing = !!editing_alias || !!editing_domain_address;

  const close_editor = () => {
    set_editing_alias_id(null);
    set_editing_address_id(null);
  };

  const handle_tab_ref = useRef(handle_tab);

  handle_tab_ref.current = handle_tab;

  useEffect(() => {
    const open_requested_tab = (event?: Event) => {
      const is_first =
        (event as CustomEvent<string> | undefined)?.detail ===
        FIRST_SETTINGS_TAB;
      const requested = is_first
        ? "aliases"
        : to_alias_tab(consume_settings_tab());

      if (requested) handle_tab_ref.current(requested);
    };

    open_requested_tab();
    window.addEventListener(SETTINGS_TAB_EVENT, open_requested_tab);

    return () =>
      window.removeEventListener(SETTINGS_TAB_EVENT, open_requested_tab);
  }, []);

  const tab_labels: { key: AliasTab; label: string }[] = [
    { key: "aliases", label: t("settings.alias_tab_aliases") },
    { key: "domains", label: t("settings.alias_tab_domains") },
    { key: "directories", label: t("settings.alias_tab_directories") },
    { key: "ghost", label: t("settings.alias_tab_ghost") },
    { key: "sending", label: t("settings.alias_tab_sending") },
    { key: "preferences", label: t("settings.alias_tab_preferences") },
  ];

  const content = (
    <div className="space-y-4">
      {!page && (
        <SettingsTabBar
          active={active_tab}
          layout_id="alias"
          on_change={handle_tab}
          tabs={tab_labels}
        />
      )}

      {!page && shown_usage && <AliasUsageMeter {...shown_usage} />}

      {active_tab === "aliases" && is_editing && (
        <AliasEditorPage
          alias={editing_alias}
          domain_address={editing_domain_address}
          on_avatar_changed={emit_aliases_changed}
          on_back={close_editor}
          on_delivery_saved={hook.handle_delivery_saved}
          on_display_name_saved={hook.handle_display_name_saved}
          on_domain_address_display_name_saved={
            hook.handle_domain_address_display_name_saved
          }
          on_domain_address_note_saved={hook.handle_domain_address_note_saved}
          on_domain_address_websites_saved={
            hook.handle_domain_address_websites_saved
          }
          on_note_saved={hook.handle_note_saved}
          on_toggle_enabled={hook.handle_alias_toggle}
          on_websites_saved={hook.handle_websites_saved}
          toggling={!!editing_alias_id && hook.toggling_id === editing_alias_id}
        />
      )}

      {render_tab(
        "aliases",
        <IslandSections>
          <IslandSection
            bare
            description={t("settings.aliases_description")}
            icon={<AliasAtIcon />}
            title={t("settings.email_aliases")}
            trailing={
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="md"
                  variant="secondary"
                  onClick={
                    alias_csv_locked
                      ? () =>
                          prompt_upgrade(
                            t("settings.feature_requires_upgrade"),
                            undefined,
                            "has_advanced_aliases",
                          )
                      : () => set_show_export_modal(true)
                  }
                >
                  <ArrowDownTrayIcon
                    className="size-4 shrink-0"
                    aria-hidden="true"
                  />
                  {t("settings.alias_export_csv")}
                </Button>
                <Button
                  size="md"
                  variant="secondary"
                  onClick={() => set_show_import_modal(true)}
                >
                  <ArrowUpTrayIcon
                    className="size-4 shrink-0"
                    aria-hidden="true"
                  />
                  {t("settings.alias_import_csv")}
                </Button>
              </div>
            }
          >
            {page && alias_usage && <AliasUsageMeter {...alias_usage} />}

            <TwinAddressCard
              on_claim={(local_part, domain) => {
                set_twin_prefill({ local_part, domain });
                hook.set_show_create_alias_modal(true);
              }}
              siblings={twin.siblings}
            />

            <div className="flex gap-2 mb-2">
              <PillButton
                block
                leading={<PlusIcon className="w-4 h-4" />}
                size="lg"
                variant="filled"
                onClick={() => {
                  set_twin_prefill(null);

                  const has_custom_domains = hook.domains.some(
                    (d) => d.status === "active",
                  );

                  if (
                    compute_alias_at_limit(
                      alias_limit,
                      alias_used,
                      has_custom_domains,
                    )
                  ) {
                    prompt_alias_limit_upgrade({
                      used: alias_used,
                      limit: alias_limit,
                    });
                  } else {
                    hook.set_show_create_alias_modal(true);
                  }
                }}
              >
                {t("settings.create_alias")}
              </PillButton>
            </div>

            <AliasList
              alias_deleting_id={hook.alias_deleting_id}
              aliases={hook.aliases}
              aliases_load_failed={hook.aliases_load_failed}
              aliases_loading={hook.aliases_loading}
              domain_addr_deleting_id={hook.domain_addr_deleting_id}
              domain_addresses={hook.domain_addresses}
              on_alias_delete={hook.handle_alias_delete}
              on_alias_pin_toggle={hook.handle_pin_toggle}
              on_sidebar_hidden_toggle={hook.handle_sidebar_hidden_toggle}
              on_alias_too_new={(eligible_date) =>
                hook.set_alias_too_new_info({ is_open: true, eligible_date })
              }
              on_alias_toggle={hook.handle_alias_toggle}
              on_aliases_changed={hook.load_aliases}
              on_avatar_changed={emit_aliases_changed}
              on_domain_addr_delete={hook.handle_domain_addr_delete}
              on_domain_address_display_name_saved={
                hook.handle_domain_address_display_name_saved
              }
              on_domain_address_note_saved={
                hook.handle_domain_address_note_saved
              }
              on_domain_address_toggle={hook.handle_domain_address_toggle}
              on_open_domain_editor={set_editing_address_id}
              on_open_editor={set_editing_alias_id}
              on_reload={hook.load_aliases}
              skips_delete_wait={hook.skips_delete_wait}
              toggling_id={hook.toggling_id}
            />
          </IslandSection>
        </IslandSections>,
        !is_editing,
      )}

      {render_tab(
        "domains",
        <>
          {page && domain_usage && <AliasUsageMeter {...domain_usage} />}
          <DomainsAppCard active={active_tab === "domains"} />
        </>,
      )}

      {render_tab("directories", <AliasDirectoriesSection />)}

      {render_tab("ghost", <GhostAliasesSection />)}

      {render_tab("sending", <AliasSendingBlocksSection />)}

      {render_tab(
        "preferences",
        <AliasPreferencesPanel
          available_domains={hook.available_domains_for_aliases ?? []}
          on_default_domain_change={set_default_alias_domain}
        />,
      )}

      <CreateAliasModal
        available_domains={hook.available_domains_for_aliases}
        current_count={hook.alias_counts?.count ?? hook.aliases.length}
        custom_domains={hook.domains}
        domain_addresses={hook.domain_addresses}
        initial_domain={twin_prefill?.domain ?? default_alias_domain}
        initial_local_part={twin_prefill?.local_part}
        is_open={hook.show_create_alias_modal}
        max_aliases={hook.alias_counts?.max ?? hook.max_aliases}
        on_close={() => {
          set_twin_prefill(null);
          hook.set_show_create_alias_modal(false);
        }}
        on_created={() => {
          set_twin_prefill(null);
          set_twin_refresh((value) => value + 1);
          hook.load_aliases();
          hook.load_alias_counts();
          hook.load_domain_addresses(hook.domains);
        }}
      />

      <AliasImportModal
        available_domains={hook.available_domains_for_aliases}
        custom_domains={hook.custom_domains_for_import}
        existing_aliases={hook.aliases}
        existing_domain_addresses={hook.domain_addresses}
        is_open={show_import_modal}
        on_close={() => set_show_import_modal(false)}
        on_imported={() => {
          hook.load_aliases();
          hook.load_alias_counts();
          hook.load_domain_addresses(hook.domains);
          set_show_import_modal(false);
        }}
      />

      <AliasExportModal
        aliases={hook.aliases}
        domain_addresses={hook.domain_addresses}
        is_open={show_export_modal}
        on_close={() => set_show_export_modal(false)}
      />

      <ConfirmationModal
        cancel_text={t("common.close")}
        confirm_text={t("common.upgrade")}
        is_open={hook.alias_too_new_info.is_open}
        message={t("settings.alias_too_new_message", {
          date: hook.alias_too_new_info.eligible_date ?? "",
        })}
        on_cancel={() =>
          hook.set_alias_too_new_info({ is_open: false, eligible_date: null })
        }
        on_confirm={() => {
          hook.set_alias_too_new_info({ is_open: false, eligible_date: null });
          show_upgrade_plans();
        }}
        title={t("settings.alias_too_new_title")}
        variant="info"
      />

      <ConfirmationModal
        confirm_text={t("common.delete")}
        is_open={hook.alias_delete_confirm.is_open}
        message={with_signature_note(
          alias_pending_delete
            ? t("settings.delete_alias_confirmation_named", {
                address: alias_pending_delete.full_address,
              })
            : t("settings.delete_alias_confirmation"),
          [hook.alias_delete_confirm.id],
        )}
        on_cancel={() =>
          hook.set_alias_delete_confirm({ is_open: false, id: null })
        }
        on_confirm={hook.confirm_alias_delete}
        title={t("common.delete_alias")}
        variant="danger"
      />

      <ConfirmationModal
        confirm_text={t("common.delete")}
        is_open={hook.domain_addr_delete_confirm.is_open}
        message={with_signature_note(
          domain_addr_pending_delete
            ? t("settings.delete_address_confirmation_named", {
                address: `${domain_addr_pending_delete.local_part}@${domain_addr_pending_delete.domain_name}`,
              })
            : t("settings.delete_address_confirmation"),
          [hook.domain_addr_delete_confirm.id],
        )}
        on_cancel={() =>
          hook.set_domain_addr_delete_confirm({
            is_open: false,
            id: null,
            domain_id: null,
          })
        }
        on_confirm={hook.confirm_domain_addr_delete}
        title={t("common.delete_address")}
        variant="danger"
      />
    </div>
  );
  return (
    <AliasUsagePublishContext.Provider value={publish_usage}>
      {content}
    </AliasUsagePublishContext.Provider>
  );
}
