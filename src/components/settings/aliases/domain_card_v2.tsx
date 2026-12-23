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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { useEffect, useState, type CSSProperties } from "react";
import { FLOATING_ROW_CLASS } from "./domain_purchase_flow/shared";
import {
  GlobeAltIcon,
  ArrowRightIcon,
  ArrowPathIcon,
  CalendarDaysIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";
import {
  CheckCircleIcon as StatusCheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ExclamationCircleIcon as StatusFailedIcon,
  ExclamationTriangleIcon as StatusWarningIcon,
} from "@heroicons/react/16/solid";
import { Button, Island, Switch, Tooltip } from "@aster/ui";

import { DnsRecordCard } from "./dns_record_card";
import { RecordStatusChip } from "./record_status_chip";
import { BimiRow } from "./bimi/bimi_row";
import { MtaStsRow } from "./mta_sts/mta_sts_row";

import type { TranslationKey } from "@/lib/i18n/types";
import { use_i18n } from "@/lib/i18n/context";
import { Spinner } from "@/components/ui/spinner";
import {
  get_grace_days_remaining,
  get_status_label,
  update_domain,
  rotate_dkim,
  get_dns_records,
  trigger_verification,
  type CustomDomain,
  type DnsRecord,
} from "@/services/api/domains";
import {
  domain_receives_mail,
  domain_verification_outcome,
} from "@/components/settings/aliases/domain_verification_outcome";
import { show_toast } from "@/components/toast/simple_toast";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";

interface DomainCardV2Props {
  domain: CustomDomain;
  on_setup: (domain: CustomDomain) => void;
  on_delete: (id: string) => void;
  on_domains_changed: () => void;
  deleting: boolean;
  on_manage?: (tab: "dns" | "registration") => void;
}

const STATUS_TIP_KEYS: Record<string, TranslationKey> = {
  pending: "settings.status_pending_tip",
  verifying: "settings.status_verifying_tip",
  dns_pending: "settings.status_dns_pending_tip",
  suspended: "settings.status_suspended_tip",
  failed: "settings.status_failed_tip",
};

function get_status_text_class(status: string): string {
  switch (status) {
    case "pending":
    case "verifying":
    case "dns_pending":
      return "text-amber-700 dark:text-amber-400";
    case "suspended":
    case "failed":
      return "text-red-600 dark:text-red-400";
    default:
      return "text-txt-secondary";
  }
}

export function DomainCardV2({
  domain,
  on_setup,
  on_delete,
  on_domains_changed,
  deleting,
  on_manage,
}: DomainCardV2Props) {
  const { t } = use_i18n();
  const is_shared = domain.is_shared === true;
  const [expanded, set_expanded] = useState(false);
  const [show_advanced, set_show_advanced] = useState(false);
  const [dkim_rotating, set_dkim_rotating] = useState(false);
  const [dkim_rotate_confirm_open, set_dkim_rotate_confirm_open] =
    useState(false);
  const dns_managed_by_aster = domain.is_purchased === true;
  const [rotated_dkim_record, set_rotated_dkim_record] =
    useState<DnsRecord | null>(null);
  const [dns_records, set_dns_records] = useState<DnsRecord[] | null>(null);
  const [dns_loading, set_dns_loading] = useState(false);
  const [show_dns, set_show_dns] = useState(false);
  const [verifying, set_verifying] = useState(false);

  const [catch_all_pending, set_catch_all_pending] = useState<boolean | null>(
    null,
  );
  const [catch_all_saving, set_catch_all_saving] = useState(false);

  useEffect(() => {
    if (
      catch_all_pending !== null &&
      domain.catch_all_enabled === catch_all_pending
    )
      set_catch_all_pending(null);
  }, [domain.catch_all_enabled, catch_all_pending]);

  const core_pending =
    !domain.txt_verified ||
    !domain.mx_verified ||
    !domain.spf_verified ||
    !domain.dkim_verified;

  const verification_count = [
    domain.txt_verified,
    domain.mx_verified,
    domain.spf_verified,
    domain.dkim_verified,
    domain.dmarc_configured,
  ].filter(Boolean).length;

  const handle_toggle_catch_all = async () => {
    if (catch_all_saving) return;

    const next_enabled = !(catch_all_pending ?? domain.catch_all_enabled);

    set_catch_all_saving(true);
    set_catch_all_pending(next_enabled);

    try {
      const response = await update_domain(domain.id, {
        catch_all_enabled: next_enabled,
      });

      if (!response.error) {
        on_domains_changed();
        show_toast(
          next_enabled
            ? t("settings.catch_all_enabled_toast")
            : t("settings.catch_all_disabled"),
          "success",
        );
      } else {
        set_catch_all_pending(null);
        show_toast(t("common.something_went_wrong"), "error");
      }
    } catch (err) {
      set_catch_all_pending(null);
      if (import.meta.env.DEV) console.error(err);
      show_toast(t("common.something_went_wrong"), "error");
    } finally {
      set_catch_all_saving(false);
    }
  };

  const handle_rotate_dkim = async () => {
    set_dkim_rotate_confirm_open(false);
    set_dkim_rotating(true);
    try {
      const response = await rotate_dkim(domain.id);

      if (response.data?.success) {
        if (response.data.dns_auto_published === true) {
          set_rotated_dkim_record(null);
          show_toast(t("settings.dkim_rotated_auto_published"), "success");
        } else {
          set_rotated_dkim_record(response.data.dns_record);
          show_toast(t("settings.dkim_rotated"), "success");
        }
        if (dns_records) {
          const refreshed = await get_dns_records(domain.id);

          if (refreshed.data) set_dns_records(refreshed.data.records);
        }
        on_domains_changed();
      } else {
        show_toast(t("common.something_went_wrong"), "error");
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error(err);
      show_toast(t("common.something_went_wrong"), "error");
    } finally {
      set_dkim_rotating(false);
    }
  };

  const handle_short_key_record = (record: DnsRecord) => {
    set_rotated_dkim_record(null);
    set_dns_records((current) =>
      current
        ? current.map((r) => (r.purpose === record.purpose ? record : r))
        : current,
    );
    on_domains_changed();
  };

  const handle_verify = async () => {
    set_verifying(true);
    try {
      const response = await trigger_verification(domain.id);

      if (response.data) {
        const outcome = domain_verification_outcome(response.data);

        if (outcome !== "verified") {
          show_toast(
            response.data.message || t("settings.verification_failed_retry"),
            outcome === "receiving" ? "info" : "warning",
          );
        }
        if (dns_records) {
          const refreshed = await get_dns_records(domain.id);

          if (refreshed.data) set_dns_records(refreshed.data.records);
        }
        on_domains_changed();
      } else {
        show_toast(t("settings.verification_failed_retry"), "error");
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error(err);
      show_toast(t("settings.verification_failed_retry"), "error");
    } finally {
      set_verifying(false);
    }
  };

  const handle_view_dns = async () => {
    if (show_dns) {
      set_show_dns(false);

      return;
    }

    if (!dns_records) {
      set_dns_loading(true);
      try {
        const response = await get_dns_records(domain.id);

        if (response.data) {
          set_dns_records(response.data.records);
        } else {
          show_toast(t("common.something_went_wrong"), "error");
        }
      } catch (err) {
        if (import.meta.env.DEV) console.error(err);
        show_toast(t("common.something_went_wrong"), "error");
      } finally {
        set_dns_loading(false);
      }
    }

    set_show_dns(true);
  };

  const show_setup_action = !is_shared && domain.status !== "active";
  const show_verify_action =
    !is_shared && domain.status === "active" && core_pending;
  const has_action = show_setup_action || show_verify_action;

  const meta_items: {
    key: string;
    label: string;
    class_name: string;
    style?: CSSProperties;
    icon?: "verified" | "warning" | "failed";
    tip?: string;
  }[] = [];

  if (is_shared) {
    meta_items.push({
      key: "shared",
      label: domain.shared_from
        ? t("settings.domain_shared_by", { owner: domain.shared_from })
        : t("settings.domain_shared_label"),
      class_name: "font-medium text-txt-secondary",
    });
  }
  if (domain.status === "active") {
    meta_items.push({
      key: "status",
      label: get_status_label(domain.status, t),
      class_name: core_pending
        ? `font-semibold ${get_status_text_class("pending")}`
        : "font-semibold text-green-600 dark:text-green-400",
      icon: core_pending ? "warning" : "verified",
      tip: core_pending
        ? t("settings.status_active_attention_tip")
        : t("settings.status_active_tip"),
    });
  }
  if (domain.status !== "active") {
    meta_items.push({
      key: "status",
      label: get_status_label(domain.status, t),
      class_name: `font-semibold ${get_status_text_class(domain.status)}`,
      icon:
        domain.status === "suspended" || domain.status === "failed"
          ? "failed"
          : "warning",
      tip: t(STATUS_TIP_KEYS[domain.status] ?? "settings.status_pending_tip"),
    });
    meta_items.push({
      key: "count",
      label: t("settings.verified_count", { count: verification_count }),
      class_name: "text-txt-muted",
    });
  }
  if (domain.downgrade_grace_expires_at) {
    meta_items.push({
      key: "grace",
      label: t("settings.domain_grace_days", {
        days: String(
          get_grace_days_remaining(domain.downgrade_grace_expires_at),
        ),
      }),
      class_name: "font-semibold",
      style: { color: "var(--color-warning)" },
    });
  }

  return (
    <>
      <Island
        className={`@container overflow-hidden !border-0 ${FLOATING_ROW_CLASS} !rounded-[4px] first:!rounded-t-[20px] last:!rounded-b-[20px]`}
      >
        <div
          className={`relative grid grid-cols-[1.5rem_1.25rem_minmax(0,1fr)_auto] items-center gap-x-3 p-4 transition-colors duration-150 hover:bg-[var(--aster-field-hover)] ${has_action ? "@lg:grid-cols-[1.5rem_1.25rem_minmax(0,1fr)_auto_auto]" : ""}`}
        >
          <button
            aria-expanded={expanded}
            aria-label={domain.domain_name}
            className="absolute inset-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
            type="button"
            onClick={() => set_expanded(!expanded)}
          />

          <span className="pointer-events-none relative flex size-6 items-center justify-center">
            <ChevronRightIcon
              className={`size-4 text-txt-muted transition-transform duration-150 ${expanded ? "rotate-90" : "rtl:-scale-x-100"}`}
            />
          </span>

          <GlobeAltIcon className="pointer-events-none relative size-5 text-txt-muted" />

          <div className="pointer-events-none relative min-w-0">
            <p className="text-sm font-medium truncate text-txt-primary">
              {domain.domain_name}
            </p>
            {meta_items.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mt-0.5 text-xs">
                {meta_items.map((item, index) => (
                  <span
                    key={item.key}
                    className="inline-flex items-center gap-x-1.5"
                  >
                    {index > 0 && (
                      <span aria-hidden="true" className="text-txt-muted">
                        ·
                      </span>
                    )}
                    {item.tip ? (
                      <Tooltip tip={item.tip}>
                        <span
                          className={`pointer-events-auto cursor-default inline-flex items-center gap-1 whitespace-nowrap ${item.class_name}`}
                          style={item.style}
                        >
                          {item.icon === "verified" && (
                            <StatusCheckIcon className="size-3.5 shrink-0" />
                          )}
                          {item.icon === "warning" && (
                            <StatusWarningIcon className="size-3.5 shrink-0" />
                          )}
                          {item.icon === "failed" && (
                            <StatusFailedIcon className="size-3.5 shrink-0" />
                          )}
                          {item.label}
                        </span>
                      </Tooltip>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 whitespace-nowrap ${item.class_name}`}
                        style={item.style}
                      >
                        {item.icon === "verified" && (
                          <StatusCheckIcon className="size-3.5 shrink-0" />
                        )}
                        {item.icon === "warning" && (
                          <StatusWarningIcon className="size-3.5 shrink-0" />
                        )}
                        {item.icon === "failed" && (
                          <StatusFailedIcon className="size-3.5 shrink-0" />
                        )}
                        {item.label}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            )}
            {domain.status !== "active" &&
              domain_receives_mail(domain.status) && (
                <p className="text-xs mt-0.5 text-txt-muted">
                  {t("settings.domain_receives_mail_send_pending")}
                </p>
              )}
            {domain.downgrade_grace_expires_at && (
              <p className="text-xs mt-0.5 text-amber-700 dark:text-amber-400">
                {t("settings.domain_grace_upgrade_hint")}
              </p>
            )}
          </div>

          {has_action && (
            <div className="relative col-start-3 col-span-2 row-start-2 mt-2.5 flex @lg:col-start-4 @lg:col-span-1 @lg:row-start-1 @lg:mt-0">
              {show_setup_action ? (
                <Button
                  className="shrink-0 whitespace-nowrap"
                  size="md"
                  variant="secondary"
                  onClick={() => on_setup(domain)}
                >
                  {t("settings.continue_setup")}
                  <ArrowRightIcon className="w-4 h-4 rtl:-scale-x-100" />
                </Button>
              ) : (
                <Button
                  className="shrink-0 whitespace-nowrap"
                  disabled={verifying}
                  size="md"
                  variant="secondary"
                  onClick={handle_verify}
                >
                  <ArrowPathIcon
                    className={`w-4 h-4 ${verifying ? "animate-spin" : ""}`}
                  />
                  {t("settings.verify_all_records")}
                </Button>
              )}
            </div>
          )}

          {!is_shared && (
            <Button
              aria-label={t("common.delete")}
              className={`trash_btn relative row-start-1 col-start-4 text-txt-secondary hover:text-txt-primary hover:bg-[var(--aster-hover)] ${has_action ? "@lg:col-start-5" : ""}`}
              disabled={deleting}
              size="icon"
              variant="ghost"
              onClick={() => on_delete(domain.id)}
            >
              {deleting ? (
                <Spinner size="md" />
              ) : (
                <TrashIcon className="w-4 h-4" />
              )}
            </Button>
          )}
        </div>
      </Island>

      {expanded && (
        <div
          className={`aster_island_panel ${FLOATING_ROW_CLASS} !rounded-[4px] last:!rounded-b-[20px]`}
        >
          <div className="flex flex-col gap-4 p-4">
            <div className="flex flex-wrap gap-2">
              {[
                {
                  label: "TXT" as const,
                  verified: domain.txt_verified,
                  tip: "common.dns_check_txt_tip" as const,
                },
                {
                  label: "MX" as const,
                  verified: domain.mx_verified,
                  tip: "common.dns_check_mx_tip" as const,
                },
                {
                  label: "SPF" as const,
                  verified: domain.spf_verified,
                  tip: "common.dns_check_spf_tip" as const,
                },
                {
                  label: "DKIM" as const,
                  verified: domain.dkim_verified,
                  tip: "common.dns_check_dkim_tip" as const,
                },
                {
                  label: "DMARC" as const,
                  verified: domain.dmarc_configured,
                  tip: "common.dns_check_dmarc_tip" as const,
                },
              ].map(({ label, verified, tip }) => (
                <RecordStatusChip
                  about={tip}
                  key={label}
                  label={label}
                  status={verified ? "verified" : "warning"}
                />
              ))}
            </div>

            {is_shared && (
              <p className="text-[13px] leading-5 text-txt-muted">
                {t("settings.domain_shared_hint")}
              </p>
            )}

            {!is_shared &&
              domain.status !== "active" &&
              verification_count < 5 && (
                <p className="text-[13px] leading-5 text-txt-muted">
                  {t("settings.domain_pending_hint")}
                </p>
              )}

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  disabled={dns_loading}
                  size="md"
                  variant="secondary"
                  onClick={handle_view_dns}
                >
                  {dns_loading ? (
                    <ArrowPathIcon className="w-4 h-4 animate-spin" />
                  ) : (
                    <GlobeAltIcon className="w-4 h-4" />
                  )}
                  {show_dns
                    ? t("settings.domain_action_hide_records")
                    : t("settings.view_dns_records")}
                </Button>
                {!is_shared && (
                  <Button
                    disabled={verifying}
                    size="md"
                    variant="secondary"
                    onClick={handle_verify}
                  >
                    <ArrowPathIcon
                      className={`w-4 h-4 ${verifying ? "animate-spin" : ""}`}
                    />
                    {t("settings.verify_all_records")}
                  </Button>
                )}
                {!is_shared && on_manage && (
                  <>
                    <Button
                      size="md"
                      variant="secondary"
                      onClick={() => on_manage("dns")}
                    >
                      <PencilSquareIcon className="w-4 h-4" />
                      {t("settings.domain_action_manage_dns")}
                    </Button>
                    <Button
                      size="md"
                      variant="secondary"
                      onClick={() => on_manage("registration")}
                    >
                      <CalendarDaysIcon className="w-4 h-4" />
                      {t("settings.domain_action_registration")}
                    </Button>
                  </>
                )}
              </div>

              {show_dns && dns_records && (
                <div className="space-y-3">
                  {dns_records.map((record, index) => (
                    <DnsRecordCard
                      key={index}
                      domain_id={is_shared ? undefined : domain.id}
                      record={record}
                      on_record_replaced={handle_short_key_record}
                    />
                  ))}
                </div>
              )}

              {!is_shared && domain.bimi_available === true && (
                <BimiRow domain={domain} on_changed={on_domains_changed} />
              )}

              {!is_shared && domain.mta_sts_available === true && (
                <MtaStsRow domain={domain} on_changed={on_domains_changed} />
              )}

              {!is_shared && domain.status === "active" && (
                <>
                  <button
                    className="flex items-center gap-2 text-sm font-medium text-txt-secondary hover:text-txt-primary transition-colors mb-3"
                    type="button"
                    onClick={() => set_show_advanced(!show_advanced)}
                  >
                    {show_advanced ? (
                      <ChevronDownIcon className="w-4 h-4" />
                    ) : (
                      <ChevronRightIcon className="w-4 h-4 rtl:-scale-x-100" />
                    )}
                    {t("settings.advanced_settings")}
                  </button>

                  {show_advanced && (
                    <div className="space-y-4 ps-6">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-txt-primary">
                            {t("settings.catch_all_label")}
                          </p>
                          <p className="text-xs mt-0.5 text-txt-muted">
                            {t("settings.catch_all_description")}
                          </p>
                        </div>
                        <Switch
                          aria-label={t("settings.catch_all_label")}
                          checked={
                            catch_all_pending ?? domain.catch_all_enabled
                          }
                          disabled={catch_all_saving}
                          size="lg"
                          onCheckedChange={handle_toggle_catch_all}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-txt-primary">
                            {t("settings.rotate_dkim_key")}
                          </p>
                          <p className="text-xs mt-0.5 text-txt-muted">
                            {t(
                              dns_managed_by_aster
                                ? "settings.rotate_dkim_description_managed"
                                : "settings.rotate_dkim_description",
                            )}
                          </p>
                        </div>
                        <Button
                          disabled={dkim_rotating}
                          variant="outline"
                          onClick={() => set_dkim_rotate_confirm_open(true)}
                        >
                          <ArrowPathIcon
                            className={`w-3.5 h-3.5 ${dkim_rotating ? "animate-spin" : ""}`}
                          />
                          {t("settings.rotate_label")}
                        </Button>
                      </div>

                      {rotated_dkim_record && (
                        <div className="space-y-2">
                          <div
                            className="p-3 rounded-lg border"
                            data-testid="dkim_rotated_banner"
                            style={{
                              backgroundColor: "var(--color-warning)",
                              borderColor: "var(--color-warning)",
                              color: "#1a1200",
                            }}
                          >
                            <p className="text-sm font-semibold">
                              {t("settings.dkim_rotated_warning_title")}
                            </p>
                            <p className="text-xs mt-1">
                              {t("settings.dkim_rotated_warning_body")}
                            </p>
                          </div>
                          <DnsRecordCard record={rotated_dkim_record} />
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal
        confirm_text={t("settings.rotate_label")}
        is_loading={dkim_rotating}
        is_open={dkim_rotate_confirm_open}
        message={
          dns_managed_by_aster
            ? t("settings.rotate_dkim_confirm_managed", {
                domain: domain.domain_name,
              })
            : t("settings.rotate_dkim_confirm_manual", {
                domain: domain.domain_name,
              })
        }
        on_cancel={() => set_dkim_rotate_confirm_open(false)}
        on_confirm={handle_rotate_dkim}
        title={t("settings.rotate_dkim_confirm_title")}
        variant={dns_managed_by_aster ? "info" : "warning"}
      />
    </>
  );
}
