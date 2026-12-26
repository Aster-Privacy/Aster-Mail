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
import { useState, useEffect, useCallback, useRef } from "react";
import {
  InboxStackIcon,
  NoSymbolIcon,
  PaperAirplaneIcon,
  ShieldCheckIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";
import { Island, IslandRow, PillButton } from "@aster/ui";

import { ConsentGateDialog, FamilyLoadFailed } from "./filters";
import { FamilySkeletonRows, family_row_icon } from "./family_ui";

import { commit_on_enter } from "@/lib/commit_on_enter";
import { Input } from "@/components/ui/input";
import { InfoPopover } from "@/components/ui/info_popover";
import { BillingNotice } from "@/components/settings/billing/billing_layout";
import {
  get_data_retention,
  update_data_retention,
  type DataRetentionPolicy,
  type DataRetentionState,
  type RetentionAnswers,
} from "@/services/api/family_org";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { parse_bounded_int } from "@/lib/parse_bounded_int";
import type {} from "@/lib/i18n/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert_dialog";

function policy_only(state: DataRetentionState): DataRetentionPolicy {
  return {
    trash_retention_days: state.trash_retention_days,
    spam_retention_days: state.spam_retention_days,
    sent_retention_days: state.sent_retention_days,
    all_mail_retention_days: state.all_mail_retention_days,
    enforce_on_members: state.enforce_on_members,
  };
}

const MIN_RETENTION_DAYS = 1;
const MAX_RETENTION_DAYS = 3650;

export function RetentionContent({
  other_member_count,
  initial_retention,
}: {
  other_member_count: number;
  initial_retention?: DataRetentionState | null;
}) {
  const { t } = use_i18n();
  const [policy, set_policy] = useState<DataRetentionPolicy | null>(
    initial_retention ? policy_only(initial_retention) : null,
  );
  const [answers, set_answers] = useState<RetentionAnswers | null>(
    initial_retention?.member_answers ?? null,
  );
  const [server_policy, set_server_policy] =
    useState<DataRetentionPolicy | null>(policy);
  const [saving, set_saving] = useState(false);
  const [load_failed, set_load_failed] = useState(false);
  const [confirm_enforce, set_confirm_enforce] = useState(false);
  const [consent_open, set_consent_open] = useState(false);
  const [consent_payload, set_consent_payload] =
    useState<DataRetentionPolicy | null>(null);
  const [consent_sent_payload, set_consent_sent_payload] =
    useState<DataRetentionPolicy | null>(null);
  const save_timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending_policy = useRef<DataRetentionPolicy | null>(null);

  const load_policy = useCallback(() => {
    const fall_back = () => {
      set_load_failed(true);
    };

    set_load_failed(false);

    return get_data_retention()
      .then((r) => {
        if (r.data) {
          const loaded = policy_only(r.data);

          set_policy(loaded);
          set_server_policy(loaded);
          set_answers(r.data.member_answers ?? null);
        } else {
          fall_back();
        }
      })
      .catch(fall_back);
  }, []);

  useEffect(() => {
    if (initial_retention) return;

    void load_policy();
  }, [initial_retention, load_policy]);

  const persist = useCallback(
    async (next: DataRetentionPolicy) => {
      set_saving(true);
      try {
        const r = await update_data_retention(next);

        if (r.data) {
          const saved = policy_only(r.data);

          set_policy(saved);
          set_server_policy(saved);
          if (r.data.member_answers !== undefined || !saved.enforce_on_members)
            set_answers(r.data.member_answers ?? null);
          set_consent_sent_payload(null);
        } else {
          if (server_policy) set_policy(server_policy);
          show_toast(t("settings.fam_org_ret_save_failed"), "error");
        }
      } catch {
        if (server_policy) set_policy(server_policy);
        show_toast(t("settings.fam_org_ret_save_failed"), "error");
      } finally {
        set_saving(false);
      }
    },
    [t, server_policy],
  );

  const persist_ref = useRef(persist);

  persist_ref.current = persist;

  const apply = useCallback(
    (next: DataRetentionPolicy, debounce = false) => {
      set_policy(next);
      set_consent_sent_payload(null);
      if (other_member_count > 0 && next.enforce_on_members) {
        return;
      }
      if (save_timer.current) clearTimeout(save_timer.current);
      if (debounce) {
        pending_policy.current = next;
        save_timer.current = setTimeout(() => {
          pending_policy.current = null;
          persist(next);
        }, 600);
      } else {
        pending_policy.current = null;
        persist(next);
      }
    },
    [persist, other_member_count],
  );

  useEffect(
    () => () => {
      if (save_timer.current) clearTimeout(save_timer.current);

      const pending = pending_policy.current;

      pending_policy.current = null;
      if (pending) persist_ref.current(pending);
    },
    [],
  );

  if (!policy && load_failed)
    return <FamilyLoadFailed on_retry={() => void load_policy()} />;

  if (!policy) return <FamilySkeletonRows count={5} />;

  const has_enforce_draft =
    other_member_count > 0 &&
    !!policy.enforce_on_members &&
    server_policy !== null &&
    JSON.stringify(policy) !== JSON.stringify(server_policy);

  return (
    <div className="flex flex-col gap-4">
      <p className="ms-1 text-[13px] leading-relaxed text-txt-muted">
        {t("settings.fam_org_ret_intro")}
      </p>
      <Island divided className="overflow-hidden" padding="none">
        {[
          {
            key: "trash_retention_days" as const,
            icon: TrashIcon,
            label: t("settings.fam_org_ret_trash"),
            hint: t("settings.fam_org_ret_trash_hint"),
            info: t("settings.fam_org_ret_trash_info"),
          },
          {
            key: "spam_retention_days" as const,
            icon: NoSymbolIcon,
            label: t("settings.fam_org_ret_spam"),
            hint: t("settings.fam_org_ret_spam_hint"),
            info: t("settings.fam_org_ret_spam_info"),
          },
          {
            key: "sent_retention_days" as const,
            icon: PaperAirplaneIcon,
            label: t("settings.fam_org_ret_sent"),
            hint: t("settings.fam_org_ret_sent_hint"),
            info: t("settings.fam_org_ret_sent_info"),
          },
          {
            key: "all_mail_retention_days" as const,
            icon: InboxStackIcon,
            label: t("settings.fam_org_ret_all_mail"),
            hint: t("settings.fam_org_ret_all_mail_hint"),
            info: t("settings.fam_org_ret_all_mail_info"),
          },
        ].map(({ key, icon, label, hint, info }) => (
          <IslandRow
            key={key}
            description={hint}
            icon={family_row_icon(icon)}
            label={
              <span className="inline-flex items-center gap-1.5">
                {label}
                <InfoPopover description={info} title={label} />
              </span>
            }
            trailing={
              <span className="flex flex-shrink-0 items-center gap-2">
                <Input
                  aria-label={label}
                  className="aster_input_tonal w-20"
                  min="1"
                  placeholder={t("settings.fam_org_ret_off")}
                  type="number"
                  value={(policy[key] as number | null) ?? ""}
                  onBlur={(e) =>
                    apply({
                      ...policy,
                      [key]: parse_bounded_int(
                        e.target.value,
                        MIN_RETENTION_DAYS,
                        MAX_RETENTION_DAYS,
                      ),
                    })
                  }
                  onChange={(e) =>
                    set_policy({
                      ...policy,
                      [key]: parse_bounded_int(
                        e.target.value,
                        MIN_RETENTION_DAYS,
                        MAX_RETENTION_DAYS,
                      ),
                    })
                  }
                  onKeyDown={commit_on_enter}
                />
                <span className="text-[12.5px] text-txt-muted">
                  {t("settings.fam_org_ret_days")}
                </span>
              </span>
            }
          />
        ))}
        <IslandRow
          description={
            policy.enforce_on_members ? (
              <span
                className="font-medium"
                style={{ color: "var(--color-warning)" }}
              >
                {t("settings.fam_org_ret_enforce_on_desc")}
              </span>
            ) : (
              t("settings.fam_org_ret_enforce_off_desc")
            )
          }
          icon={family_row_icon(ShieldCheckIcon)}
          label={
            <span className="inline-flex items-center gap-1.5">
              {t("settings.fam_org_ret_enforce")}
              <InfoPopover
                description={t("settings.fam_org_ret_enforce_info_desc")}
                title={t("settings.fam_org_ret_enforce_info_title")}
              />
            </span>
          }
          toggle={{
            size: "lg",
            checked: policy.enforce_on_members,
            aria_label: t("settings.fam_org_ret_enforce"),
            on_change: (val) => {
              if (val) {
                if (other_member_count > 0) {
                  set_consent_payload({ ...policy, enforce_on_members: true });
                  set_consent_open(true);
                } else {
                  set_confirm_enforce(true);
                }
              } else {
                apply({ ...policy, enforce_on_members: false });
              }
            },
          }}
        />
      </Island>
      {other_member_count > 0 && (
        <p className="ms-1 text-[12.5px] text-txt-muted">
          {t("settings.fam_ret_save_withdraws")}
        </p>
      )}
      {answers && server_policy?.enforce_on_members && (
        <p className="ms-1 text-[12.5px] text-txt-muted">
          {t("settings.fam_ret_member_answers", {
            accepted: answers.accepted,
            waiting: answers.waiting,
            declined: answers.declined,
          })}
        </p>
      )}
      {consent_sent_payload ? (
        <BillingNotice title={t("settings.fam_consent_sent_toast")} />
      ) : has_enforce_draft ? (
        <BillingNotice title={t("settings.fam_ret_unsaved_consent")}>
          <PillButton
            size="sm"
            type="button"
            variant="ghost"
            onClick={() => set_policy(server_policy!)}
          >
            {t("settings.fam_org_sec_discard")}
          </PillButton>
          <PillButton
            size="sm"
            type="button"
            onClick={() => {
              set_consent_payload(policy);
              set_consent_open(true);
            }}
          >
            {t("settings.fam_ret_request_consent")}
          </PillButton>
        </BillingNotice>
      ) : null}
      {saving && (
        <p className="ms-1 text-[12.5px] text-txt-muted">
          {t("settings.fam_org_ret_saving")}
        </p>
      )}

      <AlertDialog
        open={confirm_enforce}
        onOpenChange={(open) => !open && set_confirm_enforce(false)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("settings.fam_org_ret_confirm_title")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("settings.fam_org_ret_confirm_body")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {t("settings.fam_org_ret_confirm_cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                set_confirm_enforce(false);
                apply({ ...policy, enforce_on_members: true });
              }}
            >
              {t("settings.fam_org_ret_confirm_action")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <ConsentGateDialog
        description={t("settings.fam_consent_retention_desc")}
        kind="retention_policy"
        member_count={other_member_count}
        on_close={() => {
          set_consent_open(false);
          set_consent_payload(null);
        }}
        on_sent={() => {
          set_consent_sent_payload(consent_payload);
          set_consent_payload(null);
        }}
        open={consent_open}
        payload={consent_payload}
      />
    </div>
  );
}
