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
import { useState, useEffect, useCallback } from "react";
import {
  ArrowUturnRightIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  PencilIcon,
} from "@heroicons/react/24/solid";
import { PlusIcon } from "@heroicons/react/16/solid";
import {
  Badge,
  Button,
  Checkbox,
  Island,
  IslandEmpty,
  IslandIconButton,
  IslandSection,
  IslandSections,
  IslandStack,
  Switch,
} from "@aster/ui";

import {
  ForwardingRuleBuilder,
  type ForwardingRuleDraft,
} from "./forwarding_rule_builder";
import { ForwardingRuleSummary } from "./forwarding_rule_summary";
import { use_forwarding_rule_save } from "./hooks/use_forwarding_rule_save";
import { use_forwarding_rule_switch } from "./hooks/use_forwarding_rule_switch";

import { use_cached_view, use_remember_view } from "@/lib/view_cache";
import { use_i18n } from "@/lib/i18n/context";
import { stored_scope } from "@/lib/mail_rules/forwarding_filter";
import { use_shift_range_select } from "@/lib/use_shift_range_select";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalBody,
} from "@/components/ui/modal";
import { UpgradeGate } from "@/components/common/upgrade_gate";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import {
  list_forwarding_rules,
  delete_forwarding_rule,
  bulk_delete_forwarding_rules,
  type ForwardingRuleResponse,
  type ForwardingDestinationStatus,
} from "@/services/api/auto_forward";
import {
  PendingDestinationControls,
  awaiting_code_addresses,
} from "@/components/settings/forwarding_destination_confirm";
import { ForwardingStateBadge } from "@/components/settings/forwarding_state_badge";
import { show_toast } from "@/components/toast/simple_toast";
import { held_of } from "@/services/guard/held_outcome";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { app_locale, get_display_time_zone } from "@/utils/date_format";
import { format_decimal } from "@/lib/utils";
import { SearchField } from "@/components/ui/search_field";

export function AutoForwardSection() {
  const { t } = use_i18n();
  const { is_feature_locked } = use_plan_limits();
  const cached_rules =
    use_cached_view<ForwardingRuleResponse[]>("forwarding_rules");
  const [rules, set_rules] = useState<ForwardingRuleResponse[]>(
    () => cached_rules ?? [],
  );
  const [selected_ids, set_selected_ids] = useState<Set<string>>(new Set());
  const [is_loading, set_is_loading] = useState(!cached_rules);
  const [load_failed, set_load_failed] = useState(false);

  use_remember_view("forwarding_rules", rules, !is_loading && !load_failed);

  const [is_deleting, set_is_deleting] = useState(false);
  const [search_query, set_search_query] = useState("");
  const [confirm_delete_rule, set_confirm_delete_rule] =
    useState<ForwardingRuleResponse | null>(null);
  const [confirm_bulk_delete, set_confirm_bulk_delete] = useState(false);
  const [show_builder, set_show_builder] = useState(false);
  const [editing_rule, set_editing_rule] =
    useState<ForwardingRuleResponse | null>(null);
  const [is_saving, set_is_saving] = useState(false);
  const save_rule = use_forwarding_rule_save();
  const {
    switch_rule,
    request_started,
    show_list,
    with_current_switch,
    rules_deleted,
  } = use_forwarding_rule_switch(set_rules);

  const open_builder = (rule?: ForwardingRuleResponse) => {
    set_editing_rule(rule ?? null);
    set_show_builder(true);
  };

  const close_builder = useCallback(() => {
    set_show_builder(false);
    set_editing_rule(null);
  }, []);

  const fetch_rules = useCallback(async () => {
    const started = request_started();

    try {
      const result = await list_forwarding_rules();

      if (result.data) {
        show_list(result.data, started);
        set_load_failed(false);
      } else {
        set_load_failed(true);
      }
    } catch {
      set_load_failed(true);
    } finally {
      set_is_loading(false);
    }
  }, [request_started, show_list]);

  useEffect(() => {
    fetch_rules();
  }, [fetch_rules]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const confirmed = params.get("forwarding_confirmed");

    if (confirmed === null) return;

    show_toast(
      confirmed === "true"
        ? t("settings.forwarding_confirmed_success")
        : t("settings.forwarding_confirmed_failed"),
      confirmed === "true" ? "success" : "error",
    );

    params.delete("forwarding_confirmed");
    const query = params.toString();

    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );
  }, [t]);

  const filtered_rules = rules.filter((rule) => {
    if (!search_query) return true;
    const query = search_query.toLowerCase();

    return (
      rule.name.toLowerCase().includes(query) ||
      rule.forward_to.some((email) => email.toLowerCase().includes(query))
    );
  });

  const handle_select = use_shift_range_select(
    filtered_rules,
    (rule) => rule.id,
    selected_ids,
    set_selected_ids,
  );

  const existing_ids_key = rules.map((r) => r.id).join(",");

  useEffect(() => {
    const visible = new Set(
      existing_ids_key ? existing_ids_key.split(",") : [],
    );

    set_selected_ids((prev) => {
      if (prev.size === 0) return prev;

      const next = new Set(Array.from(prev).filter((id) => visible.has(id)));

      return next.size === prev.size ? prev : next;
    });
  }, [existing_ids_key]);

  const all_filtered_selected =
    filtered_rules.length > 0 &&
    filtered_rules.every((r) => selected_ids.has(r.id));

  const handle_select_all = () => {
    if (all_filtered_selected) {
      set_selected_ids(new Set());
    } else {
      set_selected_ids(new Set(filtered_rules.map((r) => r.id)));
    }
  };

  const handle_delete = async (rule: ForwardingRuleResponse) => {
    set_is_deleting(true);
    try {
      const result = await delete_forwarding_rule(rule.id);

      if (held_of(result)) {
        return;
      }
      if (result.data?.success) {
        rules_deleted([rule.id]);
        set_rules((prev) => prev.filter((r) => r.id !== rule.id));
        show_toast(
          t("settings.removed_forwarding_rule", { name: rule.name }),
          "success",
        );
      } else {
        show_toast(t("common.delete_failed"), "error");
      }
    } catch {
      show_toast(t("common.delete_failed"), "error");
    } finally {
      set_is_deleting(false);
    }
  };

  const handle_bulk_delete = async () => {
    if (selected_ids.size === 0) return;

    set_is_deleting(true);
    try {
      const ids = Array.from(selected_ids);
      const result = await bulk_delete_forwarding_rules(ids);

      if (held_of(result)) {
        set_selected_ids(new Set());

        return;
      }
      if (result.data?.success) {
        const deleted_count = result.data.deleted_count;

        if (deleted_count < ids.length) {
          set_selected_ids(new Set());
          await fetch_rules();
          show_toast(t("common.something_went_wrong_try_again"), "error");

          return;
        }
        rules_deleted(ids);
        set_rules((prev) => prev.filter((r) => !selected_ids.has(r.id)));
        show_toast(
          t("settings.removed_forwarding_rules_count", {
            count: deleted_count,
          }),
          "success",
        );
        set_selected_ids(new Set());
      } else {
        show_toast(t("common.delete_failed"), "error");
      }
    } catch {
      show_toast(t("common.delete_failed"), "error");
    } finally {
      set_is_deleting(false);
    }
  };

  const is_failing = (rule: ForwardingRuleResponse) =>
    rule.is_enabled && Boolean(rule.last_error_code);

  const failure_message = (rule: ForwardingRuleResponse) => {
    const address = rule.last_error_address ?? rule.forward_to.join(", ");

    if (rule.last_error_code === "encryption_required_no_key") {
      return t("settings.forwarding_failed_encryption", { address });
    }

    return t("settings.forwarding_failed_generic", {
      address,
      error: rule.last_error ?? "",
    });
  };

  const pending_destinations = (
    rule: ForwardingRuleResponse,
  ): ForwardingDestinationStatus[] =>
    (rule.destinations ?? []).filter((d) => !d.confirmed);

  const notify_saved = (rule: ForwardingRuleResponse, created: boolean) => {
    const pending = pending_destinations(rule);
    const unsent = pending.filter((d) => d.send_error);

    if (unsent.length > 0) {
      show_toast(
        t("settings.forwarding_send_failed", {
          address: unsent.map((d) => d.address).join(", "),
        }),
        "error",
      );

      return;
    }

    if (pending.length > 0) {
      show_toast(
        t("settings.forwarding_verification_sent", {
          address: pending.map((d) => d.address).join(", "),
        }),
        "success",
      );

      return;
    }

    show_toast(
      created
        ? t("common.forwarding_rule_created")
        : t("common.forwarding_rule_updated"),
      "success",
    );
  };

  const handle_save_rule = async (draft: ForwardingRuleDraft) => {
    set_is_saving(true);
    try {
      const started = request_started();
      const outcome = await save_rule(editing_rule, draft);

      if (outcome.kind === "failed") {
        const current = outcome.rule;

        if (current) {
          set_rules((prev) =>
            prev.map((r) =>
              r.id === current.id ? with_current_switch(current, started) : r,
            ),
          );
        }
        show_toast(outcome.message, "error");

        return;
      }
      if (outcome.kind === "saved") {
        const saved = with_current_switch(outcome.rule, started);

        set_rules((prev) =>
          editing_rule
            ? prev.map((r) => (r.id === saved.id ? saved : r))
            : [saved, ...prev],
        );
        notify_saved(saved, !editing_rule);
      }
      close_builder();
    } finally {
      set_is_saving(false);
    }
  };

  const format_date = (date_string: string) => {
    const date = new Date(date_string);

    return date.toLocaleDateString(app_locale(), {
      timeZone: get_display_time_zone(),
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const format_count = (count: number): string => {
    if (count === 0) return "";
    if (count >= 1000)
      return t("mail.forwarded_count_k", {
        count: format_decimal(count / 1000, 1),
      });

    return t("mail.forwarded_count", { count });
  };

  if (is_loading) {
    return <SettingsSkeleton variant="list" />;
  }

  return (
    <UpgradeGate
      description={t("settings.auto_forward_locked")}
      feature_name={t("settings.auto_forward_title")}
      icon={ArrowUturnRightIcon}
      is_locked={is_feature_locked("has_auto_forwarding")}
      min_plan="Star"
    >
      <IslandSections>
        <IslandSection
          bare
          description={t("settings.auto_forward_description")}
          icon={<ArrowUturnRightIcon className="rtl:-scale-x-100" />}
          title={t("settings.auto_forward_title")}
          trailing={
            <Button
              className="gap-2"
              variant="depth"
              onClick={() => open_builder()}
            >
              <PlusIcon className="w-4 h-4" />
              {t("settings.add_rule")}
            </Button>
          }
        >
          <SearchField
            placeholder={t("common.search_forwarding_rules")}
            value={search_query}
            wrapper_class_name="max-w-xs"
            on_value_change={set_search_query}
          />
        </IslandSection>

        <Modal
          close_on_overlay={false}
          is_open={show_builder}
          on_close={close_builder}
          show_close_button={false}
          size="lg"
        >
          <ModalHeader className="pe-6 pb-3">
            <ModalTitle className="text-[15px]">
              {editing_rule
                ? t("settings.edit_forwarding_rule")
                : t("settings.create_forwarding_rule")}
            </ModalTitle>
          </ModalHeader>
          <ModalBody className="px-6 pb-6">
            <ForwardingRuleBuilder
              key={editing_rule?.id ?? "new"}
              initial_forward_to={editing_rule?.forward_to}
              initial_keep_copy={editing_rule?.keep_copy}
              initial_name={editing_rule?.name}
              initial_scope={
                editing_rule ? stored_scope(editing_rule) : undefined
              }
              is_saving={is_saving}
              on_cancel={close_builder}
              on_save={handle_save_rule}
            />
          </ModalBody>
        </Modal>

        {load_failed && rules.length === 0 ? (
          <IslandEmpty
            action={
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  set_is_loading(true);
                  fetch_rules();
                }}
              >
                {t("common.retry")}
              </Button>
            }
            title={t("common.something_went_wrong_try_again")}
          />
        ) : rules.length === 0 ? (
          <IslandEmpty
            icon={<ArrowUturnRightIcon className="rtl:-scale-x-100" />}
            title={t("settings.no_forwarding_rules")}
          />
        ) : filtered_rules.length === 0 ? (
          <IslandEmpty
            description={t("settings.try_different_search")}
            icon={<MagnifyingGlassIcon />}
            title={t("common.no_results")}
          />
        ) : (
          <div>
            <Island
              className="flex min-h-12 flex-wrap items-center justify-between gap-2 mb-2"
              padding="sm"
            >
              <div className="flex min-w-0 items-center gap-3 px-1">
                <Checkbox
                  aria-label={t("common.select_all")}
                  checked={all_filtered_selected}
                  onCheckedChange={handle_select_all}
                />
                <span className="text-sm text-txt-muted tabular-nums">
                  {t("settings.forwarding_rules_count", {
                    count: filtered_rules.length,
                  })}
                </span>
              </div>
              {selected_ids.size > 0 && (
                <Button
                  disabled={is_deleting}
                  is_loading={is_deleting}
                  size="sm"
                  variant="depth_destructive"
                  onClick={() => set_confirm_bulk_delete(true)}
                >
                  <TrashIcon className="w-3.5 h-3.5" />
                  {t("common.remove")} ({selected_ids.size})
                </Button>
              )}
            </Island>
            <IslandStack>
              {filtered_rules.map((rule, index) => (
                <Island key={rule.id} data-forwarding-rule-id={rule.id}>
                  <div className="flex flex-wrap items-center gap-3 p-4">
                    <Checkbox
                      aria-label={rule.name}
                      checked={selected_ids.has(rule.id)}
                      className="shrink-0"
                      onCheckedChange={() => handle_select(index)}
                    />

                    <div className="flex-1 basis-56 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <ArrowUturnRightIcon
                          aria-hidden="true"
                          className={`w-4 h-4 flex-shrink-0 text-txt-secondary rtl:-scale-x-100 ${rule.is_enabled ? "" : "opacity-60"}`}
                          data-testid="forwarding_rule_icon"
                        />
                        <span
                          className={`max-w-[calc(100%-1.5rem)] text-sm font-medium truncate ${rule.is_enabled ? "text-txt-primary" : "text-txt-muted"}`}
                        >
                          {rule.name}
                        </span>
                        <ForwardingStateBadge rule={rule} />
                        {pending_destinations(rule).length > 0 && (
                          <Badge className="flex-shrink-0" color="amber">
                            {t("settings.forwarding_pending_verification")}
                          </Badge>
                        )}
                        {is_failing(rule) && (
                          <Badge className="flex-shrink-0" color="red">
                            {t("settings.forwarding_failed_badge")}
                          </Badge>
                        )}
                        {rule.keep_copy && (
                          <Badge className="flex-shrink-0" color="gray">
                            {t("settings.keeps_copy")}
                          </Badge>
                        )}
                      </div>
                      <div className="mt-1 ps-6">
                        <ForwardingRuleSummary
                          className="text-xs text-txt-muted"
                          rule={rule}
                        />
                        {pending_destinations(rule).length > 0 && (
                          <div className="mt-1">
                            {awaiting_code_addresses(rule.destinations).length >
                              0 && (
                              <p className="text-[11px] text-txt-muted">
                                {t(
                                  "settings.forwarding_awaiting_verification",
                                  {
                                    addresses: awaiting_code_addresses(
                                      rule.destinations,
                                    ).join(", "),
                                  },
                                )}
                              </p>
                            )}
                            {pending_destinations(rule).map((destination) => (
                              <PendingDestinationControls
                                key={destination.address}
                                destination={destination}
                                rule_id={rule.id}
                                on_changed={() => fetch_rules()}
                              />
                            ))}
                          </div>
                        )}
                        {is_failing(rule) && (
                          <div className="mt-1">
                            <p className="text-[11px] text-red-600 dark:text-red-500">
                              {failure_message(rule)}
                            </p>
                            {(rule.failed_count ?? 0) > 0 && (
                              <p className="text-[11px] text-txt-muted">
                                {t("settings.forwarding_failed_count", {
                                  count: rule.failed_count ?? 0,
                                })}
                              </p>
                            )}
                          </div>
                        )}
                        {(rule.forwarded_count > 0 ||
                          rule.last_forwarded_at) && (
                          <p className="text-[11px] mt-0.5 text-txt-muted">
                            {format_count(rule.forwarded_count)}
                            {rule.last_forwarded_at &&
                              ` · ${t("mail.last_forwarded", { date: format_date(rule.last_forwarded_at) })}`}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="ms-auto flex items-center gap-2 flex-shrink-0">
                      <span className="text-[11px] me-1 text-txt-muted">
                        {format_date(rule.created_at)}
                      </span>
                      <IslandIconButton
                        label={t("common.edit")}
                        size="sm"
                        onClick={() => open_builder(rule)}
                      >
                        <PencilIcon className="w-4 h-4" />
                      </IslandIconButton>
                      <Switch
                        aria-label={t("mail_rules.toggle_rule_named", {
                          name: rule.name,
                        })}
                        checked={rule.is_enabled}
                        size="md"
                        onCheckedChange={(checked) =>
                          void switch_rule(rule, checked)
                        }
                      />
                      <Button
                        disabled={is_deleting}
                        size="sm"
                        variant="depth_destructive"
                        onClick={() => set_confirm_delete_rule(rule)}
                      >
                        {t("common.remove")}
                      </Button>
                    </div>
                  </div>
                </Island>
              ))}
            </IslandStack>
          </div>
        )}
      </IslandSections>

      <ConfirmationModal
        confirm_text={t("common.remove")}
        is_open={confirm_delete_rule !== null}
        message={t("settings.delete_forwarding_rule_message")}
        on_cancel={() => set_confirm_delete_rule(null)}
        on_confirm={() => {
          const target = confirm_delete_rule;

          set_confirm_delete_rule(null);

          if (target) void handle_delete(target);
        }}
        title={t("settings.delete_forwarding_rule_title")}
        variant="danger"
      />

      <ConfirmationModal
        confirm_text={t("common.remove")}
        is_open={confirm_bulk_delete}
        message={t("settings.delete_forwarding_rule_message")}
        on_cancel={() => set_confirm_bulk_delete(false)}
        on_confirm={() => {
          set_confirm_bulk_delete(false);
          void handle_bulk_delete();
        }}
        title={t("settings.delete_forwarding_rule_title")}
        variant="danger"
      />
    </UpgradeGate>
  );
}
