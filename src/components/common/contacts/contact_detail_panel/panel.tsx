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
  EmailEntryType,
  PhoneEntryType,
  DateEntryType,
  SocialNetworkType,
  WebsiteType,
  InstantMessengerType,
} from "@/types/contacts";
import type {} from "@/lib/i18n";

import { useEffect, useRef, useState } from "react";
import { StarIcon } from "@/components/icons/theme_icons";
import {
  StarIcon as StarSolidIcon,
  CameraIcon,
  TrashIcon,
  EnvelopeIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  ArrowLeftIcon,
  ArrowUpOnSquareIcon,
  ArrowDownTrayIcon,
  ChatBubbleBottomCenterTextIcon,
  IdentificationIcon,
  ClockIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  CakeIcon,
  CalendarIcon,
  UsersIcon,
  MapPinIcon,
  GlobeAltIcon,
  HashtagIcon,
} from "@heroicons/react/24/solid";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  CheckIcon,
} from "@heroicons/react/16/solid";
import { EllipsisHorizontalIcon } from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";
import { useNavigate } from "react-router-dom";

import {
  AddressList,
  ContactPgpKeyRow,
  FieldLabel,
  Section,
  TypedList,
} from "./fields";
import {
  ContactDetailPanelProps,
  DATE_TYPE_OPTIONS,
  DEFAULT_BANNER,
  EMAIL_TYPE_OPTIONS,
  EditState,
  FIELD_CLASS,
  IM_TYPE_OPTIONS,
  PHONE_TYPE_OPTIONS,
  SOCIAL_TYPE_OPTIONS,
  WEBSITE_TYPE_OPTIONS,
  empty_edit_state,
  next_address_type,
  to_edit_state,
  edit_state_to_form,
} from "./helpers";
import { ContactView } from "./contact_view";
import { RelationList } from "./relation_list";

import { build_contact_mail_query } from "@/utils/contact_mail_search";
import { list_contact_groups } from "@/services/api/contacts";
import { app_date_format, format_iso_date } from "@/utils/date_format";
import {
  contact_date_input_value,
  format_contact_date,
  is_partial_contact_date,
} from "@/utils/date_utils";
import { ContactAvatar } from "@/components/common/contacts/contact_avatar";
import { ContactBirthdayInput } from "@/components/contacts/contact_birthday_input";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { ContactHistoryPanel } from "@/components/contacts/contact_history_panel";
import { ContactGroupsField } from "@/components/contacts/contact_groups_field";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { show_toast } from "@/components/toast/simple_toast";
import { use_unsaved_changes_guard } from "@/hooks/use_unsaved_changes_guard";
import { has_open_overlay_layer } from "@/lib/overlay_layer_stack";
import {
  can_share_contact_file,
  contact_vcard_file,
  export_contact_vcard,
} from "@/utils/contact_export";
import {
  run_share_contact_text,
  run_share_contact_vcard,
} from "@/components/common/contacts/contact_share_actions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { compress_contact_avatar_file } from "@/utils/contact_avatar_image";
import { MAX_PRONOUNS_LENGTH } from "@/utils/contact_pronouns";
import {
  MAX_SOCIAL_LABEL_LENGTH,
  MAX_SOCIAL_NETWORKS,
  MAX_SOCIAL_VALUE_LENGTH,
} from "@/utils/contact_socials";
import { format_full_datetime } from "@/utils/date_format";
import { ColorSwatchRow } from "@/components/ui/color_wheel_picker";
import {
  has_invalid_contact_email,
  keeps_contact_identity,
} from "@/utils/contact_identity";

export function ContactDetailPanel({
  t,
  selected_contact,
  show_history,
  set_show_history,
  on_compose_email,
  on_search_mail,
  on_copy,
  on_delete_request,
  on_inline_save,
  on_inline_create,
  on_cancel_create,
  on_dismiss,
  on_share_via_email,
  on_toggle_favorite,
  on_undo_change,
  on_toggle_group,
  on_dirty_change,
  is_creating_new,
  is_submitting,
}: ContactDetailPanelProps) {
  const [is_editing, set_is_editing] = useState(false);
  const [draft, set_draft] = useState<EditState | null>(null);
  const [show_more, set_show_more] = useState(false);
  const [is_discard_open, set_is_discard_open] = useState(false);
  const [group_names, set_group_names] = useState<Record<string, string>>({});
  const file_input_ref = useRef<HTMLInputElement>(null);
  const draft_id_ref = useRef<string | undefined>(undefined);
  const edit_base_ref = useRef(selected_contact);
  const navigate = useNavigate();
  const contact_mail_query = build_contact_mail_query(
    selected_contact?.emails ?? [],
  );

  const can_share_native = selected_contact
    ? can_share_contact_file(selected_contact, group_names)
    : false;

  const handle_share_text = () => {
    if (!selected_contact) return;
    void run_share_contact_text(t, selected_contact);
  };

  const handle_share_vcard = () => {
    if (!selected_contact) return;
    void run_share_contact_vcard(selected_contact, group_names);
  };

  const handle_share_via_email = () => {
    if (!selected_contact || !on_share_via_email) return;

    const file = contact_vcard_file(selected_contact, group_names);

    if (!file) return;
    on_share_via_email(file);
  };

  const handle_download_vcard = () => {
    if (!selected_contact) return;
    export_contact_vcard(selected_contact, group_names);
    show_toast(t("common.contacts_exported"), "success");
  };

  const handle_search_mail = () => {
    if (!contact_mail_query) return;
    if (on_search_mail) {
      on_search_mail(contact_mail_query);

      return;
    }
    navigate("/", { state: { search_query: contact_mail_query } });
  };

  const draft_id = is_creating_new ? "" : selected_contact?.id;

  if (!is_editing) edit_base_ref.current = selected_contact;

  useEffect(() => {
    if (is_editing && draft_id_ref.current === draft_id) return;
    draft_id_ref.current = draft_id;

    if (is_creating_new) {
      set_draft(empty_edit_state());
      set_is_editing(true);
      set_show_more(true);

      return;
    }
    set_is_editing(false);
    set_show_more(false);
    set_draft(selected_contact ? to_edit_state(selected_contact) : null);
  }, [
    selected_contact?.id,
    selected_contact?.updated_at,
    draft_id,
    is_creating_new,
    is_editing,
  ]);

  const assigned_group_ids = (selected_contact?.groups ?? []).join(",");

  useEffect(() => {
    if (!assigned_group_ids) return;

    let cancelled = false;

    void list_contact_groups().then((response) => {
      if (cancelled || !response.data) return;

      const names: Record<string, string> = {};

      for (const group of response.data.groups) names[group.id] = group.name;
      set_group_names(names);
    });

    return () => {
      cancelled = true;
    };
  }, [assigned_group_ids]);

  const is_dirty =
    is_editing &&
    !is_creating_new &&
    !!draft &&
    !!selected_contact &&
    JSON.stringify(draft) !== JSON.stringify(to_edit_state(selected_contact));

  const has_new_details =
    is_creating_new &&
    !!draft &&
    JSON.stringify(draft) !== JSON.stringify(empty_edit_state());

  useEffect(() => {
    on_dirty_change?.(is_dirty);

    return () => on_dirty_change?.(false);
  }, [is_dirty, on_dirty_change]);

  use_unsaved_changes_guard(is_dirty);

  useEffect(() => {
    if (!is_dirty || is_discard_open) return;

    const ask_on_escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (has_open_overlay_layer()) return;

      const target = event.target as HTMLElement;

      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      event.preventDefault();
      set_is_discard_open(true);
    };

    document.addEventListener("keydown", ask_on_escape);

    return () => document.removeEventListener("keydown", ask_on_escape);
  }, [is_dirty, is_discard_open]);

  if ((!selected_contact && !is_creating_new) || !draft) {
    return null;
  }

  const banner = draft.profile_color || DEFAULT_BANNER;
  const birthday_is_partial = is_partial_contact_date(draft.birthday);

  const handle_save = async () => {
    const base = edit_state_to_form(
      draft,
      selected_contact,
      is_creating_new ?? false,
    );
    const original = edit_base_ref.current ?? selected_contact;

    if (
      has_invalid_contact_email(
        base.emails,
        is_creating_new ? [] : selected_contact?.emails,
      )
    ) {
      show_toast(t("common.enter_valid_emails"), "error");

      return;
    }

    if (
      !keeps_contact_identity(
        base,
        is_creating_new ? undefined : selected_contact,
      )
    ) {
      show_toast(t("common.contact_needs_identity"), "error");

      return;
    }

    if (is_creating_new) {
      if (!on_inline_create) return;
      await on_inline_create(base);

      return;
    }

    if (!on_inline_save || !original) return;
    const saved = await on_inline_save(original, base);

    if (saved === false) return;
    set_is_editing(false);
  };

  const discard_edits = () => {
    set_is_discard_open(false);
    if (is_creating_new) {
      on_cancel_create?.();

      return;
    }
    set_draft(selected_contact ? to_edit_state(selected_contact) : null);
    set_is_editing(false);
  };

  const handle_cancel = () => {
    if (is_creating_new) {
      if (has_new_details) {
        set_is_discard_open(true);
      } else {
        on_cancel_create?.();
      }

      return;
    }
    if (is_dirty) {
      set_is_discard_open(true);

      return;
    }
    if (is_editing) {
      discard_edits();

      return;
    }
    on_dismiss?.();
  };

  const handle_color_pick = (color: string) => {
    set_draft((d) => (d ? { ...d, profile_color: color } : d));
    if (!is_editing) set_is_editing(true);
  };

  const handle_avatar_file = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file_input_ref.current) file_input_ref.current.value = "";
    if (!file) return;

    const MAX_AVATAR_BYTES = 10 * 1024 * 1024;
    const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];

    if (!ALLOWED_TYPES.includes(file.type)) {
      show_toast(t("common.unsupported_image_type"), "error");

      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      show_toast(t("common.image_too_large"), "error");

      return;
    }

    try {
      const url = await compress_contact_avatar_file(file);

      set_draft((d) => (d ? { ...d, avatar_url: url } : d));
      if (!is_editing) set_is_editing(true);
    } catch {
      show_toast(t("common.failed_to_upload_photo"), "error");
    }
  };

  const handle_avatar_clear = () => {
    set_draft((d) => (d ? { ...d, avatar_url: undefined } : d));
    if (!is_editing) set_is_editing(true);
  };

  const handle_field_change = (key: keyof EditState, value: string) => {
    set_draft((d) => (d ? { ...d, [key]: value } : d));
    if (!is_editing) set_is_editing(true);
  };

  const update_list = <K extends keyof EditState>(
    key: K,
    updater: (list: EditState[K]) => EditState[K],
  ) => {
    set_draft((d) => (d ? { ...d, [key]: updater(d[key]) } : d));
    if (!is_editing) set_is_editing(true);
  };

  return (
    <div
      className="flex flex-1 min-h-0 flex-col min-w-0 relative"
      role="presentation"
      onKeyDown={(e) => {
        if (is_discard_open) return;
        if (e.key === "Escape" && is_editing) {
          e.preventDefault();
          handle_cancel();
        } else if (
          e.key === "Enter" &&
          (e.metaKey || e.ctrlKey) &&
          is_editing
        ) {
          e.preventDefault();
          handle_save();
        }
      }}
    >
      <div className="flex flex-shrink-0 items-center gap-2 px-2 pt-2 md:hidden">
        <button
          aria-label={t("common.back")}
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-txt-primary outline-none hover:bg-[var(--aster-hover)] focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
          data-testid="contact_detail_back"
          type="button"
          onClick={handle_cancel}
        >
          <ArrowLeftIcon className="h-5 w-5 rtl:-scale-x-100" />
        </button>
        {is_creating_new && (
          <h2 className="min-w-0 truncate text-[17px] font-semibold text-txt-primary">
            {t("common.new_contact")}
          </h2>
        )}
      </div>
      <div className="flex-1 overflow-y-auto px-3 md:px-6 pt-3 md:pt-6 pb-6 w-full">
        {is_editing && (
          <div className="relative mb-14">
            <div
              className="h-[100px] rounded-2xl transition-colors"
              style={{ backgroundColor: banner }}
            />
            <div className="absolute -bottom-10 start-4">
              <div className="relative">
                <Tooltip tip={t("common.change_photo")}>
                  <button
                    aria-label={t("common.change_photo")}
                    className="profile_avatar_edit relative -m-1 block h-[100px] w-[100px] rounded-full p-1"
                    type="button"
                    onClick={() => file_input_ref.current?.click()}
                  >
                    <ContactAvatar
                      avatar_url={draft.avatar_url}
                      email={draft.email_entries?.[0]?.value}
                      name={`${draft.first_name || ""} ${draft.last_name || ""}`.trim()}
                      size_px={92}
                    />
                    <span className="profile_avatar_edit_overlay absolute inset-1 flex items-center justify-center rounded-full bg-black/55">
                      <CameraIcon className="h-6 w-6 text-white" />
                    </span>
                  </button>
                </Tooltip>
                {draft.avatar_url && (
                  <Tooltip tip={t("common.remove_photo")}>
                    <button
                      aria-label={t("common.remove_photo")}
                      className="contact_photo_remove absolute -bottom-1 -end-1 flex h-7 w-7 items-center justify-center rounded-full ring-2 ring-surf-primary"
                      type="button"
                      onClick={handle_avatar_clear}
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                    </button>
                  </Tooltip>
                )}
                <input
                  ref={file_input_ref}
                  accept="image/*"
                  className="hidden"
                  type="file"
                  onChange={handle_avatar_file}
                />
              </div>
            </div>
            <div className="absolute end-2 top-1.5 md:end-4 md:top-auto md:-bottom-6 flex items-center px-1.5 py-1 rounded-full bg-[var(--aster-floating-bg,var(--bg-primary))] shadow-[var(--aster-floating-shadow)]">
              <ColorSwatchRow
                class_name=""
                label={t("common.color")}
                max_swatch_size={24}
                value={draft.profile_color}
                on_change={handle_color_pick}
              />
            </div>
          </div>
        )}

        {!is_creating_new && selected_contact && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {selected_contact.emails[0] && (
              <button
                className="aster_pill aster_pill_filled aster_pill_sm"
                type="button"
                onClick={() => on_compose_email(selected_contact.emails[0])}
              >
                <EnvelopeIcon className="w-4 h-4" />
                {t("common.send_email")}
              </button>
            )}
            {!is_editing && (
              <button
                className="aster_pill aster_pill_tonal aster_pill_sm"
                type="button"
                onClick={() => {
                  set_show_history(false);
                  set_is_editing(true);
                }}
              >
                <PencilSquareIcon className="w-4 h-4" />
                {t("common.edit")}
              </button>
            )}
            <DropdownMenu>
              <Tooltip tip={t("common.more_actions")}>
                <DropdownMenuTrigger asChild>
                  <button
                    aria-label={t("common.more_actions")}
                    className="aster_pill aster_pill_tonal aster_pill_sm contact_detail_more_button"
                    type="button"
                  >
                    <EllipsisHorizontalIcon className="w-5 h-5" />
                  </button>
                </DropdownMenuTrigger>
              </Tooltip>
              <DropdownMenuContent align="start" className="min-w-56">
                <DropdownMenuItem
                  aria-checked={show_history}
                  role="menuitemcheckbox"
                  onSelect={() => set_show_history(!show_history)}
                >
                  <ClockIcon className="w-4 h-4" />
                  <span className="flex-1">{t("common.history")}</span>
                  {show_history && (
                    <CheckIcon className="w-4 h-4 text-txt-muted" />
                  )}
                </DropdownMenuItem>
                {contact_mail_query && (
                  <DropdownMenuItem onSelect={handle_search_mail}>
                    <MagnifyingGlassIcon className="w-4 h-4" />
                    {t("common.all_mail")}
                  </DropdownMenuItem>
                )}
                {on_toggle_favorite && (
                  <DropdownMenuItem
                    onSelect={() => on_toggle_favorite(selected_contact)}
                  >
                    {selected_contact.is_favorite ? (
                      <StarSolidIcon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    ) : (
                      <StarIcon className="w-4 h-4" />
                    )}
                    {selected_contact.is_favorite
                      ? t("common.remove_from_favorites")
                      : t("common.add_to_favorites")}
                  </DropdownMenuItem>
                )}
                {!is_editing && (
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <ArrowUpOnSquareIcon className="w-4 h-4" />
                      {t("common.share_contact")}
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="min-w-56">
                      {on_share_via_email && (
                        <DropdownMenuItem onSelect={handle_share_via_email}>
                          <EnvelopeIcon className="w-4 h-4" />
                          {t("common.share_contact_via_email")}
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onSelect={handle_share_text}>
                        <ChatBubbleBottomCenterTextIcon className="w-4 h-4" />
                        {t("common.share_as_text")}
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={handle_share_vcard}>
                        <IdentificationIcon className="w-4 h-4" />
                        {t("common.share_as_vcard")}
                      </DropdownMenuItem>
                      {can_share_native && (
                        <DropdownMenuItem onSelect={handle_download_vcard}>
                          <ArrowDownTrayIcon className="w-4 h-4 stroke-current stroke-[1.1]" />
                          {t("common.export_selection_vcf")}
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                )}
                {!is_editing && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                      onSelect={() => on_delete_request(selected_contact)}
                    >
                      <TrashIcon className="w-4 h-4" />
                      {t("common.delete")}
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
        {show_history && selected_contact ? (
          <div className="space-y-6">
            <div>
              <h3 className="aster_island_section_title mb-2 px-1">
                {t("common.change_history")}
              </h3>
              {(selected_contact.revisions ?? []).length === 0 ? (
                <div className="aster_island aster_island_pad_sm">
                  <p className="text-[13px] text-txt-muted">
                    {t("common.no_contact_changes")}
                  </p>
                </div>
              ) : (
                <ul className="aster_island aster_island_divided">
                  {(selected_contact.revisions ?? []).map((revision) => (
                    <li
                      key={revision.changed_at}
                      className="aster_island_row justify-between"
                    >
                      <span className="min-w-0 flex-1 truncate text-[13px] text-txt-secondary">
                        {format_full_datetime(new Date(revision.changed_at))}
                      </span>
                      <button
                        className="flex-shrink-0 text-[12.5px] font-medium text-[color:var(--accent-color)] hover:underline"
                        type="button"
                        onClick={() =>
                          void on_undo_change?.(selected_contact, revision)
                        }
                      >
                        {t("common.undo_change")}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <ContactHistoryPanel contact_emails={selected_contact.emails} />
          </div>
        ) : !is_editing && !is_creating_new && selected_contact ? (
          <ContactView
            contact={selected_contact}
            draft={draft}
            group_names={group_names}
            on_copy={on_copy}
            t={t}
          />
        ) : (
          <div className="space-y-10">
            <Section title={t("common.identity")}>
              <div className="grid grid-cols-2 gap-3">
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.first_name_placeholder")}
                  readOnly={!is_editing}
                  value={draft.first_name}
                  onChange={(e) =>
                    handle_field_change("first_name", e.target.value)
                  }
                />
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.last_name_placeholder")}
                  readOnly={!is_editing}
                  value={draft.last_name}
                  onChange={(e) =>
                    handle_field_change("last_name", e.target.value)
                  }
                />
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.middle_name")}
                  readOnly={!is_editing}
                  value={draft.middle_name}
                  onChange={(e) =>
                    handle_field_change("middle_name", e.target.value)
                  }
                />
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.title")}
                  readOnly={!is_editing}
                  value={draft.title}
                  onChange={(e) => handle_field_change("title", e.target.value)}
                />
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.name_suffix")}
                  readOnly={!is_editing}
                  value={draft.name_suffix}
                  onChange={(e) =>
                    handle_field_change("name_suffix", e.target.value)
                  }
                />
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.nickname")}
                  readOnly={!is_editing}
                  value={draft.nickname}
                  onChange={(e) =>
                    handle_field_change("nickname", e.target.value)
                  }
                />
                <input
                  className={FIELD_CLASS}
                  maxLength={MAX_PRONOUNS_LENGTH}
                  placeholder={t("common.pronouns")}
                  readOnly={!is_editing}
                  value={draft.pronouns}
                  onChange={(e) =>
                    handle_field_change("pronouns", e.target.value)
                  }
                />
              </div>
              <button
                className="flex items-center gap-1.5 text-[12px] text-txt-secondary hover:text-txt-primary transition-colors"
                type="button"
                onClick={() => set_show_more((v) => !v)}
              >
                {show_more ? (
                  <ChevronDownIcon className="w-4 h-4" />
                ) : (
                  <ChevronRightIcon className="w-4 h-4 rtl:-scale-x-100" />
                )}
                {show_more ? t("common.show_less") : t("common.show_more")}
              </button>
              {show_more && (
                <div className="grid grid-cols-2 gap-3">
                  <input
                    className={FIELD_CLASS}
                    placeholder={t("common.phonetic_first_name")}
                    readOnly={!is_editing}
                    value={draft.phonetic_first_name}
                    onChange={(e) =>
                      handle_field_change("phonetic_first_name", e.target.value)
                    }
                  />
                  <input
                    className={FIELD_CLASS}
                    placeholder={t("common.phonetic_middle_name")}
                    readOnly={!is_editing}
                    value={draft.phonetic_middle_name}
                    onChange={(e) =>
                      handle_field_change(
                        "phonetic_middle_name",
                        e.target.value,
                      )
                    }
                  />
                  <input
                    className={FIELD_CLASS}
                    placeholder={t("common.phonetic_last_name")}
                    readOnly={!is_editing}
                    value={draft.phonetic_last_name}
                    onChange={(e) =>
                      handle_field_change("phonetic_last_name", e.target.value)
                    }
                  />
                </div>
              )}
            </Section>

            <Section title={t("common.communication")}>
              <div>
                <FieldLabel icon={EnvelopeIcon}>{t("common.email")}</FieldLabel>
                <TypedList
                  disabled={!is_editing}
                  entries={draft.email_entries}
                  on_add={() =>
                    update_list("email_entries", (l) => [
                      ...l,
                      { value: "", type: "other" },
                    ])
                  }
                  on_change={(idx, value) =>
                    update_list("email_entries", (l) =>
                      l.map((e, i) => (i === idx ? { ...e, value } : e)),
                    )
                  }
                  on_remove={(idx) =>
                    update_list("email_entries", (l) =>
                      l.filter((_, i) => i !== idx),
                    )
                  }
                  allow_custom
                  on_label_change={(idx, label) =>
                    update_list("email_entries", (l) =>
                      l.map((e, i) => (i === idx ? { ...e, label } : e)),
                    )
                  }
                  on_type_change={(idx, type) =>
                    update_list("email_entries", (l) =>
                      l.map((e, i) =>
                        i === idx ? { ...e, type: type as EmailEntryType } : e,
                      ),
                    )
                  }
                  options={EMAIL_TYPE_OPTIONS}
                  placeholder="name@example.com"
                  t={t}
                  type_default="other"
                />
              </div>
              <div>
                <FieldLabel icon={PhoneIcon}>{t("common.phone")}</FieldLabel>
                <TypedList
                  disabled={!is_editing}
                  entries={draft.phone_entries}
                  on_add={() =>
                    update_list("phone_entries", (l) => [
                      ...l,
                      { value: "", type: "mobile" },
                    ])
                  }
                  on_change={(idx, value) =>
                    update_list("phone_entries", (l) =>
                      l.map((p, i) => (i === idx ? { ...p, value } : p)),
                    )
                  }
                  on_remove={(idx) =>
                    update_list("phone_entries", (l) =>
                      l.filter((_, i) => i !== idx),
                    )
                  }
                  allow_custom
                  on_label_change={(idx, label) =>
                    update_list("phone_entries", (l) =>
                      l.map((p, i) => (i === idx ? { ...p, label } : p)),
                    )
                  }
                  on_type_change={(idx, type) =>
                    update_list("phone_entries", (l) =>
                      l.map((p, i) =>
                        i === idx ? { ...p, type: type as PhoneEntryType } : p,
                      ),
                    )
                  }
                  options={PHONE_TYPE_OPTIONS}
                  placeholder={t("common.phone_placeholder")}
                  t={t}
                  type_default="mobile"
                />
              </div>
              <div>
                <FieldLabel icon={ChatBubbleLeftRightIcon}>
                  {t("common.instant_messengers")}
                </FieldLabel>
                <TypedList
                  disabled={!is_editing}
                  entries={draft.instant_messengers}
                  on_add={() =>
                    update_list("instant_messengers", (l) => [
                      ...l,
                      { value: "", type: "signal" },
                    ])
                  }
                  on_change={(idx, value) =>
                    update_list("instant_messengers", (l) =>
                      l.map((m, i) => (i === idx ? { ...m, value } : m)),
                    )
                  }
                  on_remove={(idx) =>
                    update_list("instant_messengers", (l) =>
                      l.filter((_, i) => i !== idx),
                    )
                  }
                  on_type_change={(idx, type) =>
                    update_list("instant_messengers", (l) =>
                      l.map((m, i) =>
                        i === idx
                          ? { ...m, type: type as InstantMessengerType }
                          : m,
                      ),
                    )
                  }
                  options={IM_TYPE_OPTIONS}
                  placeholder={t("common.username")}
                  t={t}
                  type_default="signal"
                />
              </div>
            </Section>

            {!is_creating_new &&
              selected_contact &&
              selected_contact.emails.length > 0 && (
                <Section
                  info={
                    <span className="contact_encryption_info inline-flex">
                      <EncryptionInfoDropdown
                        description_key="common.contact_encryption_info"
                        e2e_verified
                        has_pq_protection={true}
                        is_external={false}
                        size={15}
                      />
                    </span>
                  }
                  title={t("settings.encryption")}
                >
                  <div className="space-y-2">
                    {selected_contact.emails.map((email) => (
                      <ContactPgpKeyRow
                        key={email}
                        email={email}
                        on_copy={on_copy}
                        t={t}
                      />
                    ))}
                  </div>
                </Section>
              )}

            <Section title={t("common.work")}>
              <div className="grid grid-cols-2 gap-3">
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.role")}
                  readOnly={!is_editing}
                  value={draft.role}
                  onChange={(e) => handle_field_change("role", e.target.value)}
                />
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.department")}
                  readOnly={!is_editing}
                  value={draft.department}
                  onChange={(e) =>
                    handle_field_change("department", e.target.value)
                  }
                />
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.company")}
                  readOnly={!is_editing}
                  value={draft.company}
                  onChange={(e) =>
                    handle_field_change("company", e.target.value)
                  }
                />
                <input
                  className={FIELD_CLASS}
                  placeholder={t("common.comment")}
                  readOnly={!is_editing}
                  value={draft.comment}
                  onChange={(e) =>
                    handle_field_change("comment", e.target.value)
                  }
                />
              </div>
            </Section>

            {!is_creating_new && selected_contact && (
              <Section title={t("common.contact_groups")}>
                <ContactGroupsField
                  contact={selected_contact}
                  on_toggle_group={(group_id, should_add) =>
                    on_toggle_group?.(selected_contact, group_id, should_add)
                  }
                />
              </Section>
            )}

            <Section title={t("common.personal")}>
              <div>
                <FieldLabel icon={CakeIcon}>{t("common.birthday")}</FieldLabel>
                {is_editing ? (
                  <ContactBirthdayInput
                    field_class_name={FIELD_CLASS}
                    label={t("common.birthday")}
                    on_change={(value) =>
                      handle_field_change("birthday", value)
                    }
                    value={draft.birthday}
                  />
                ) : (
                  <input
                    readOnly
                    aria-label={t("common.birthday")}
                    className={FIELD_CLASS}
                    placeholder={app_date_format()}
                    value={
                      birthday_is_partial
                        ? format_contact_date(draft.birthday)
                        : format_iso_date(
                            contact_date_input_value(draft.birthday) ||
                              draft.birthday,
                          )
                    }
                  />
                )}
              </div>
              <div>
                <FieldLabel icon={CalendarIcon}>{t("common.dates")}</FieldLabel>
                <TypedList
                  disabled={!is_editing}
                  entries={draft.date_entries}
                  input_type="date"
                  on_add={() =>
                    update_list("date_entries", (l) => [
                      ...l,
                      { value: "", type: "anniversary" },
                    ])
                  }
                  on_change={(idx, value) =>
                    update_list("date_entries", (l) =>
                      l.map((d, i) => (i === idx ? { ...d, value } : d)),
                    )
                  }
                  on_remove={(idx) =>
                    update_list("date_entries", (l) =>
                      l.filter((_, i) => i !== idx),
                    )
                  }
                  on_type_change={(idx, type) =>
                    update_list("date_entries", (l) =>
                      l.map((d, i) =>
                        i === idx ? { ...d, type: type as DateEntryType } : d,
                      ),
                    )
                  }
                  options={DATE_TYPE_OPTIONS}
                  placeholder="YYYY-MM-DD"
                  t={t}
                  type_default="anniversary"
                />
              </div>
              <div>
                <FieldLabel icon={UsersIcon}>
                  {t("common.relations")}
                </FieldLabel>
                <RelationList
                  disabled={!is_editing}
                  entries={draft.related_people}
                  on_change={(next) =>
                    update_list("related_people", () => next)
                  }
                  t={t}
                />
              </div>
              <div>
                <FieldLabel icon={MapPinIcon}>{t("common.address")}</FieldLabel>
                <AddressList
                  disabled={!is_editing}
                  entries={draft.address_entries}
                  on_add={() =>
                    update_list("address_entries", (l) => [
                      ...l,
                      { type: next_address_type(l) },
                    ])
                  }
                  on_change={(idx, patch) =>
                    update_list("address_entries", (l) =>
                      l.map((a, i) => (i === idx ? { ...a, ...patch } : a)),
                    )
                  }
                  on_remove={(idx) =>
                    update_list("address_entries", (l) =>
                      l.filter((_, i) => i !== idx),
                    )
                  }
                  t={t}
                />
              </div>
            </Section>

            <Section title={t("common.web_security")}>
              <div>
                <FieldLabel icon={GlobeAltIcon}>
                  {t("common.websites")}
                </FieldLabel>
                <TypedList
                  disabled={!is_editing}
                  entries={draft.websites}
                  on_add={() =>
                    update_list("websites", (l) => [
                      ...l,
                      { value: "", type: "private" },
                    ])
                  }
                  on_change={(idx, value) =>
                    update_list("websites", (l) =>
                      l.map((w, i) => (i === idx ? { ...w, value } : w)),
                    )
                  }
                  on_remove={(idx) =>
                    update_list("websites", (l) =>
                      l.filter((_, i) => i !== idx),
                    )
                  }
                  on_type_change={(idx, type) =>
                    update_list("websites", (l) =>
                      l.map((w, i) =>
                        i === idx ? { ...w, type: type as WebsiteType } : w,
                      ),
                    )
                  }
                  options={WEBSITE_TYPE_OPTIONS}
                  placeholder="https://example.com"
                  t={t}
                  type_default="private"
                />
              </div>
              <div>
                <FieldLabel icon={HashtagIcon}>
                  {t("common.social_networks")}
                </FieldLabel>
                <TypedList
                  allow_custom
                  disabled={!is_editing}
                  entries={draft.social_networks}
                  label_max_length={MAX_SOCIAL_LABEL_LENGTH}
                  max_entries={MAX_SOCIAL_NETWORKS}
                  value_max_length={MAX_SOCIAL_VALUE_LENGTH}
                  on_label_change={(idx, label) =>
                    update_list("social_networks", (l) =>
                      l.map((s, i) => (i === idx ? { ...s, label } : s)),
                    )
                  }
                  on_add={() =>
                    update_list("social_networks", (l) => [
                      ...l,
                      { value: "", type: "twitter" },
                    ])
                  }
                  on_change={(idx, value) =>
                    update_list("social_networks", (l) =>
                      l.map((s, i) => (i === idx ? { ...s, value } : s)),
                    )
                  }
                  on_remove={(idx) =>
                    update_list("social_networks", (l) =>
                      l.filter((_, i) => i !== idx),
                    )
                  }
                  on_type_change={(idx, type) =>
                    update_list("social_networks", (l) =>
                      l.map((s, i) =>
                        i === idx
                          ? { ...s, type: type as SocialNetworkType }
                          : s,
                      ),
                    )
                  }
                  options={SOCIAL_TYPE_OPTIONS}
                  placeholder="@handle"
                  t={t}
                  type_default="twitter"
                />
              </div>
            </Section>

            <Section title={t("common.notes")}>
              <textarea
                className="w-full min-h-[120px] resize-none rounded-[var(--aster-radius-field)] bg-[var(--aster-field-bg)] px-3.5 py-3 text-[14px] text-txt-primary placeholder:text-txt-muted outline-none transition-[background-color,box-shadow] hover:bg-[var(--aster-field-hover)] focus:bg-[var(--aster-field-bg)] focus:shadow-[inset_0_0_0_2px_var(--accent-color)] read-only:cursor-default"
                placeholder={t("common.notes_placeholder")}
                readOnly={!is_editing}
                value={draft.notes}
                onChange={(e) => handle_field_change("notes", e.target.value)}
              />
            </Section>
          </div>
        )}
      </div>

      {(is_editing || is_creating_new) && (
        <div className="flex-shrink-0 bg-surf-primary">
          <div className="px-3 md:px-6 py-3 flex items-center justify-between">
            {is_creating_new || !selected_contact ? (
              <span />
            ) : (
              <Button
                className="h-9 px-4 text-[13px]"
                variant="destructive"
                onClick={() => on_delete_request(selected_contact)}
              >
                {t("common.delete_contact")}
              </Button>
            )}
            <div className="flex items-center gap-2">
              <Button
                className="h-9 px-4 text-[13px]"
                variant="outline"
                onClick={handle_cancel}
              >
                {t("common.cancel")}
              </Button>
              <Button
                className="h-9 px-4 text-[13px]"
                disabled={is_submitting}
                onClick={handle_save}
              >
                {t("common.save")}
              </Button>
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal
        cancel_text={t("common.cancel")}
        confirm_text={t("common.discard")}
        is_open={is_discard_open}
        message={t("common.unsaved_changes_body")}
        on_cancel={() => set_is_discard_open(false)}
        on_confirm={discard_edits}
        title={t("common.discard_changes_title")}
        variant="danger"
      />
    </div>
  );
}
