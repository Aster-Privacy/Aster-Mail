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

import { useCallback, useId, useState, type FormEvent } from "react";
import { LockClosedIcon } from "@heroicons/react/16/solid";
import { Button, Input } from "@aster/ui";

import {
  Modal,
  ModalBody,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { show_toast } from "@/components/toast/simple_toast";
import { ignore_error } from "@/lib/ignore_error";
import { use_i18n } from "@/lib/i18n/context";
import {
  AUDIENCES,
  COMMISSIONS,
  COMPANY_MAX,
  CONTACT_NAME_MAX,
  PARTNER_FIELD_ORDER,
  PROMOTION_PLAN_MAX,
  SITE_TYPES,
  WEBSITE_MAX,
  empty_partner_application,
  partner_error_for_server_code,
  validate_partner_application,
  type PartnerField,
  type PartnerFieldErrors,
} from "@/lib/partner_application";
import {
  apply_for_affiliate,
  type AffiliateApplication,
} from "@/services/api/billing";

const TEXT_FIELDS = [
  {
    field: "company",
    label: "settings.partner_field_company",
    type: "text",
    auto_complete: "organization",
    max: COMPANY_MAX,
  },
  {
    field: "website",
    label: "settings.partner_field_website",
    type: "text",
    auto_complete: "url",
    max: WEBSITE_MAX,
  },
  {
    field: "contact_name",
    label: "settings.partner_field_contact_name",
    type: "text",
    auto_complete: "name",
    max: CONTACT_NAME_MAX,
  },
] as const;

const CHOICE_FIELDS: {
  field: PartnerField;
  label: TranslationKey;
  options: { value: string; label: TranslationKey }[];
}[] = [
  {
    field: "site_type",
    label: "settings.partner_field_site_type",
    options: SITE_TYPES.map((value) => ({
      value,
      label: `settings.partner_site_type_${value}` as TranslationKey,
    })),
  },
  {
    field: "audience",
    label: "settings.partner_field_audience",
    options: AUDIENCES.map((value) => ({
      value,
      label: `settings.partner_audience_${value}` as TranslationKey,
    })),
  },
  {
    field: "commission",
    label: "settings.partner_field_commission",
    options: COMMISSIONS.map((value) => ({
      value,
      label: `settings.partner_commission_${value}` as TranslationKey,
    })),
  },
];

const LABEL_CLASS = "mb-2 block text-[13px] font-medium text-txt-secondary";
const FIELD_CLASS = [
  "w-full !border-0 !bg-[var(--aster-field-bg)] !text-[13px] !font-medium pointer-coarse:!text-[16px]",
  "hover:!bg-[var(--aster-field-hover)]",
  "focus:!bg-[var(--aster-field-bg)] focus:!shadow-[inset_0_0_0_2px_var(--accent-color)]",
  "aria-[invalid=true]:!shadow-[inset_0_0_0_2px_var(--color-danger)]",
].join(" ");
const HINT_CLASS = "mt-1.5 text-[12.5px] leading-4 text-txt-muted";

interface PartnerApplicationModalProps {
  is_open: boolean;
  account_email: string;
  on_close: () => void;
  on_submitted: (submitted_at: string) => void;
}

export function PartnerApplicationModal({
  is_open,
  account_email,
  on_close,
  on_submitted,
}: PartnerApplicationModalProps) {
  const { t } = use_i18n();
  const id_prefix = useId();
  const [application, set_application] = useState<AffiliateApplication>(
    empty_partner_application,
  );
  const [errors, set_errors] = useState<PartnerFieldErrors>({});
  const [form_error, set_form_error] = useState<TranslationKey | null>(null);
  const [is_sending, set_is_sending] = useState(false);

  const field_id = (field: PartnerField) => `${id_prefix}_${field}`;

  const update = (field: PartnerField, value: string) => {
    set_application((previous) => ({ ...previous, [field]: value }));
    set_form_error(null);
    set_errors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };

      delete next[field];

      return next;
    });
  };

  const show_field_errors = (next: PartnerFieldErrors) => {
    set_errors(next);
    const first = PARTNER_FIELD_ORDER.find((field) => next[field]);

    if (first) document.getElementById(field_id(first))?.focus();
  };

  const handle_close = useCallback(() => {
    if (!is_sending) on_close();
  }, [is_sending, on_close]);

  const handle_submit = async (event: FormEvent) => {
    event.preventDefault();
    if (is_sending) return;

    set_form_error(null);
    const found = validate_partner_application(application);

    if (Object.keys(found).length > 0) {
      show_field_errors(found);

      return;
    }

    set_is_sending(true);

    try {
      const res = await apply_for_affiliate({
        ...application,
        company: application.company.trim(),
        website: application.website.trim(),
        contact_name: application.contact_name.trim(),
        promotion_plan: application.promotion_plan.trim(),
      });

      if (res.data?.submitted_at) {
        show_toast(t("settings.partner_sent"), "success");
        on_submitted(res.data.submitted_at);

        return;
      }

      if (res.server_code === "AFFILIATE_APPLICATION_PENDING") {
        on_submitted(new Date().toISOString());

        return;
      }

      const server_errors = partner_error_for_server_code(res.server_code);

      if (server_errors) {
        show_field_errors(server_errors);

        return;
      }

      set_form_error(
        res.code === "RATE_LIMIT_EXCEEDED"
          ? "settings.partner_error_rate_limited"
          : "settings.partner_error_send",
      );
    } catch (caught) {
      ignore_error(
        "components/settings/partner_application_modal:handle_submit",
        caught,
      );
      set_form_error("settings.partner_error_send");
    } finally {
      set_is_sending(false);
    }
  };

  const error_text = (field: PartnerField) => {
    const key = errors[field];

    return key ? (
      <p
        className="mt-1.5 text-[12.5px] leading-4"
        id={`${field_id(field)}_error`}
        style={{ color: "var(--color-danger)" }}
      >
        {t(key)}
      </p>
    ) : null;
  };

  const described_by = (field: PartnerField) =>
    errors[field] ? `${field_id(field)}_error` : undefined;

  return (
    <Modal
      close_on_overlay={false}
      is_open={is_open}
      on_close={handle_close}
      size="xl"
    >
      <form
        noValidate
        className="flex min-h-0 flex-1 flex-col"
        onSubmit={handle_submit}
      >
        <ModalHeader>
          <ModalTitle>{t("settings.partner_apply_title")}</ModalTitle>
          <ModalDescription>
            {t("settings.partner_apply_description")}
          </ModalDescription>
        </ModalHeader>

        <ModalBody>
          <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            {TEXT_FIELDS.map(({ field, label, type, auto_complete, max }) => (
              <div key={field} className="min-w-0">
                <label className={LABEL_CLASS} htmlFor={field_id(field)}>
                  {t(label)}
                </label>
                <Input
                  aria-describedby={described_by(field)}
                  aria-invalid={errors[field] ? true : undefined}
                  autoComplete={auto_complete}
                  className={`${FIELD_CLASS} !px-4`}
                  disabled={is_sending}
                  id={field_id(field)}
                  inputMode={field === "website" ? "url" : undefined}
                  maxLength={max}
                  size="lg"
                  status={errors[field] ? "error" : "default"}
                  type={type}
                  placeholder={
                    field === "company"
                      ? t("common.company_placeholder")
                      : field === "website"
                        ? t("common.website_placeholder")
                        : [
                            t("common.first_name_placeholder"),
                            t("common.last_name_placeholder"),
                          ].join(" ")
                  }
                  value={application[field]}
                  onChange={(event) => update(field, event.target.value)}
                />
                {error_text(field)}
              </div>
            ))}

            <div className="min-w-0">
              <label
                className={LABEL_CLASS}
                htmlFor={`${id_prefix}_account_email`}
              >
                {t("settings.partner_field_contact_email")}
              </label>
              <div className="relative">
                <Input
                  readOnly
                  className={`${FIELD_CLASS} cursor-default truncate !pl-4 !pr-10 !text-txt-secondary hover:!bg-[var(--aster-field-bg)]`}
                  id={`${id_prefix}_account_email`}
                  size="lg"
                  type="email"
                  value={account_email}
                />
                <LockClosedIcon
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-txt-muted"
                />
              </div>
            </div>

            {CHOICE_FIELDS.map(({ field, label, options }) => (
              <div
                key={field}
                className={
                  field === "commission" ? "min-w-0 sm:col-span-2" : "min-w-0"
                }
              >
                <label className={LABEL_CLASS} htmlFor={field_id(field)}>
                  {t(label)}
                </label>
                <Select
                  disabled={is_sending}
                  value={application[field]}
                  onValueChange={(value) => update(field, value)}
                >
                  <SelectTrigger
                    aria-describedby={described_by(field)}
                    aria-invalid={errors[field] ? true : undefined}
                    className="w-full aria-[invalid=true]:!shadow-[inset_0_0_0_2px_var(--color-danger)] pointer-coarse:!text-[16px]"
                    id={field_id(field)}
                  >
                    <SelectValue placeholder={t("settings.partner_choose")} />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {t(option.label)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {error_text(field)}
                {field === "commission" &&
                  application.commission === "higher" && (
                    <p className={HINT_CLASS}>
                      {t("settings.partner_higher_rate_hint")}
                    </p>
                  )}
              </div>
            ))}

            <div className="min-w-0 sm:col-span-2">
              <label
                className={LABEL_CLASS}
                htmlFor={field_id("promotion_plan")}
              >
                {t("settings.partner_field_plan")}
              </label>
              <textarea
                aria-describedby={
                  described_by("promotion_plan") ??
                  `${field_id("promotion_plan")}_hint`
                }
                aria-invalid={errors.promotion_plan ? true : undefined}
                className={`aster_input ${FIELD_CLASS} resize-none px-4 py-3`}
                disabled={is_sending}
                id={field_id("promotion_plan")}
                maxLength={PROMOTION_PLAN_MAX}
                rows={4}
                value={application.promotion_plan}
                onChange={(event) =>
                  update("promotion_plan", event.target.value)
                }
              />
              {error_text("promotion_plan") ?? (
                <p
                  className={HINT_CLASS}
                  id={`${field_id("promotion_plan")}_hint`}
                >
                  {t("settings.partner_plan_hint")}
                </p>
              )}
            </div>
          </div>

          <p className="mt-5 text-[12.5px] leading-[18px] text-txt-muted">
            {t("settings.partner_apply_note")}
          </p>

          <div aria-live="polite">
            {form_error && (
              <p
                className="mt-3 text-[13px] leading-5"
                style={{ color: "var(--color-danger)" }}
              >
                {t(form_error)}
              </p>
            )}
          </div>
        </ModalBody>

        <ModalFooter>
          <Button
            className="w-full sm:w-auto"
            disabled={is_sending}
            type="button"
            variant="outline"
            onClick={handle_close}
          >
            {t("common.cancel")}
          </Button>
          <Button
            className="w-full sm:w-auto"
            disabled={is_sending}
            type="submit"
            variant="primary"
          >
            {is_sending && <Spinner size="sm" />}
            {t("settings.partner_send")}
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
}
