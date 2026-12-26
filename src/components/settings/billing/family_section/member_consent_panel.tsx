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
import type {
  MemberConsentRequest,
  MemberRetentionPolicy,
} from "@/services/api/family_org";

import { useCallback, useEffect, useRef, useState } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import { PillButton } from "@aster/ui";

import { consent_change_lines, consent_kind_title } from "./consent_change_text";
import { FamilyLoadFailed } from "./filters";

import { retention_rule_lines } from "@/components/family/invitation_text";
import {
  BillingNotice,
  BillingSectionLabel,
} from "@/components/settings/billing/billing_layout";
import { show_toast } from "@/components/toast/simple_toast";
import { ButtonSpinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { ignore_error } from "@/lib/ignore_error";
import { format_date } from "@/services/api/billing";
import {
  MEMBER_RETENTION_PATH,
  answer_member_retention_rule,
  get_member_retention_policy,
  list_member_consent_requests,
  respond_consent_request,
} from "@/services/api/family_org";
import { request_cache } from "@/services/api/request_cache";

function AnswerButtons({
  is_busy,
  is_disabled,
  can_accept = true,
  on_answer,
}: {
  is_busy: boolean;
  is_disabled: boolean;
  can_accept?: boolean;
  on_answer: (accepted: boolean) => void;
}) {
  const { t } = use_i18n();

  return (
    <>
      {can_accept && (
        <PillButton
          disabled={is_disabled}
          leading={is_busy ? <ButtonSpinner /> : undefined}
          size="sm"
          type="button"
          onClick={() => on_answer(true)}
        >
          {t("settings.fam_consent_member_accept")}
        </PillButton>
      )}
      <PillButton
        disabled={is_disabled}
        leading={is_busy && !can_accept ? <ButtonSpinner /> : undefined}
        size="sm"
        type="button"
        variant="tonal"
        onClick={() => on_answer(false)}
      >
        {t("settings.fam_consent_member_decline")}
      </PillButton>
    </>
  );
}

function TextLines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <p key={index} className="break-words">
          {line}
        </p>
      ))}
    </>
  );
}

function is_in_future(date: string | null | undefined): boolean {
  return !!date && new Date(date).getTime() > Date.now();
}

function decline_line(
  t: ReturnType<typeof use_i18n>["t"],
  state: MemberRetentionPolicy["state"],
  is_waiting: boolean,
): string {
  if (is_waiting) return t("settings.fam_rule_decline_waiting");

  switch (state) {
    case "accepted":
      return t("settings.fam_rule_decline_keeps");
    case "legacy":
      return t("settings.fam_rule_decline_legacy");
    default:
      return t("settings.fam_rule_question_decline");
  }
}

function MemberRuleQuestion({ reload_count }: { reload_count: number }) {
  const { t } = use_i18n();
  const [policy, set_policy] = useState<MemberRetentionPolicy | null>(null);
  const [is_answering, set_is_answering] = useState(false);
  const latest_load = useRef(0);

  const load_policy = useCallback(async () => {
    latest_load.current += 1;
    const own_load = latest_load.current;

    try {
      const response = await get_member_retention_policy(true);

      if (own_load === latest_load.current && response.data) {
        set_policy(response.data);
      }
    } catch (caught) {
      ignore_error(
        "components/settings/billing/family_section/member_consent_panel:load_policy",
        caught,
      );
    }
  }, []);

  useEffect(() => {
    void load_policy();
  }, [load_policy, reload_count]);

  const rule = policy?.plan_rule;
  const starts_at = policy?.limit_starts_at;
  const needs_answer = policy?.needs_answer === true;
  const is_waiting = is_in_future(starts_at);

  if (!policy || !rule || (!needs_answer && !is_waiting)) return null;

  const answered_toast = (accepted: boolean) => {
    if (accepted) return t("settings.fam_rule_accepted_toast");
    if (is_waiting) return t("settings.fam_rule_canceled_toast");

    return policy.state === "accepted"
      ? t("settings.fam_rule_declined_earlier_toast")
      : t("settings.fam_rule_declined_toast");
  };

  const answer = async (accepted: boolean) => {
    set_is_answering(true);
    try {
      const response = await answer_member_retention_rule(
        rule.version,
        accepted,
      );

      if (response.data) {
        latest_load.current += 1;
        request_cache.invalidate(MEMBER_RETENTION_PATH);
        set_policy(response.data);
        show_toast(answered_toast(accepted), "success");
      } else if (response.server_code === "FAMILY_RULE_CHANGED") {
        show_toast(t("settings.family_rule_changed"), "info");
        await load_policy();
      } else {
        show_toast(t("settings.fam_consent_answer_failed"), "error");
      }
    } catch {
      show_toast(t("settings.fam_consent_answer_failed"), "error");
    } finally {
      set_is_answering(false);
    }
  };

  if (!needs_answer) {
    const date = format_date(starts_at ?? null);

    return (
      <BillingNotice
        body={
          <TextLines
            lines={[
              t("settings.fam_rule_wait_body", { date }),
              ...retention_rule_lines(t, rule),
              t("settings.fam_rule_wait_note"),
            ]}
          />
        }
        icon={ExclamationTriangleIcon}
        title={t("settings.fam_rule_wait_title", { date })}
        tone="warning"
      >
        <PillButton
          disabled={is_answering}
          leading={is_answering ? <ButtonSpinner /> : undefined}
          size="sm"
          type="button"
          variant="tonal"
          onClick={() => void answer(false)}
        >
          {t("settings.fam_rule_wait_cancel")}
        </PillButton>
      </BillingNotice>
    );
  }

  const lines = [
    t("settings.fam_rule_question_body"),
    ...retention_rule_lines(t, rule),
  ];

  if (policy.state === "accepted" && !is_waiting) {
    lines.push(t("settings.fam_rule_question_earlier"));
  }
  lines.push(decline_line(t, policy.state, is_waiting));

  return (
    <BillingNotice
      body={<TextLines lines={lines} />}
      icon={ExclamationTriangleIcon}
      title={t("settings.fam_rule_question_title")}
      tone="warning"
    >
      <AnswerButtons
        is_busy={is_answering}
        is_disabled={is_answering}
        on_answer={(accepted) => void answer(accepted)}
      />
    </BillingNotice>
  );
}

function request_text(
  t: ReturnType<typeof use_i18n>["t"],
  request: MemberConsentRequest,
): { title: string; lines: string[]; can_accept: boolean } {
  const change_lines = consent_change_lines(t, request);
  const can_accept = request.change === undefined || change_lines.length > 0;
  const lines = [
    ...change_lines,
    t("settings.fam_consent_member_from", { name: request.admin_username }),
  ];

  if (!can_accept && request.status !== "cancelled") {
    lines.unshift(t("settings.fam_consent_unreadable"));
  }

  const title = consent_kind_title(t, request);

  if (request.description && request.description !== title) {
    lines.push(t("settings.fam_consent_note", { note: request.description }));
  }

  return { title, lines, can_accept };
}

export function MemberConsentPanel({
  class_name = "",
}: {
  class_name?: string;
}) {
  const { t } = use_i18n();
  const [requests, set_requests] = useState<MemberConsentRequest[]>([]);
  const [responding, set_responding] = useState<string | null>(null);
  const [load_failed, set_load_failed] = useState(false);
  const [rule_reload_count, set_rule_reload_count] = useState(0);

  const load_requests = useCallback(async () => {
    set_load_failed(false);
    try {
      const response = await list_member_consent_requests();

      if (response.data) {
        set_requests(
          response.data.filter(
            (request) => request.status === "cancelled" || !request.responded,
          ),
        );
      } else {
        set_load_failed(true);
      }
    } catch (caught) {
      set_load_failed(true);
      ignore_error(
        "components/settings/billing/family_section/member_consent_panel:load_requests",
        caught,
      );
    }
  }, []);

  useEffect(() => {
    void load_requests();
  }, [load_requests]);

  const remove_request = (id: string) =>
    set_requests((prev) => prev.filter((request) => request.id !== id));

  const respond = async (request: MemberConsentRequest, accepted: boolean) => {
    set_responding(request.id);
    try {
      const response = await respond_consent_request(
        request.id,
        accepted,
        request.payload_hash ?? undefined,
      );

      if (!response.error) {
        remove_request(request.id);
        if (request.kind === "retention_policy") {
          set_rule_reload_count((count) => count + 1);
        }
        show_toast(
          accepted
            ? t("settings.fam_consent_member_accepted_toast")
            : t("settings.fam_consent_member_declined_toast"),
          "success",
        );
      } else if (response.server_code === "FAMILY_CONSENT_CANCELLED") {
        remove_request(request.id);
        show_toast(t("settings.fam_consent_withdrawn"), "info");
      } else if (response.server_code === "FAMILY_CONSENT_CHANGED") {
        show_toast(t("settings.fam_consent_changed"), "info");
        await load_requests();
      } else if (response.status === 404) {
        remove_request(request.id);
        show_toast(t("settings.fam_consent_gone"), "info");
        await load_requests();
      } else {
        show_toast(t("settings.fam_consent_answer_failed"), "error");
      }
    } catch {
      show_toast(t("settings.fam_consent_answer_failed"), "error");
    } finally {
      set_responding(null);
    }
  };

  return (
    <div className={`flex flex-col gap-2 empty:hidden ${class_name}`}>
      <MemberRuleQuestion reload_count={rule_reload_count} />
      {requests.length === 0 && load_failed && (
        <FamilyLoadFailed on_retry={() => void load_requests()} />
      )}
      {requests.length > 0 && (
        <BillingSectionLabel>
          {t("settings.fam_consent_member_title")}
        </BillingSectionLabel>
      )}
      {requests.map((request) => {
        const { title, lines, can_accept } = request_text(t, request);

        if (request.status === "cancelled") {
          return (
            <BillingNotice
              key={request.id}
              body={
                <TextLines
                  lines={[t("settings.fam_consent_withdrawn"), ...lines]}
                />
              }
              icon={ExclamationTriangleIcon}
              title={title}
              tone="warning"
            >
              <PillButton
                size="sm"
                type="button"
                variant="tonal"
                onClick={() => remove_request(request.id)}
              >
                {t("common.dismiss")}
              </PillButton>
            </BillingNotice>
          );
        }

        return (
          <BillingNotice
            key={request.id}
            body={<TextLines lines={lines} />}
            icon={ExclamationTriangleIcon}
            title={title}
            tone="warning"
          >
            <AnswerButtons
              can_accept={can_accept}
              is_busy={responding === request.id}
              is_disabled={responding !== null}
              on_answer={(accepted) => void respond(request, accepted)}
            />
          </BillingNotice>
        );
      })}
    </div>
  );
}
