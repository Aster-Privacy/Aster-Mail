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
import type { TranslationKey } from "@/lib/i18n/types";
import type { DnsProvider } from "@/data/dns_providers";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";

import {
  ArrowRightIcon,
  ArrowLeftIcon,
  ArrowPathIcon,
  CheckIcon,
} from "@/components/icons/theme_icons";
import { Button, FieldLabel, Input, SettingNote } from "@aster/ui";

import {
  DnsChecklist,
  type StepStatus,
  type ChecklistStep,
} from "./dns_checklist";
import { DnsStepContent } from "./dns_step_content";

import {
  TurnstileWidget,
  type TurnstileWidgetRef,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import { ButtonSpinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import {
  add_domain,
  get_domain_health,
  trigger_verification,
  validate_domain_name,
  normalize_domain_input,
  type DnsRecord,
  type AddDomainResponse,
} from "@/services/api/domains";
import { detect_dns_provider } from "@/data/dns_providers";
import { ignore_error } from "@/lib/ignore_error";
import { is_composing } from "@/utils/ime";
import { user_facing_error } from "@/utils/user_facing_error";
import { apply_input_transform } from "@/utils/input_transform";

const AUTO_CHECK_INTERVAL_MS = 15000;
const AUTO_ADVANCE_DELAY_MS = 1400;

function get_wizard_steps(
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
) {
  return [
    {
      id: "verification",
      optional: false,
      title: t("settings.domain_step_ownership_title"),
      subtitle: t("settings.txt_record"),
      record_type: "TXT",
      description: t("settings.domain_connect_ownership_description"),
      instructions: [
        t("settings.domain_connect_howto_signin"),
        t("settings.domain_connect_howto_open"),
        t("settings.domain_connect_howto_fill", { type: "TXT" }),
        t("settings.domain_connect_howto_save"),
      ],
    },
    {
      id: "mx",
      optional: false,
      title: t("settings.domain_step_mx_title"),
      subtitle: t("settings.mx_record"),
      record_type: "MX",
      description: t("settings.mx_description"),
      instructions: [
        t("settings.domain_connect_howto_signin"),
        t("settings.domain_connect_howto_open"),
        t("settings.domain_connect_howto_fill_mx"),
        t("settings.domain_connect_howto_save"),
      ],
    },
    {
      id: "spf",
      optional: false,
      title: t("settings.domain_step_spf_title"),
      subtitle: t("settings.spf_record"),
      record_type: "SPF",
      description: t("settings.spf_description"),
      instructions: [
        t("settings.domain_connect_howto_signin"),
        t("settings.domain_connect_howto_open"),
        t("settings.domain_connect_howto_fill", { type: "TXT" }),
        t("settings.dns_instruction_merge_spf"),
        t("settings.domain_connect_howto_save"),
      ],
    },
    {
      id: "dkim",
      optional: false,
      title: t("settings.domain_step_dkim_title"),
      subtitle: t("settings.dkim_record"),
      record_type: "DKIM",
      description: t("settings.dkim_description"),
      instructions: [
        t("settings.domain_connect_howto_signin"),
        t("settings.domain_connect_howto_open"),
        t("settings.domain_connect_howto_fill", { type: "TXT" }),
        t("settings.domain_connect_howto_save"),
      ],
    },
    {
      id: "dmarc",
      optional: false,
      title: t("settings.domain_step_dmarc_title"),
      subtitle: t("settings.dmarc_record"),
      record_type: "DMARC",
      description: t("settings.dmarc_description"),
      instructions: [
        t("settings.domain_connect_howto_signin"),
        t("settings.domain_connect_howto_open"),
        t("settings.domain_connect_howto_fill", { type: "TXT" }),
        t("settings.domain_connect_howto_save"),
      ],
    },
    {
      id: "tlsrpt",
      title: t("settings.domain_step_tlsrpt_title"),
      subtitle: t("settings.tlsrpt_record"),
      record_type: "TLS-RPT",
      description: t("settings.tlsrpt_description"),
      optional: true,
      instructions: [
        t("settings.domain_connect_howto_signin"),
        t("settings.domain_connect_howto_open"),
        t("settings.domain_connect_howto_fill", { type: "TXT" }),
        t("settings.domain_connect_howto_save"),
      ],
    },
  ];
}

interface DomainSetupWizardProps {
  is_open: boolean;
  mode: "input" | "dns";
  domain_id: string | null;
  domain_name: string;
  dns_records: DnsRecord[];
  max_domains: number;
  current_count: number;
  on_close: () => void;
  on_domain_added: (response: AddDomainResponse) => void;
  on_domains_changed: () => void;
  on_create_address?: () => void;
}

export function DomainSetupWizard({
  is_open,
  mode,
  domain_id,
  domain_name,
  dns_records,
  max_domains,
  current_count,
  on_close,
  on_domain_added,
  on_domains_changed,
  on_create_address,
}: DomainSetupWizardProps) {
  const { t } = use_i18n();
  const wizard_steps = useMemo(() => get_wizard_steps(t), [t]);
  const [domain_input, set_domain_input] = useState("");
  const [show_input_error, set_show_input_error] = useState(false);
  const [saving, set_saving] = useState(false);
  const [error, set_error] = useState<string | null>(null);
  const [current_step, set_current_step] = useState(0);
  const [step_statuses, set_step_statuses] = useState<StepStatus[]>(
    wizard_steps.map(() => "pending"),
  );
  const [revealed_steps, set_revealed_steps] = useState<boolean[]>(
    wizard_steps.map(() => false),
  );
  const reveal_after_check_ref = useRef<number | null>(null);
  const [check_nonce, set_check_nonce] = useState(0);
  const [is_verifying, set_is_verifying] = useState(false);
  const verifying_ref = useRef(false);
  const verified_manually_this_session = useRef(false);
  const [verification_message, set_verification_message] = useState<
    string | null
  >(null);
  const [detected_provider, set_detected_provider] =
    useState<DnsProvider | null>(null);
  const [captcha_token, set_captcha_token] = useState<string | null>(null);
  const turnstile_ref = useRef<TurnstileWidgetRef>(null);
  const turnstile_required = !!TURNSTILE_SITE_KEY;
  const [replaced_records, set_replaced_records] = useState<
    Record<string, DnsRecord>
  >({});
  const [pending_advance, set_pending_advance] = useState<{
    from: number;
    to: number;
  } | null>(null);
  const last_seen_status_ref = useRef<{
    step: number;
    status: StepStatus;
  } | null>(null);

  useEffect(() => {
    if (is_open && mode === "input") {
      set_domain_input("");
      set_show_input_error(false);
      set_error(null);
      set_detected_provider(null);
      set_captcha_token(null);
      turnstile_ref.current?.reset();
    }
    if (is_open) {
      set_replaced_records({});
      set_current_step(0);
      set_pending_advance(null);
      last_seen_status_ref.current = null;
      set_step_statuses(wizard_steps.map(() => "pending"));
      set_revealed_steps(wizard_steps.map(() => false));
      reveal_after_check_ref.current = null;
      set_verification_message(null);
      verified_manually_this_session.current = false;
    }
  }, [is_open, mode, wizard_steps, domain_id]);

  useEffect(() => {
    let cancelled = false;

    if (mode === "dns" && domain_id && is_open) {
      detect_dns_provider(domain_id).then((provider) => {
        if (cancelled) return;
        set_detected_provider(provider);
      });
    }

    return () => {
      cancelled = true;
    };
  }, [mode, domain_id, is_open]);

  const handle_add = async () => {
    if (saving || (turnstile_required && !captcha_token)) return;
    const normalized_domain = normalize_domain_input(domain_input);
    const validation = validate_domain_name(normalized_domain);

    if (!validation.valid) {
      set_error(
        validation.error_key
          ? t(validation.error_key)
          : t("settings.invalid_domain"),
      );

      return;
    }

    set_saving(true);
    set_error(null);

    try {
      const response = await add_domain(
        normalized_domain,
        captcha_token ?? undefined,
      );

      if (response.error) {
        set_error(
          response.server_code === "DOMAIN_WWW_PREFIX"
            ? t("errors.domain_www_prefix")
            : response.error,
        );
        set_captcha_token(null);
        turnstile_ref.current?.reset();
      } else if (response.data) {
        on_domain_added(response.data);
      }
    } catch (err) {
      set_error(user_facing_error(err, t("settings.failed_add_domain")));
      set_captcha_token(null);
      turnstile_ref.current?.reset();
    } finally {
      set_saving(false);
    }
  };

  const get_records_for_step = useCallback(
    (step_id: string): DnsRecord[] => {
      const replaced = replaced_records[step_id];

      if (replaced) return [replaced];

      return dns_records.filter((r) => r.purpose === step_id);
    },
    [dns_records, replaced_records],
  );

  const handle_record_replaced = useCallback(
    (record: DnsRecord) => {
      set_replaced_records((prev) => ({ ...prev, [record.purpose]: record }));
      set_step_statuses((prev) =>
        wizard_steps.map((step, index) =>
          step.id === record.purpose ? "pending" : prev[index],
        ),
      );
      on_domains_changed();
    },
    [wizard_steps, on_domains_changed],
  );

  useEffect(() => {
    if (mode !== "dns" || !is_open || !domain_id || is_verifying) return;

    let cancelled = false;

    const poll = async () => {
      try {
        const response = await get_domain_health(domain_id);

        if (cancelled || !response.data) return;
        if (response.data.cached && verified_manually_this_session.current)
          return;

        const outcomes: Record<string, string> = {};

        for (const check of response.data.checks) {
          outcomes[check.key] = check.outcome;
        }

        set_step_statuses((prev) =>
          wizard_steps.map((step, index) => {
            const outcome = outcomes[step.id];

            if (!outcome || outcome === "unknown") return prev[index];

            return outcome === "pass" ? "verified" : "failed";
          }),
        );

        const reveal_index = reveal_after_check_ref.current;

        if (reveal_index !== null) {
          reveal_after_check_ref.current = null;
          set_revealed_steps((prev) =>
            prev.map((revealed, index) => revealed || index === reveal_index),
          );
        }
      } catch (caught) {
        ignore_error(
          "components/settings/aliases/domain_setup_wizard:poll",
          caught,
        );
      }
    };

    poll();

    const timer = setInterval(poll, AUTO_CHECK_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [mode, is_open, domain_id, is_verifying, wizard_steps, check_nonce]);

  useEffect(() => {
    const status = step_statuses[current_step];
    const previous = last_seen_status_ref.current;

    last_seen_status_ref.current = { step: current_step, status };

    if (!previous || previous.step !== current_step) return;
    if (previous.status === "verified" || status !== "verified") return;

    const remaining = (index: number) =>
      step_statuses[index] !== "verified" &&
      !(wizard_steps[index]?.optional && index < current_step);
    let target = -1;

    for (let i = current_step + 1; i < wizard_steps.length; i++) {
      if (remaining(i)) {
        target = i;
        break;
      }
    }
    if (target === -1) {
      target = wizard_steps.findIndex(
        (step, index) => !step.optional && remaining(index),
      );
    }
    if (target === -1 || target === current_step) return;

    set_pending_advance({ from: current_step, to: target });
  }, [step_statuses, current_step, wizard_steps]);

  useEffect(() => {
    if (!pending_advance) return;
    if (pending_advance.from !== current_step) {
      set_pending_advance(null);

      return;
    }

    const timer = setTimeout(() => {
      set_current_step(pending_advance.to);
      set_pending_advance(null);
    }, AUTO_ADVANCE_DELAY_MS);

    return () => clearTimeout(timer);
  }, [pending_advance, current_step]);

  const handle_next = () => {
    reveal_after_check_ref.current = current_step;
    set_check_nonce((n) => n + 1);
    set_current_step((s) => s + 1);
  };

  const run_verification = async () => {
    if (!domain_id || verifying_ref.current) return;

    verifying_ref.current = true;
    const previous_statuses = step_statuses;

    set_is_verifying(true);
    set_verification_message(null);

    try {
      const response = await trigger_verification(domain_id);

      if (response.data) {
        const result = response.data;

        verified_manually_this_session.current = true;
        set_revealed_steps(wizard_steps.map(() => true));

        const required_statuses: StepStatus[] = [
          result.txt_verified ? "verified" : "failed",
          result.mx_verified ? "verified" : "failed",
          result.spf_verified ? "verified" : "failed",
          result.dkim_verified ? "verified" : "failed",
          result.dmarc_configured ? "verified" : "failed",
        ];

        set_step_statuses(
          wizard_steps.map((step, index) =>
            step.optional ? "pending" : (required_statuses[index] ?? "pending"),
          ),
        );
        set_verification_message(result.message || null);
        on_domains_changed();
      } else {
        set_step_statuses(previous_statuses);
        set_verification_message(
          response.error || t("settings.verification_failed_retry"),
        );
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error(err);
      set_step_statuses(previous_statuses);
      set_verification_message(t("settings.verification_failed_retry"));
    } finally {
      verifying_ref.current = false;
      set_is_verifying(false);
    }
  };

  const at_limit = max_domains !== -1 && current_count >= max_domains;
  const visible_statuses: StepStatus[] = step_statuses.map((status, index) =>
    status === "failed" && !revealed_steps[index] ? "pending" : status,
  );
  const all_verified = step_statuses.every(
    (s, index) => wizard_steps[index]?.optional || s === "verified",
  );
  const any_checked = visible_statuses.some(
    (s) => s === "verified" || s === "failed",
  );
  const required_total = wizard_steps.filter((w) => !w.optional).length;
  const verified_count = step_statuses.filter(
    (st, index) => !wizard_steps[index]?.optional && st === "verified",
  ).length;
  const is_last_step = current_step === wizard_steps.length - 1;
  const is_first_step = current_step === 0;
  const normalized_input = normalize_domain_input(domain_input);
  const input_validation = domain_input
    ? validate_domain_name(normalized_input)
    : null;
  const input_error =
    input_validation && !input_validation.valid
      ? t(input_validation.error_key ?? "settings.invalid_domain")
      : null;
  const visible_error = show_input_error ? input_error : null;

  if (mode === "input") {
    return (
      <Modal
        close_on_overlay={false}
        is_open={is_open}
        on_close={on_close}
        size="lg"
      >
        <ModalHeader>
          <ModalTitle>
            {at_limit
              ? t("settings.domain_limit_reached")
              : t("settings.add_custom_domain")}
          </ModalTitle>
          {!at_limit && (
            <ModalDescription>
              {t("settings.domain_connect_intro")}
            </ModalDescription>
          )}
        </ModalHeader>

        <ModalBody className="space-y-5 px-6">
          {at_limit ? (
            <div className="space-y-2">
              <p className="text-[14px] text-txt-secondary">
                {t("settings.domain_limit_all_used", { count: max_domains })}
              </p>
              <p className="text-[13px] text-txt-muted">
                {t("settings.upgrade_plan_more_domains")}
              </p>
            </div>
          ) : (
            <>
              <div>
                <FieldLabel htmlFor="domain-name">
                  {t("settings.domain_name_label")}
                </FieldLabel>
                <Input
                  autoFocus
                  aria-invalid={!!visible_error}
                  autoCapitalize="none"
                  autoComplete="off"
                  id="domain-name"
                  inputMode="url"
                  placeholder={t("settings.enter_domain_placeholder")}
                  size="lg"
                  spellCheck={false}
                  status={visible_error ? "error" : "default"}
                  value={domain_input}
                  onBlur={() => {
                    if (domain_input) set_show_input_error(true);
                  }}
                  onChange={(e) => {
                    const next = apply_input_transform(e.target, (v) =>
                      v.trimStart(),
                    );

                    set_domain_input(next);
                    if (!next) set_show_input_error(false);
                  }}
                  onKeyDown={(e) => {
                    if (e["key"] !== "Enter" || is_composing(e)) return;
                    set_show_input_error(true);
                    if (!input_error) void handle_add();
                  }}
                />
                <div className="mt-1.5 min-h-[18px] text-[12px]">
                  {!visible_error &&
                    normalized_input &&
                    normalized_input !== domain_input.trim().toLowerCase() && (
                      <p className="text-txt-muted">
                        {t("settings.domain_connect_using_domain", {
                          domain: normalized_input,
                        })}
                      </p>
                    )}
                  {visible_error && (
                    <p
                      role="alert"
                      style={{ color: "var(--color-danger, #ef4444)" }}
                    >
                      {visible_error}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-[13px] text-txt-muted">
                {t("settings.domain_connect_no_domain")}{" "}
                <button
                  className="font-medium text-[var(--accent-text)] hover:underline"
                  type="button"
                  onClick={() => {
                    on_close();
                    window.dispatchEvent(
                      new CustomEvent("aster:open-domain-purchase"),
                    );
                  }}
                >
                  {t("settings.domain_connect_buy_link")}
                </button>
              </p>

              {turnstile_required && (
                <div className="flex justify-center">
                  <TurnstileWidget
                    ref={turnstile_ref}
                    on_expire={() => set_captcha_token(null)}
                    on_verify={set_captcha_token}
                  />
                </div>
              )}
            </>
          )}

          {error && <SettingNote tone="warning">{error}</SettingNote>}
        </ModalBody>

        <ModalFooter>
          <Button variant="outline" onClick={on_close}>
            {t("common.cancel")}
          </Button>
          {at_limit ? (
            <Button
              variant="depth"
              onClick={() => {
                on_close();
                window.dispatchEvent(
                  new CustomEvent("navigate-settings", { detail: "billing" }),
                );
              }}
            >
              {t("common.upgrade_plan")}
            </Button>
          ) : (
            <Button
              disabled={
                saving ||
                !domain_input ||
                !!input_error ||
                (turnstile_required && !captcha_token)
              }
              variant="depth"
              onClick={handle_add}
            >
              {saving ? t("common.adding") : t("common.continue")}
              {saving ? (
                <ButtonSpinner size="xs" />
              ) : (
                <ArrowRightIcon className="h-4 w-4 rtl:-scale-x-100" />
              )}
            </Button>
          )}
        </ModalFooter>
      </Modal>
    );
  }

  const step = wizard_steps[current_step];
  const step_records = get_records_for_step(step.id);

  const checklist_steps: ChecklistStep[] = wizard_steps.map((s, i) => ({
    id: s.id,
    title: s.title,
    record_type: s.record_type,
    status: visible_statuses[i],
    optional: s.optional,
  }));

  const checklist_props = {
    active_step: current_step,
    on_step_click: set_current_step,
    steps: checklist_steps,
  };

  return (
    <Modal is_open={is_open} on_close={on_close} size="xl">
      <ModalHeader>
        <ModalTitle>
          {t("settings.domain_connect_title", { domain: domain_name })}
        </ModalTitle>
      </ModalHeader>

      <ModalBody className="h-[min(560px,62vh)] overflow-y-auto px-6">
        {!all_verified && (
          <div className="mb-4">
            <DnsChecklist {...checklist_props} />
          </div>
        )}
        <div>
          <div className="min-w-0 space-y-4">
            {all_verified ? (
              <div className="flex flex-col items-center px-4 py-10 text-center">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full"
                  style={{ backgroundColor: "var(--accent-color)" }}
                >
                  <CheckIcon
                    className="h-6 w-6"
                    strokeWidth={2.5}
                    style={{ color: "var(--accent-fg, #ffffff)" }}
                  />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-txt-primary">
                  {t("settings.domain_connect_done_title", {
                    domain: domain_name,
                  })}
                </h3>
                <p className="mt-1 max-w-sm text-[13px] leading-5 text-txt-muted">
                  {t("settings.domain_connect_done_body")}
                </p>
              </div>
            ) : (
              <div key={current_step}>
                <DnsStepContent
                  advancing={pending_advance?.from === current_step}
                  domain_id={domain_id}
                  domain_name={domain_name}
                  is_loading={dns_records.length === 0}
                  on_record_replaced={handle_record_replaced}
                  provider={detected_provider}
                  records={step_records}
                  status={visible_statuses[current_step]}
                  step={step}
                />
              </div>
            )}

            {!all_verified && (verification_message || any_checked) && (
              <div aria-live="polite" className="space-y-0.5 pt-1">
                {any_checked && (
                  <p className="text-[13px] font-medium leading-5 text-txt-primary">
                    {t("settings.domain_connect_progress", {
                      verified: String(verified_count),
                      total: String(required_total),
                    })}
                  </p>
                )}
                {verification_message && (
                  <p className="text-[13px] leading-5 text-txt-secondary">
                    {verification_message}
                  </p>
                )}
                {any_checked && (
                  <p className="text-[12px] leading-5 text-txt-muted">
                    {t("settings.dns_propagation_close_note")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </ModalBody>

      {all_verified ? (
        <ModalFooter>
          <p className="me-auto min-w-0 text-[12px] text-txt-muted">
            {t("settings.domain_connect_saved_note")}
          </p>
          <Button
            variant={on_create_address ? "outline" : "depth"}
            onClick={on_close}
          >
            {t("common.done")}
          </Button>
          {on_create_address && (
            <Button variant="depth" onClick={on_create_address}>
              {t("settings.domain_purchase_create_first_address")}
            </Button>
          )}
        </ModalFooter>
      ) : (
        <ModalFooter className="max-[480px]:flex-row! max-[480px]:flex-wrap!">
          <Button
            aria-hidden={is_first_step}
            className={`me-auto max-[480px]:me-0 max-[480px]:order-3 max-[480px]:basis-full ${is_first_step ? "pointer-events-none invisible" : ""}`}
            tabIndex={is_first_step ? -1 : undefined}
            variant="outline"
            onClick={() => set_current_step((s) => s - 1)}
          >
            <ArrowLeftIcon className="h-4 w-4 rtl:-scale-x-100" />
            {t("common.back")}
          </Button>
          <Button
            className="max-[480px]:order-1 max-[480px]:flex-1"
            variant="outline"
            onClick={run_verification}
          >
            <ArrowPathIcon
              className={`h-4 w-4 ${is_verifying ? "animate-spin" : ""}`}
            />
            {t("settings.domain_connect_check_now")}
          </Button>
          {is_last_step ? (
            <Button
              className="max-[480px]:order-2 max-[480px]:flex-1"
              variant="depth"
              onClick={on_close}
            >
              {t("settings.domain_connect_finish_later")}
            </Button>
          ) : (
            <Button
              className="max-[480px]:order-2 max-[480px]:flex-1"
              variant="depth"
              onClick={handle_next}
            >
              {t("common.next")}
              <ArrowRightIcon className="h-4 w-4 rtl:-scale-x-100" />
            </Button>
          )}
        </ModalFooter>
      )}
    </Modal>
  );
}
