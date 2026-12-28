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
  DecryptedContact,
  ContactFormData,
  DecryptedCustomFieldValue,
} from "@/types/contacts";

import { useState, useEffect, useMemo, useRef } from "react";
import { StarIcon } from "@/components/icons/theme_icons";
import {
  AdjustmentsHorizontalIcon,
  CameraIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Button } from "@aster/ui";

import { ContactCustomFields } from "./contact_custom_fields";
import { ContactFormSection } from "./contact_form_section";
import { ContactFormBasic } from "./contact_form_basic";
import { ContactFormDetails } from "./contact_form_details";
import { ContactFormAddress } from "./contact_form_address";
import { ContactFormSocial } from "./contact_form_social";

import { use_i18n } from "@/lib/i18n/context";
import { use_unsaved_changes_guard } from "@/hooks/use_unsaved_changes_guard";
import { cn } from "@/lib/utils";
import {
  has_invalid_contact_email,
  keeps_contact_identity,
} from "@/utils/contact_identity";
import {
  contact_to_form_data,
  reconcile_entry_fields,
} from "@/components/common/hooks/contacts_state_helpers";
import { ButtonSpinner } from "@/components/ui/spinner";
import { ContactAvatar } from "@/components/common/contacts/contact_avatar";
import { PROFILE_PICTURE_ACCEPT } from "@/hooks/use_profile_picture_upload";
import { compress_contact_avatar_file } from "@/utils/contact_avatar_image";
import { edited_pronouns } from "@/utils/contact_pronouns";
import { show_toast } from "@/components/toast/simple_toast";
import { use_dialog_shell } from "@/lib/use_dialog_shell";
import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";

const MAX_PHOTO_BYTES = 10 * 1024 * 1024;

interface ContactFormProps {
  is_open: boolean;
  on_close: () => void;
  on_submit: (data: ContactFormData) => Promise<void>;
  contact?: DecryptedContact | null;
  is_loading?: boolean;
  custom_field_values?: DecryptedCustomFieldValue[];
  on_custom_field_values_change?: (values: DecryptedCustomFieldValue[]) => void;
}

const initial_form_data: ContactFormData = {
  first_name: "",
  last_name: "",
  emails: [""],
  phone: "",
  company: "",
  job_title: "",
  notes: "",
  relationship: undefined,
  birthday: "",
  social_links: {},
  address: {},
  is_favorite: false,
};

const MAX_EMAILS = 5;

type TabId = "basic" | "details" | "address" | "social" | "fields";

export function ContactForm({
  is_open,
  on_close,
  on_submit,
  contact,
  is_loading = false,
  custom_field_values = [],
  on_custom_field_values_change,
}: ContactFormProps) {
  const { t } = use_i18n();
  const [form_data, set_form_data] =
    useState<ContactFormData>(initial_form_data);
  const [errors, set_errors] = useState<Record<string, string>>({});
  const [active_tab, set_active_tab] = useState<TabId>("basic");
  const [show_discard_confirm, set_show_discard_confirm] = useState(false);
  const baseline_ref = useRef<string>(JSON.stringify(initial_form_data));
  const photo_input_ref = useRef<HTMLInputElement>(null);

  const is_edit_mode = !!contact;
  const is_dirty =
    is_open && JSON.stringify(form_data) !== baseline_ref.current;

  use_unsaved_changes_guard(is_dirty);

  const preview_name = useMemo(() => {
    return (
      `${form_data.first_name} ${form_data.last_name}`.trim() ||
      t("common.new_contact")
    );
  }, [form_data.first_name, form_data.last_name, t]);

  const preview_email = useMemo(() => {
    return form_data.emails.find((e) => e.trim()) || "";
  }, [form_data.emails]);

  useEffect(() => {
    if (contact) {
      const {
        id: _id,
        created_at: _created_at,
        updated_at: _updated_at,
        last_contacted: _last_contacted,
        email_count: _email_count,
        ...rest
      } = contact;

      void _id;
      void _created_at;
      void _updated_at;
      void _last_contacted;
      void _email_count;

      const next: ContactFormData = {
        ...rest,
        emails: contact.emails.length > 0 ? contact.emails : [""],
        phone: contact.phone || "",
        company: contact.company || "",
        job_title: contact.job_title || "",
        notes: contact.notes || "",
        birthday: contact.birthday || "",
        social_links: contact.social_links || {},
        address: contact.address || {},
      };

      baseline_ref.current = JSON.stringify(next);
      set_form_data(next);
    } else {
      baseline_ref.current = JSON.stringify(initial_form_data);
      set_form_data(initial_form_data);
    }
    set_errors({});
    set_active_tab("basic");
    set_show_discard_confirm(false);
  }, [contact, is_open]);

  const handle_change = (field: keyof ContactFormData, value: unknown) => {
    set_form_data((prev) => ({ ...prev, [field]: value }));
    const clears_identity = field === "last_name" || field === "phone";

    if (errors[field] || (clears_identity && errors.first_name)) {
      set_errors((prev) => {
        const next = { ...prev };

        delete next[field];
        if (clears_identity) delete next.first_name;

        return next;
      });
    }
  };

  const handle_email_change = (index: number, value: string) => {
    set_form_data((prev) => {
      const new_emails = [...prev.emails];

      new_emails[index] = value;

      return { ...prev, emails: new_emails };
    });
    if (errors.emails || errors.first_name) {
      set_errors((prev) => {
        const next = { ...prev };

        delete next.emails;
        delete next.first_name;

        return next;
      });
    }
  };

  const add_email_field = () => {
    if (form_data.emails.length >= MAX_EMAILS) return;
    set_form_data((prev) => ({ ...prev, emails: [...prev.emails, ""] }));
  };

  const remove_email_field = (index: number) => {
    set_form_data((prev) => {
      if (prev.emails.length <= 1) return prev;

      return { ...prev, emails: prev.emails.filter((_, i) => i !== index) };
    });
  };

  const handle_address_change = (field: string, value: string) => {
    set_form_data((prev) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }));
  };

  const handle_social_change = (field: string, value: string) => {
    set_form_data((prev) => ({
      ...prev,
      social_links: { ...prev.social_links, [field]: value },
    }));
  };

  const validate_form = (): boolean => {
    const new_errors: Record<string, string> = {};

    const saved = reconcile_entry_fields(
      form_data,
      contact ? contact_to_form_data(contact) : undefined,
    );

    if (!keeps_contact_identity(saved, contact)) {
      new_errors.first_name = t("common.contact_needs_identity");
    }

    if (has_invalid_contact_email(form_data.emails, contact?.emails)) {
      new_errors.emails = t("common.enter_valid_emails");
    }

    set_errors(new_errors);

    return Object.keys(new_errors).length === 0;
  };

  const handle_submit = async () => {
    if (is_loading) return;
    if (!validate_form()) {
      set_active_tab("basic");

      return;
    }

    const seen_emails = new Set<string>();
    const cleaned_data: ContactFormData = {
      ...form_data,
      pronouns: edited_pronouns(form_data.pronouns, contact?.pronouns),
      emails: form_data.emails.filter((email) => {
        const normalized = email.trim().toLowerCase();

        if (!normalized || seen_emails.has(normalized)) return false;

        seen_emails.add(normalized);

        return true;
      }),
    };

    await on_submit(cleaned_data);
  };

  const handle_close = () => {
    if (is_loading) return;
    if (is_dirty) {
      set_show_discard_confirm(true);

      return;
    }
    on_close();
  };

  const base_tabs: { id: TabId; label: string }[] = [
    { id: "basic", label: t("common.basic") },
    { id: "details", label: t("common.details") },
    { id: "address", label: t("common.address") },
    { id: "social", label: t("common.social") },
  ];

  const edit_tabs: { id: TabId; label: string }[] = [
    { id: "fields", label: t("common.fields") },
  ];

  const tabs = is_edit_mode ? [...base_tabs, ...edit_tabs] : base_tabs;

  const { dialog_ref } = use_dialog_shell<HTMLDivElement>(
    is_open,
    handle_close,
    "contact_form",
  );

  if (!is_open) return null;

  const pick_photo = async (file: File | null) => {
    if (!file) return;

    if (!PROFILE_PICTURE_ACCEPT.split(",").includes(file.type)) {
      show_toast(t("common.select_valid_image"), "error");

      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      show_toast(t("common.image_too_large"), "error");

      return;
    }

    try {
      const data_url = await compress_contact_avatar_file(file);

      handle_change("avatar_url", data_url);
    } catch {
      show_toast(t("common.failed_to_upload_photo"), "error");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-modal-overlay"
      role="presentation"
    >
      <div
        ref={dialog_ref}
        aria-labelledby="contact_form_title"
        aria-modal="true"
        className="relative w-full max-w-lg rounded-[var(--aster-radius-floating)] overflow-hidden bg-[var(--aster-floating-bg,var(--modal-bg))] shadow-[var(--aster-floating-shadow)]"
        role="dialog"
        tabIndex={-1}
      >
        <div className="flex items-start gap-4 px-6 pt-6 pb-4">
          <div className="relative">
            <input
              ref={photo_input_ref}
              accept={PROFILE_PICTURE_ACCEPT}
              className="hidden"
              type="file"
              onChange={(e) => {
                void pick_photo(e.target.files?.[0] ?? null);
                e.target.value = "";
              }}
            />
            <button
              aria-label={
                form_data.avatar_url
                  ? t("common.change_photo")
                  : t("common.contact_photo")
              }
              className="contact_photo_button group relative block rounded-full"
              type="button"
              onClick={() => photo_input_ref.current?.click()}
            >
              <ContactAvatar
                avatar_url={form_data.avatar_url}
                email={preview_email}
                name={preview_name}
                size_px={72}
              />
              <span className="contact_photo_overlay absolute inset-0 flex items-center justify-center rounded-full opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <CameraIcon className="h-5 w-5" />
              </span>
            </button>
            {form_data.avatar_url && (
              <button
                aria-label={t("common.remove_photo")}
                className="contact_photo_remove absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full"
                type="button"
                onClick={() => handle_change("avatar_url", "")}
              >
                <XMarkIcon className="h-3 w-3" />
              </button>
            )}
            <button
              aria-label={t(
                form_data.is_favorite
                  ? "common.remove_from_favorites"
                  : "common.add_to_favorites",
              )}
              className={cn(
                "absolute -bottom-1 -right-1 p-0.5 rounded transition-colors",
                form_data.is_favorite
                  ? "text-amber-400"
                  : "text-txt-muted hover:text-amber-400",
              )}
              type="button"
              onClick={() =>
                handle_change("is_favorite", !form_data.is_favorite)
              }
            >
              <StarIcon
                className={cn(
                  "w-[18px] h-[18px]",
                  form_data.is_favorite && "fill-current",
                )}
              />
            </button>
          </div>
          <div className="flex-1 min-w-0">
            <h2
              className="text-lg font-semibold text-txt-primary"
              id="contact_form_title"
            >
              {is_edit_mode
                ? t("common.edit_contact")
                : t("common.new_contact")}
            </h2>
            <p className="text-[13px] mt-0.5 truncate text-txt-muted">
              {preview_name !== t("common.new_contact")
                ? preview_name
                : t("common.enter_contact_details")}
            </p>
          </div>
          <button
            aria-label={t("common.close")}
            className="p-2 -me-2 -mt-2 rounded-xl transition-colors hover:bg-[var(--aster-hover)]"
            type="button"
            onClick={handle_close}
          >
            <XMarkIcon className="w-5 h-5 text-txt-muted" />
          </button>
        </div>

        <div className="px-6 pb-4">
          <div className="aster_segmented" role="group">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                aria-pressed={active_tab === tab.id}
                className="aster_segmented_option !px-2 text-[12px] whitespace-nowrap"
                type="button"
                onClick={() => set_active_tab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 pb-4 min-h-[280px]">
          {active_tab === "basic" && (
            <ContactFormBasic
              errors={errors}
              form_data={form_data}
              max_emails={MAX_EMAILS}
              on_add_email={add_email_field}
              on_change={handle_change}
              on_email_change={handle_email_change}
              on_remove_email={remove_email_field}
            />
          )}

          {active_tab === "details" && (
            <ContactFormDetails
              form_data={form_data}
              on_change={handle_change}
            />
          )}

          {active_tab === "address" && (
            <ContactFormAddress
              form_data={form_data}
              on_address_change={handle_address_change}
            />
          )}

          {active_tab === "social" && (
            <ContactFormSocial
              form_data={form_data}
              on_social_change={handle_social_change}
            />
          )}

          {active_tab === "fields" && is_edit_mode && contact && (
            <div className="space-y-4">
              <ContactFormSection
                icon={AdjustmentsHorizontalIcon}
                label={t("common.custom_fields_label")}
              />
              <ContactCustomFields
                contact_id={contact.id}
                disabled={is_loading}
                field_values={custom_field_values}
                on_field_values_change={
                  on_custom_field_values_change || (() => {})
                }
              />
            </div>
          )}
        </div>

        <div className="px-6 py-5 flex items-center justify-center gap-3">
          <Button
            className="flex-1 h-12 text-[15px]"
            disabled={is_loading}
            variant="outline"
            onClick={handle_close}
          >
            {t("common.cancel")}
          </Button>
          <Button
            className="flex-1 h-12 text-[15px]"
            disabled={is_loading}
            variant="depth"
            onClick={handle_submit}
          >
            {is_edit_mode
              ? t("settings.save_changes")
              : t("common.add_contact")}
            {is_loading && <ButtonSpinner />}
          </Button>
        </div>
      </div>

      <ConfirmModal
        hide_dont_ask
        confirm_text={t("mail.discard")}
        confirm_variant="destructive"
        description={t("common.unsaved_changes_body")}
        dont_ask={false}
        on_cancel={() => set_show_discard_confirm(false)}
        on_confirm={() => {
          set_show_discard_confirm(false);
          on_close();
        }}
        on_dont_ask_change={() => {}}
        show={show_discard_confirm}
        title={t("common.unsaved_changes_title")}
      />
    </div>
  );
}
