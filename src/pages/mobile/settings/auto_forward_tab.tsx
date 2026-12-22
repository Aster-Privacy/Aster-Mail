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
import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import {
  PlusIcon,
  TrashIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { use_i18n } from "@/lib/i18n/context";
import { Spinner } from "@/components/ui/spinner";
import { show_toast } from "@/components/toast/simple_toast";
import { held_of } from "@/services/guard/held_outcome";
import {
  list_forwarding_rules,
  create_forwarding_rule,
  update_forwarding_rule,
  delete_forwarding_rule,
  toggle_forwarding_rule,
  type ForwardingRuleResponse,
  type ForwardingCondition,
  type ForwardingDestinationStatus,
} from "@/services/api/auto_forward";
import { ForwardingRuleBuilder } from "@/components/settings/forwarding_rule_builder";
import {
  awaiting_code_addresses,
  forwarding_rule_state,
  removed_forwarding_destinations,
  send_error_key,
  use_forwarding_destination_confirm,
  type DestinationUpdate,
} from "@/components/settings/forwarding_destination_confirm";
import { ignore_error } from "@/lib/ignore_error";
import { app_locale, get_display_time_zone } from "@/utils/date_format";

export function AutoForwardTab() {
  const { t } = use_i18n();
  const [rules, set_rules] = useState<ForwardingRuleResponse[]>([]);
  const [rules_loading, set_rules_loading] = useState(true);
  const [rules_load_failed, set_rules_load_failed] = useState(false);
  const [rules_reload_token, set_rules_reload_token] = useState(0);
  const [show_rule_builder, set_show_rule_builder] = useState(false);
  const [editing_rule, set_editing_rule] =
    useState<ForwardingRuleResponse | null>(null);
  const [is_saving_rule, set_is_saving_rule] = useState(false);
  const [is_deleting_rule, set_is_deleting_rule] = useState(false);
  const [confirm_delete_rule, set_confirm_delete_rule] =
    useState<ForwardingRuleResponse | null>(null);

  const pending_destinations = useCallback(
    (rule: ForwardingRuleResponse): ForwardingDestinationStatus[] =>
      (rule.destinations ?? []).filter((d) => !d.confirmed),
    [],
  );

  const notify_saved = useCallback(
    (rule: ForwardingRuleResponse, created: boolean) => {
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
    },
    [pending_destinations, t],
  );

  const apply_destination_update = useCallback(
    (rule_id: string, address: string, update: DestinationUpdate) => {
      set_rules((prev) =>
        prev.map((rule) => {
          if (rule.id !== rule_id) return rule;
          const destinations = (rule.destinations ?? []).map((d) =>
            d.address === address
              ? {
                  ...d,
                  confirmed: update.confirmed ?? d.confirmed,
                  send_error:
                    update.send_error === undefined
                      ? d.send_error
                      : update.send_error,
                }
              : d,
          );

          return {
            ...rule,
            destinations,
            pending_confirmation: destinations.some((d) => !d.confirmed),
          };
        }),
      );
    },
    [],
  );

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

  useEffect(() => {
    let cancelled = false;

    async function load_rules() {
      set_rules_loading(true);
      try {
        const result = await list_forwarding_rules();

        if (cancelled) return;
        if (result.data) {
          set_rules(result.data);
          set_rules_load_failed(false);
        } else {
          set_rules_load_failed(true);
        }
      } catch (caught) {
        ignore_error(
          "pages/mobile/settings/auto_forward_tab:load_rules",
          caught,
        );
        if (!cancelled) set_rules_load_failed(true);
      } finally {
        if (!cancelled) set_rules_loading(false);
      }
    }
    load_rules();

    return () => {
      cancelled = true;
    };
  }, [rules_reload_token]);

  const handle_toggle_rule = useCallback(
    async (rule: ForwardingRuleResponse) => {
      const new_enabled = !rule.is_enabled;

      set_rules((prev) =>
        prev.map((r) =>
          r.id === rule.id ? { ...r, is_enabled: new_enabled } : r,
        ),
      );
      try {
        const result = await toggle_forwarding_rule(rule.id, new_enabled);

        if (held_of(result)) {
          set_rules((prev) =>
            prev.map((r) =>
              r.id === rule.id ? { ...r, is_enabled: !new_enabled } : r,
            ),
          );
        } else if (result.error) {
          set_rules((prev) =>
            prev.map((r) =>
              r.id === rule.id ? { ...r, is_enabled: !new_enabled } : r,
            ),
          );
          show_toast(t("common.failed_to_update_rule"), "error");
        }
      } catch {
        set_rules((prev) =>
          prev.map((r) =>
            r.id === rule.id ? { ...r, is_enabled: !new_enabled } : r,
          ),
        );
        show_toast(t("common.failed_to_update_rule"), "error");
      }
    },
    [t],
  );

  const handle_delete_rule = useCallback(
    async (rule: ForwardingRuleResponse) => {
      set_is_deleting_rule(true);
      try {
        const result = await delete_forwarding_rule(rule.id);

        if (held_of(result)) {
          return;
        }
        if (result.data?.success) {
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
        set_is_deleting_rule(false);
      }
    },
    [t],
  );

  const handle_save_rule = useCallback(
    async (
      name: string,
      forward_to: string[],
      conditions: ForwardingCondition[],
      keep_copy: boolean,
    ) => {
      set_is_saving_rule(true);
      try {
        if (editing_rule) {
          const result = await update_forwarding_rule(
            editing_rule.id,
            name,
            forward_to,
            conditions,
            keep_copy,
            undefined,
            undefined,
            removed_forwarding_destinations(
              editing_rule.forward_to,
              forward_to,
            ),
          );

          if (held_of(result)) {
            set_show_rule_builder(false);
            set_editing_rule(null);
          } else if (result.data) {
            set_rules((prev) =>
              prev.map((r) => (r.id === editing_rule.id ? result.data! : r)),
            );
            notify_saved(result.data, false);
            set_show_rule_builder(false);
            set_editing_rule(null);
          } else {
            show_toast(
              result.error || t("common.something_went_wrong_try_again"),
              "error",
            );
          }
        } else {
          const result = await create_forwarding_rule(
            name,
            forward_to,
            conditions,
            keep_copy,
          );

          if (held_of(result)) {
            set_show_rule_builder(false);
            set_editing_rule(null);
          } else if (result.data) {
            set_rules((prev) => [result.data!, ...prev]);
            notify_saved(result.data, true);
            set_show_rule_builder(false);
            set_editing_rule(null);
          } else {
            show_toast(
              result.error || t("common.something_went_wrong_try_again"),
              "error",
            );
          }
        }
      } finally {
        set_is_saving_rule(false);
      }
    },
    [editing_rule, notify_saved, t],
  );

  const get_condition_summary = useCallback(
    (conditions: ForwardingCondition[]): string => {
      if (
        conditions.length === 0 ||
        conditions.some((c) => c.field === "all")
      ) {
        return t("settings.all_emails_filter");
      }

      return conditions
        .map((c) => `${c.field} ${c.operator.replace("_", " ")} "${c.value}"`)
        .join(" & ");
    },
    [t],
  );

  const format_rule_date = useCallback((date_string: string) => {
    return new Date(date_string).toLocaleDateString(app_locale(), {
      timeZone: get_display_time_zone(),
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }, []);

  return (
    <>
      <div className="px-4 pt-3">
        <button
          className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-semibold text-[var(--accent-fg,#ffffff)]"
          style={{
            background:
              "linear-gradient(180deg, var(--accent-mix-w80, #629bf8) 0%, var(--accent-color) 50%, var(--accent-mix-b80, #2f68c5) 100%)",
            boxShadow:
              "0 2px 4px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.15)",
          }}
          type="button"
          onClick={() => {
            set_editing_rule(null);
            set_show_rule_builder(true);
          }}
        >
          <PlusIcon className="h-4 w-4" />
          {t("settings.add_rule")}
        </button>
      </div>

      {rules_loading ? (
        <div className="flex items-center justify-center py-12">
          <Spinner size="md" />
        </div>
      ) : rules_load_failed && rules.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 px-8 pt-12">
          <p className="text-center text-[14px] text-[var(--mobile-text-muted)]">
            {t("common.something_went_wrong_try_again")}
          </p>
          <button
            className="rounded-[var(--aster-radius-control)] bg-[var(--mobile-bg-card-hover)] px-4 py-2 text-[13px] font-medium text-[var(--mobile-text-primary)]"
            type="button"
            onClick={() => set_rules_reload_token((prev) => prev + 1)}
          >
            {t("common.retry")}
          </button>
        </div>
      ) : rules.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 px-8 pt-12">
          <ArrowTopRightOnSquareIcon className="h-16 w-16 text-[var(--mobile-text-muted)] opacity-40" />
          <p className="text-center text-[14px] text-[var(--mobile-text-muted)]">
            {t("settings.no_forwarding_rules")}
          </p>
          <p className="text-center text-[12px] text-[var(--mobile-text-muted)]">
            {t("settings.auto_forward_description")}
          </p>
        </div>
      ) : (
        <div className="px-4 pt-3 space-y-2">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="rounded-2xl bg-[var(--mobile-bg-card)] overflow-hidden"
            >
              <div className="px-4 py-3 flex items-center gap-3">
                <ArrowTopRightOnSquareIcon className="w-4.5 h-4.5 shrink-0 text-[var(--mobile-text-muted)]" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="max-w-full shrink-0 truncate text-[15px] font-medium text-[var(--mobile-text-primary)]">
                      {rule.name}
                    </p>
                    {forwarding_rule_state(rule) !== "pending" && (
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded-full font-medium shrink-0"
                        style={{
                          backgroundColor: rule.is_enabled
                            ? "rgba(34, 197, 94, 0.15)"
                            : "rgba(245, 158, 11, 0.15)",
                          color: rule.is_enabled
                            ? "rgb(34, 197, 94)"
                            : "rgb(245, 158, 11)",
                        }}
                      >
                        {rule.is_enabled
                          ? t("common.active")
                          : t("common.paused")}
                      </span>
                    )}
                    {rule.keep_copy && (
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded-full font-medium shrink-0"
                        style={{
                          backgroundColor:
                            "color-mix(in srgb, var(--accent-color) 15%, transparent)",
                          color: "var(--accent-color)",
                        }}
                      >
                        {t("settings.keeps_copy")}
                      </span>
                    )}
                    {pending_destinations(rule).length > 0 && (
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded-full font-medium shrink-0"
                        style={{
                          backgroundColor: "rgba(245, 158, 11, 0.15)",
                          color: "rgb(245, 158, 11)",
                        }}
                      >
                        {t("settings.forwarding_pending_verification")}
                      </span>
                    )}
                  </div>
                  {rule.conditions_readable === false ? (
                    <p className="text-[12px] text-[var(--mobile-text-muted)] mt-0.5">
                      {t("settings.forwarding_conditions_unreadable")}
                    </p>
                  ) : (
                    <p className="text-[12px] text-[var(--mobile-text-muted)] truncate mt-0.5">
                      {get_condition_summary(rule.conditions)} →{" "}
                      {rule.forward_to.join(", ")}
                    </p>
                  )}
                  {pending_destinations(rule).length > 0 && (
                    <div className="mt-1">
                      {awaiting_code_addresses(rule.destinations).length >
                        0 && (
                        <p className="text-[11px] text-[var(--mobile-text-muted)]">
                          {t("settings.forwarding_awaiting_verification", {
                            addresses: awaiting_code_addresses(
                              rule.destinations,
                            ).join(", "),
                          })}
                        </p>
                      )}
                      {pending_destinations(rule).map((destination) => (
                        <MobilePendingDestination
                          key={destination.address}
                          destination={destination}
                          rule_id={rule.id}
                          on_changed={(update) =>
                            apply_destination_update(
                              rule.id,
                              destination.address,
                              update,
                            )
                          }
                        />
                      ))}
                    </div>
                  )}
                  {rule.forwarded_count > 0 && (
                    <p className="text-[11px] text-[var(--mobile-text-muted)] mt-0.5">
                      {t("mail.forwarded_count", {
                        count: rule.forwarded_count,
                      })}
                      {rule.last_forwarded_at &&
                        ` · ${format_rule_date(rule.last_forwarded_at)}`}
                    </p>
                  )}
                </div>
              </div>
              <div className="px-4 py-2.5 border-t border-[var(--mobile-border)] flex gap-2">
                <button
                  className="flex-1 rounded-xl py-2 text-[13px] font-medium text-[var(--mobile-text-secondary)] bg-[var(--mobile-bg-card-hover)]"
                  type="button"
                  onClick={() => {
                    set_editing_rule(rule);
                    set_show_rule_builder(true);
                  }}
                >
                  {t("common.edit")}
                </button>
                <button
                  className="flex-1 rounded-xl py-2 text-[13px] font-medium text-[var(--mobile-text-secondary)] bg-[var(--mobile-bg-card-hover)]"
                  type="button"
                  onClick={() => handle_toggle_rule(rule)}
                >
                  {rule.is_enabled ? t("common.disable") : t("common.enable")}
                </button>
                <button
                  className="rounded-xl px-3 py-2 text-[13px] font-medium text-[var(--mobile-danger)] bg-[var(--mobile-bg-card-hover)] disabled:opacity-50"
                  disabled={is_deleting_rule}
                  type="button"
                  onClick={() => set_confirm_delete_rule(rule)}
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {show_rule_builder && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center aster_scrim"
          onClick={() => {
            set_show_rule_builder(false);
            set_editing_rule(null);
          }}
        >
          <motion.div
            animate={{ y: 0 }}
            className="w-full max-w-lg rounded-t-3xl bg-[var(--mobile-bg-card)] px-5 pt-5 pb-8 max-h-[90vh] overflow-y-auto"
            exit={{ y: "100%" }}
            initial={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[var(--mobile-text-muted)] opacity-30" />
            <h3 className="text-[17px] font-semibold text-[var(--mobile-text-primary)] mb-4">
              {editing_rule
                ? t("settings.edit_forwarding_rule")
                : t("settings.create_forwarding_rule")}
            </h3>
            <ForwardingRuleBuilder
              key={editing_rule?.id ?? "new"}
              initial_conditions={editing_rule?.conditions}
              initial_forward_to={editing_rule?.forward_to}
              initial_keep_copy={editing_rule?.keep_copy}
              initial_name={editing_rule?.name}
              is_saving={is_saving_rule}
              on_cancel={() => {
                set_show_rule_builder(false);
                set_editing_rule(null);
              }}
              on_save={handle_save_rule}
            />
          </motion.div>
        </div>
      )}
      <ConfirmationModal
        confirm_text={t("common.delete")}
        is_open={confirm_delete_rule !== null}
        message={t("settings.delete_forwarding_rule_message")}
        on_cancel={() => set_confirm_delete_rule(null)}
        on_confirm={() => {
          const rule = confirm_delete_rule;

          set_confirm_delete_rule(null);
          if (rule) handle_delete_rule(rule);
        }}
        title={t("settings.delete_forwarding_rule_title")}
        variant="danger"
      />
    </>
  );
}

function MobilePendingDestination({
  rule_id,
  destination,
  on_changed,
}: {
  rule_id: string;
  destination: ForwardingDestinationStatus;
  on_changed: (update: DestinationUpdate) => void;
}) {
  const { t } = use_i18n();
  const state = use_forwarding_destination_confirm(
    rule_id,
    destination.address,
    on_changed,
  );
  const error_key = send_error_key(destination.send_error);

  return (
    <form
      className="mt-1.5 flex flex-col gap-1.5"
      onSubmit={(event) => {
        event.preventDefault();
        state.confirm();
      }}
    >
      {error_key && (
        <p className="text-[11px] text-red-500" role="alert">
          {t(error_key, { address: destination.address })}
        </p>
      )}
      <div className="flex items-center gap-2">
        <input
          aria-label={t("settings.forwarding_enter_code", {
            address: destination.address,
          })}
          autoComplete="one-time-code"
          className="w-28 min-w-0 rounded-lg px-2.5 py-1.5 text-[13px] bg-[var(--mobile-bg-card-hover)] text-[var(--mobile-text-primary)] outline-none"
          inputMode="numeric"
          placeholder={t("settings.forwarding_code_placeholder")}
          value={state.code}
          onChange={(e) => state.set_code(e.target.value)}
        />
        <button
          className="rounded-lg px-3 py-1.5 text-[12px] font-medium text-[var(--accent-fg,#ffffff)] disabled:opacity-50"
          disabled={!state.can_confirm}
          style={{ backgroundColor: "var(--mobile-accent)" }}
          type="submit"
        >
          {state.is_confirming ? (
            <Spinner size="sm" />
          ) : (
            t("settings.forwarding_confirm_code")
          )}
        </button>
        <button
          className="whitespace-nowrap px-1 py-1.5 text-[12px] font-medium text-[var(--mobile-text-secondary)] disabled:opacity-50"
          disabled={state.is_resending || state.is_confirming}
          type="button"
          onClick={() => state.resend()}
        >
          {state.is_resending ? (
            <Spinner size="sm" />
          ) : (
            t("settings.forwarding_resend_code")
          )}
        </button>
      </div>
      {state.code_error && (
        <p className="text-[11px] text-red-500" role="alert">
          {state.code_error}
        </p>
      )}
    </form>
  );
}
