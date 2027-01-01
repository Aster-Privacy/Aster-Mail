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
import { use_display_sender_id } from "@/lib/display_address_preference";
import type { MailPriority } from "@/services/mail_priority";
import type { DecryptedContact } from "@/types/contacts";
import type { DecryptedRecentRecipient } from "@/types/recent_recipients";
import type { SenderOption } from "@/hooks/use_sender_aliases";
import type { Badge } from "@/services/api/user";
import type { UseEditorReturn } from "@/hooks/use_editor";
import type { RecipientLockScope } from "@/services/recipient_lock_state";
import type { ReplyFromMismatchState } from "@/components/modals/reply_from_mismatch_modal";

import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
  useReducer,
  useMemo,
} from "react";
import { flushSync } from "react-dom";

import { use_suggestion_contacts } from "@/hooks/use_suggestion_contacts";
import {
  list_recent_recipients,
  decrypt_recent_recipients,
} from "@/services/api/recent_recipients";
import { use_sender_aliases } from "@/hooks/use_sender_aliases";
import { signature_for_sender } from "@/lib/sender_signature";
import {
  get_preferred_sender_id,
  set_preferred_sender_id,
  subscribe_preferred_sender,
} from "@/lib/preferred_sender";
import { use_preferred_sender_ready } from "@/hooks/use_preferred_sender_ready";
import { resolve_from_sender } from "@/components/compose/resolve_from_sender";
import { reply_from_guard_state } from "@/components/compose/reply_from_guard";
import { sender_is_pending } from "@/components/compose/sender_pending";
import { compose_selected_alias } from "@/components/compose/selected_alias";
import {
  use_ghost_mode,
  type UseGhostModeReturn,
} from "@/hooks/use_ghost_mode";
import { use_ghost_sender_binding } from "@/hooks/use_ghost_sender_binding";
import { type UndoSendEvent } from "@/hooks/use_undo_send";
import { confirm_restored_compose } from "@/hooks/restored_compose_tickets";
import { use_i18n } from "@/lib/i18n/context";
import { fetch_my_badges } from "@/services/api/user";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { use_signatures } from "@/contexts/signatures_context";
import { use_my_badge_prefs } from "@/stores/my_badge_prefs_store";
import {
  begin_recipient_classification_session,
  is_internal_recipient,
  use_recipient_classification,
} from "@/services/recipient_classification";
import { draft_manager } from "@/services/crypto/encrypted_drafts";
import { sanitize_html } from "@/lib/html_sanitizer";
import { get_compose_sanitize_options } from "@/lib/compose_image_sources";
import { defer_compose_images } from "@/lib/compose_deferred_images";
import {
  contain_draft_quotes,
  read_compose_editor_html,
  resolve_quoted_image_blocking,
  type EditableQuotedHtmlOptions,
} from "@/lib/editable_quoted_html";
import {
  editor_plain_text,
  escape_html,
  escaped_html_to_plain_text,
} from "@/hooks/editor_utils";
import { get_max_total_attachments_size } from "@/services/attachment_limits";
import { build_compose_default_block } from "@/lib/compose_defaults";
import {
  find_own_signature,
  COMPOSE_CARET_BLOCK,
  SIGNATURE_GAP_BLOCK,
  insert_signature_node,
  flatten_editor_to_plain_text,
  to_plain_text_signature_node,
} from "@/lib/signature_html";
import { outgoing_html_to_plain_text } from "@/lib/outgoing_plain_text";
import { extract_cid_references } from "@/lib/cid_resolver";
import {
  cap_scoped_quote_images,
  embed_quoted_cid_images,
} from "@/lib/quoted_inline_images";
import { load_forward_attachments } from "@/services/forward_attachments";
import { show_toast } from "@/components/toast/simple_toast";
import {
  type Attachment,
  type RecipientsState,
  type InputsState,
  type VisibilityState,
  type DraftStatus,
  type EditDraftData,
  recipients_reducer,
  is_valid_email,
  INITIAL_RECIPIENTS,
  INITIAL_INPUTS,
  INITIAL_VISIBILITY,
  get_aster_footer,
} from "@/components/compose/compose_shared";
import {
  build_badge_html,
  forward_source_to_load,
} from "@/components/compose/compose_draft_helpers";
import { restore_draft_attachments } from "@/components/compose/restore_draft_attachments";
import { use_compose_attachments } from "@/components/compose/use_compose_attachments";
import { use_compose_quote_check } from "@/components/compose/use_compose_quote_check";
import { use_compose_send } from "@/components/compose/use_compose_send";
import { use_compose_drafts } from "@/components/compose/use_compose_drafts";
import { use_compose_editor } from "@/components/compose/use_compose_editor";
import { use_carried_draft_fields } from "@/components/compose/use_carried_draft_fields";
import { take_pending_send_stash } from "@/components/compose/pending_send_stash";
import {
  remove_own_aster_footer,
  strip_own_aster_footer_html,
} from "@/lib/aster_footer_strip";
import { ignore_error } from "@/lib/ignore_error";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { find_locked_expiry_feature } from "@/components/compose/expiry_plan_gate";
import {
  draft_schedule_time,
  EXPIRY_UNUSABLE,
  has_expiry_passed,
  has_missing_attachments,
  has_option_kinds,
  parse_expiry_date,
  PASSWORD_MISSING,
  to_draft_send_options,
  unresolved_draft_options,
  unresolved_option_kinds,
  with_draft_controls,
} from "@/services/draft_send_options";
import { open_draft_options } from "@/services/draft_options_record";
import { use_public_key_option } from "@/components/compose/use_public_key_option";
import { is_unconfirmed_draft } from "@/services/draft_origin";

export interface UseComposeOptions {
  on_close: () => void;
  edit_draft?: EditDraftData | null;
  on_draft_cleared?: () => void;
  initial_to?: string;
  selected_alias?: string | null;
  initial_attachments?: File[];
  initial_subject?: string;
  session_storage_key: string;
  init_trigger?: unknown;
  load_contacts_trigger?: unknown;
  enable_offline_queue?: boolean;
  enable_ctrl_enter_send?: boolean;
  initial_ghost_mode?: boolean;
  restore_undo_in_place?: boolean;
}

export interface UseComposeReturn {
  recipients: RecipientsState;
  inputs: InputsState;
  visibility: VisibilityState;
  subject: string;
  set_subject: (val: string) => void;
  message: string;
  contain_quoted_content: (html: string) => string;
  attachments: Attachment[];
  is_loading_attachments: boolean;
  show_delete_confirm: boolean;
  draft_status: DraftStatus;
  is_draft_unconfirmed: boolean;
  last_saved_time: Date | null;
  attachment_error: string | null;
  set_attachment_error: (val: string | null) => void;
  is_loading_forward_attachments: boolean;
  quote_needs_confirmation: boolean;
  confirm_quote: () => void;
  lacks_quote: boolean;
  add_missing_quote: () => Promise<void>;
  scheduled_time: Date | null;
  set_scheduled_time: (val: Date | null) => void;
  is_scheduling: boolean;
  contacts: DecryptedContact[];
  recent_recipients: DecryptedRecentRecipient[];
  sender_options: SenderOption[];
  aliases_loading: boolean;
  selected_sender: SenderOption | null;
  set_selected_sender: (val: SenderOption | null) => void;
  select_typed_sender: (val: SenderOption) => void;
  preferred_sender_id: string | null;
  set_preferred_sender: (id: string | null) => void;
  ghost_mode: UseGhostModeReturn;
  editor: UseEditorReturn;
  active_formats: Set<string>;
  is_mac: boolean;
  is_plain_text_mode: boolean;
  toggle_plain_text_mode: () => void;
  priority: MailPriority;
  set_priority: (priority: MailPriority) => void;
  attach_public_key: boolean;
  public_key_available: boolean;
  toggle_attach_public_key: () => void;
  show_plain_text_confirm: boolean;
  confirm_plain_text_mode: () => void;
  cancel_plain_text_confirm: () => void;
  has_external_recipients: boolean;
  has_sendable_recipients: boolean;
  expires_at: Date | null;
  set_expires_at: (val: Date | null) => void;
  expiry_password: string | null;
  set_expiry_password: (val: string | null) => void;
  reply_from_mismatch: ReplyFromMismatchState;

  attachments_scroll_ref: React.RefObject<HTMLDivElement>;
  file_input_ref: React.RefObject<HTMLInputElement>;
  message_textarea_ref: React.RefObject<HTMLDivElement>;

  update_input: (field: keyof InputsState, value: string) => void;
  add_recipient: (field: keyof RecipientsState, email: string) => void;
  remove_recipient: (field: keyof RecipientsState, email: string) => void;
  remove_last_recipient: (field: keyof RecipientsState) => void;
  replace_recipient: (
    field: keyof RecipientsState,
    from: string,
    email: string,
  ) => void;
  move_recipient: (
    from: keyof RecipientsState,
    to: keyof RecipientsState,
    email: string,
  ) => void;
  show_cc_field: () => void;
  show_bcc_field: () => void;
  hide_cc_field: () => void;
  hide_bcc_field: () => void;
  reset_form: () => void;
  clear_all_errors: () => void;
  remove_attachment: (id: string) => void;
  handle_file_select: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handle_files_drop: (files: File[]) => Promise<number>;
  trigger_file_select: () => void;
  handle_editor_input: () => void;
  handle_editor_paste: (e: React.ClipboardEvent) => void;
  handle_template_select: (content: string) => void;
  exec_format_command: (command: string) => void;
  handle_send: () => Promise<void>;
  is_sending: boolean;
  lane_viewer: string;
  handle_scheduled_send: () => Promise<void>;
  handle_delete_draft: () => Promise<void>;
  handle_show_delete_confirm: () => void;
  handle_hide_delete_confirm: () => void;
  handle_close: () => void;
  show_discard_confirm: boolean;
  confirm_discard_close: () => void;
  cancel_discard_close: () => void;
  pgp_enabled: boolean;
  pgp_override: boolean | null;
  toggle_pgp: () => void;
  lock_scope?: RecipientLockScope;

  schedule_picker_element: React.ReactNode;
  expiration_picker_element: React.ReactNode;
  template_picker_element: React.ReactNode;
}

let cached_my_badges: Badge[] | null = null;

function inject_html_with_inline_images(
  html: string,
  source_mail_id: string | undefined,
  is_active: () => boolean,
  apply: (resolved_html: string) => void,
): Promise<void> {
  if (!source_mail_id || extract_cid_references(html).length === 0) {
    apply(cap_scoped_quote_images(html));

    return Promise.resolve();
  }

  return embed_quoted_cid_images(html, source_mail_id, false, true).then(
    (resolved_html) => {
      if (is_active()) apply(resolved_html);
    },
  );
}

export function use_compose({
  on_close,
  edit_draft,
  on_draft_cleared,
  initial_to,
  selected_alias,
  initial_attachments,
  initial_subject,
  session_storage_key,
  init_trigger,
  load_contacts_trigger,
  enable_offline_queue = false,
  enable_ctrl_enter_send = false,
  initial_ghost_mode = false,
  restore_undo_in_place = true,
}: UseComposeOptions): UseComposeReturn {
  const { t } = use_i18n();
  const { user } = use_auth();
  const { preferences } = use_preferences();
  const { default_signature, get_formatted_signature, resolve_signature } =
    use_signatures();
  const quote_options_ref = useRef<() => EditableQuotedHtmlOptions>(() => ({
    block_remote_images: true,
  }));

  quote_options_ref.current = () => ({
    ...resolve_quoted_image_blocking({
      block_external_content: preferences.block_external_content,
      block_remote_images: preferences.block_remote_images,
      block_tracking_pixels: preferences.block_tracking_pixels,
      load_remote_images: preferences.load_remote_images,
      source_email_id: edit_draft?.reply_to_id ?? edit_draft?.forward_from_id,
    }),
    blocked_image_labels: {
      image: t("common.image_blocked"),
      tracking_pixel: t("common.tracking_pixel_blocked"),
    },
  });

  const contain_quoted_content = useCallback(
    (html: string) =>
      contain_draft_quotes(
        html,
        quote_options_ref.current(),
        !!edit_draft?.forward_from_id,
      ),
    [edit_draft?.forward_from_id],
  );

  const [recipients, dispatch_recipients] = useReducer(
    recipients_reducer,
    INITIAL_RECIPIENTS,
  );

  useState(() => {
    begin_recipient_classification_session();

    return null;
  });

  const [inputs, set_inputs] = useState<InputsState>(INITIAL_INPUTS);
  const [visibility, set_visibility] =
    useState<VisibilityState>(INITIAL_VISIBILITY);

  const [subject, set_subject] = useState("");
  const [priority, set_priority] = useState<MailPriority>("normal");
  const [message, set_message] = useState("");

  const [show_delete_confirm, set_show_delete_confirm] = useState(false);
  const [is_loading_forward_attachments, set_forward_attachments_state] =
    useState(false);
  const forward_attachments_loading_ref = useRef(false);
  const set_is_loading_forward_attachments = useCallback((loading: boolean) => {
    forward_attachments_loading_ref.current = loading;
    set_forward_attachments_state(loading);
  }, []);
  const is_forward_attachment_set_loading = useCallback(
    () => forward_attachments_loading_ref.current,
    [],
  );
  const [badges, set_badges] = useState<Badge[]>(() => cached_my_badges ?? []);
  const [badges_loaded, set_badges_loaded] = useState(
    () => cached_my_badges !== null,
  );
  const my_badge_prefs = use_my_badge_prefs();
  const include_badge_signature =
    preferences.show_badges_in_signature &&
    !!my_badge_prefs?.show_badge_signature &&
    !!my_badge_prefs?.active_badge_slug;
  const active_badge =
    include_badge_signature && my_badge_prefs?.active_badge_slug
      ? (badges.find((b) => b.slug === my_badge_prefs.active_badge_slug) ??
        null)
      : null;

  useEffect(() => {
    fetch_my_badges()
      .then((r) => {
        if (!r.data) return;
        cached_my_badges = r.data;
        set_badges(r.data);
      })
      .catch((caught) =>
        ignore_error("components/compose/use_compose:fetch_my_badges", caught),
      )
      .finally(() => set_badges_loaded(true));
  }, []);

  const is_sending_ref = useRef(false);
  const save_timer_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const message_textarea_ref = useRef<HTMLDivElement>(null);
  const draft_context_id_ref = useRef<string | null>(null);
  const initialized_ref = useRef(false);
  const content_initialized_ref = useRef(false);
  const inject_token_ref = useRef(0);
  const strip_photos_ref = useRef(true);

  strip_photos_ref.current = preferences.strip_exif_on_compose;

  const [scheduled_time, set_scheduled_time] = useState<Date | null>(null);
  const [is_scheduling, set_is_scheduling] = useState(false);
  const [expires_at, set_expires_at] = useState<Date | null>(null);
  const [expiry_password, set_expiry_password] = useState<string | null>(null);
  const [pgp_override, set_pgp_override] = useState<boolean | null>(null);
  const carried_fields = use_carried_draft_fields();
  const draft_fields = useMemo(
    () =>
      with_draft_controls(carried_fields.fields, {
        force_pgp: pgp_override === true,
        scheduled_at: scheduled_time,
      }),
    [carried_fields.fields, pgp_override, scheduled_time],
  );
  const { limits: plan_limits, is_feature_locked } = use_plan_limits();
  const expiry_restore_pending_ref = useRef(false);
  const plan_gate_ref = useRef({ plan_limits, is_feature_locked });

  plan_gate_ref.current = { plan_limits, is_feature_locked };
  const send_options_ref = useRef({ expires_at, expiry_password });

  send_options_ref.current = { expires_at, expiry_password };
  const contacts = use_suggestion_contacts(
    load_contacts_trigger !== false,
    load_contacts_trigger,
  );
  const [recent_recipients_list, set_recent_recipients_list] = useState<
    DecryptedRecentRecipient[]
  >([]);

  const [typed_sender_email, set_typed_sender_email] = useState<string | null>(
    null,
  );
  const thread_addresses = edit_draft?.thread_addresses;
  const { sender_options, loading: aliases_loading } = use_sender_aliases([
    edit_draft?.from_email,
    typed_sender_email,
    ...(thread_addresses ?? []),
  ]);
  const [selected_sender, set_selected_sender_state] =
    useState<SenderOption | null>(null);
  const sender_manually_selected_ref = useRef(false);
  const preferred_sender_ready = use_preferred_sender_ready();

  const before_sender_change_ref = useRef<() => void>(() => {});

  const set_selected_sender = useCallback((value: SenderOption | null) => {
    if (value !== null) before_sender_change_ref.current();
    sender_manually_selected_ref.current = value !== null;
    set_selected_sender_state(value);
  }, []);
  const select_typed_sender = useCallback(
    (value: SenderOption) => {
      set_typed_sender_email(value.email);
      set_selected_sender(value);
    },
    [set_selected_sender],
  );
  const display_sender_id = use_display_sender_id();
  const [preferred_sender_id, set_preferred_sender_id_state] = useState<
    string | null
  >(() => get_preferred_sender_id());

  const set_preferred_sender = useCallback((id: string | null) => {
    set_preferred_sender_id_state(id);
    set_preferred_sender_id(id);
  }, []);

  useEffect(() => {
    return subscribe_preferred_sender((id) => {
      set_preferred_sender_id_state(id);
    });
  }, []);
  const ghost_mode = use_ghost_mode();
  const initial_ghost_resolved = useRef(false);
  if (selected_sender?.type === "ghost") initial_ghost_resolved.current = true;
  const initial_ghost_pending =
    initial_ghost_mode && !initial_ghost_resolved.current;

  const attachment_hook = use_compose_attachments();

  const files_drop_ref = useRef<((files: File[]) => void) | null>(null);

  const recipients_ref = useRef(recipients);

  recipients_ref.current = recipients;

  const get_recipient_name = useCallback(() => {
    const primary = recipients_ref.current.to[0];

    if (!primary) return "";

    const local_part = primary.split("@")[0];

    return local_part ?? "";
  }, []);

  const initial_plain_text_mode =
    edit_draft &&
    (edit_draft.id !== "" ||
      Boolean(edit_draft.is_restored_send) ||
      Boolean(edit_draft.is_plain_text))
      ? Boolean(
          edit_draft.is_plain_text &&
          escaped_html_to_plain_text(edit_draft.message) !== null,
        )
      : undefined;

  const editor_hook = use_compose_editor({
    message_textarea_ref,
    set_message,
    on_files_drop: (files: File[]) => files_drop_ref.current?.(files),
    get_recipient_name,
    get_inline_image_budget: () =>
      get_max_total_attachments_size() -
      attachment_hook.get_total_attachments_size(),
    initial_plain_text_mode,
  });

  const is_plain_text_ref = useRef(editor_hook.is_plain_text_mode);

  is_plain_text_ref.current = editor_hook.is_plain_text_mode;

  const reset_form = useCallback(() => {
    dispatch_recipients({ type: "RESET" });
    set_inputs(INITIAL_INPUTS);
    set_visibility(INITIAL_VISIBILITY);
    set_subject("");
    set_priority("normal");
    set_message("");
    attachment_hook.reset_attachment_session();
    set_scheduled_time(null);
    set_is_scheduling(false);
    set_expires_at(null);
    set_expiry_password(null);
    set_pgp_override(null);
    carried_fields.restore(null);
    if (message_textarea_ref.current) {
      message_textarea_ref.current.innerHTML = "";
    }
  }, [attachment_hook.reset_attachment_session, carried_fields.restore]);

  const clear_all_errors = useCallback(() => {
    attachment_hook.set_attachment_error(null);
  }, [attachment_hook.set_attachment_error]);

  const flush_editor_input = editor_hook.editor.flush_input;
  const take_editor_input = editor_hook.editor.take_input;

  const flush_editor_input_now = useCallback(() => {
    flushSync(() => {
      flush_editor_input();
    });
  }, [flush_editor_input]);

  const take_pending_message = useCallback((): string | null => {
    const pending = take_editor_input();

    if (pending === null) return null;

    return is_plain_text_ref.current
      ? escape_html(pending).replace(/\n/g, "<br>")
      : pending;
  }, [take_editor_input]);

  const outgoing_message = editor_hook.is_plain_text_mode
    ? escape_html(message).replace(/\n/g, "<br>")
    : message;
  const branding_off = preferences.show_aster_branding === false;
  const plain_footer_label = `${t("common.secured_by_aster_mail")} Aster Mail`;
  const send_message = useMemo(
    () =>
      branding_off
        ? strip_own_aster_footer_html(
            outgoing_message,
            editor_hook.is_plain_text_mode ? plain_footer_label : null,
          )
        : outgoing_message,
    [
      branding_off,
      outgoing_message,
      editor_hook.is_plain_text_mode,
      plain_footer_label,
    ],
  );

  const auto_inserted_bodies_ref = useRef<string[]>([]);
  const auto_body_session_ref = useRef(false);
  const current_auto_body_ref = useRef<() => string>(() => "");

  current_auto_body_ref.current = () => {
    const sender_signature = signature_for_sender(
      selected_sender,
      resolve_signature,
      default_signature,
    );
    const signature_html =
      preferences.signature_mode === "auto" && sender_signature
        ? get_formatted_signature(sender_signature)
        : "";
    const badge_html = active_badge ? build_badge_html([active_badge]) : "";

    return (
      signature_html +
      badge_html +
      get_aster_footer(t, preferences.show_aster_branding)
    );
  };

  const get_auto_inserted_bodies = useCallback(
    (): string[] =>
      auto_body_session_ref.current
        ? [...auto_inserted_bodies_ref.current, current_auto_body_ref.current()]
        : [],
    [],
  );

  const draft_hook = use_compose_drafts({
    recipients,
    subject,
    message: outgoing_message,
    is_plain_text: editor_hook.is_plain_text_mode,
    from_email: selected_sender?.email,
    expires_at,
    expiry_password,
    draft_fields,
    attachments: attachment_hook.attachments,
    attachments_ref: attachment_hook.attachments_ref,
    edit_draft,
    on_close,
    on_draft_cleared,
    reset_form,
    is_sending_ref,
    save_timer_ref,
    draft_context_id_ref,
    has_pending_attachment_reads: attachment_hook.has_pending_attachment_reads,
    is_attachment_set_loading: is_forward_attachment_set_loading,
    flush_input: flush_editor_input_now,
    take_pending_message,
    get_auto_inserted_bodies,
  });

  const classified_recipients = useMemo(
    () => [...recipients.to, ...recipients.cc, ...recipients.bcc],
    [recipients],
  );

  use_recipient_classification(classified_recipients);

  const has_external_recipients = classified_recipients.some(
    (r) => !is_internal_recipient(r),
  );

  const attachment_count = attachment_hook.attachments.length;

  useEffect(() => {
    if (attachment_count === 0 || !scheduled_time) return;

    set_scheduled_time(null);
    show_toast(t("common.scheduled_no_attachments"), "warning");
  }, [attachment_count, scheduled_time, t]);

  const is_sender_pending = useCallback(
    () =>
      initial_ghost_pending ||
      sender_is_pending({
        loading: aliases_loading,
        chosen_by_user:
          sender_manually_selected_ref.current || ghost_mode.is_ghost_enabled,
        draft_from: edit_draft?.from_email,
        selected_email: selected_sender?.email,
        thread_bound: (thread_addresses?.length ?? 0) > 0,
        resolution_ready: preferred_sender_ready || !!preferred_sender_id,
      }),
    [
      initial_ghost_pending,
      thread_addresses,
      aliases_loading,
      ghost_mode.is_ghost_enabled,
      edit_draft?.from_email,
      selected_sender?.email,
      preferred_sender_ready,
      preferred_sender_id,
    ],
  );

  const own_addresses = useMemo(
    () =>
      [user?.email, ...sender_options.map((option) => option.email)].filter(
        (value): value is string => !!value,
      ),
    [user?.email, sender_options],
  );
  const insert_quote = async (html: string, source_id: string) => {
    const token = inject_token_ref.current;
    let is_inserted = false;

    await inject_html_with_inline_images(
      sanitize_html(html, get_compose_sanitize_options()).html,
      source_id,
      () => inject_token_ref.current === token,
      (resolved_html) => {
        const editor = message_textarea_ref.current;

        if (!editor) return;
        is_inserted = true;

        if (is_plain_text_ref.current) {
          const text = outgoing_html_to_plain_text(resolved_html).trim();

          editor.innerText = `${editor_plain_text(editor)}\n\n${text}`;
          set_message(editor_plain_text(editor));

          return;
        }

        editor.insertAdjacentHTML(
          "beforeend",
          defer_compose_images(
            contain_draft_quotes(resolved_html, quote_options_ref.current()),
          ),
        );
        set_message(read_compose_editor_html(editor.innerHTML));
      },
    );

    return is_inserted;
  };
  const {
    quote_send_block,
    quote_needs_confirmation,
    confirm_quote,
    lacks_quote,
    add_missing_quote,
  } = use_compose_quote_check({
    edit_draft,
    open_key: String(init_trigger),
    message: send_message,
    recipients: classified_recipients,
    own_addresses,
    has_attachments: attachment_count > 0,
    insert_quote,
  });

  const commit_typed_recipients_ref = useRef<() => boolean>(() => false);
  const flush_typed_recipients = useCallback(
    () => commit_typed_recipients_ref.current(),
    [],
  );

  const public_key_option = use_public_key_option({
    sender_email: selected_sender?.email || user?.email,
    fields: carried_fields.fields,
    preference: preferences.attach_public_key,
    choose: carried_fields.choose_public_key,
  });

  const send_hook = use_compose_send({
    flush_input: flush_editor_input_now,
    flush_recipients: flush_typed_recipients,
    recipients,
    subject,
    message: send_message,
    is_plain_text: editor_hook.is_plain_text_mode,
    priority,
    attachments: attachment_hook.attachments,
    has_pending_attachment_reads: attachment_hook.has_pending_attachment_reads,
    is_loading_forward_attachments,
    quote_send_block,
    contacts,
    selected_sender,
    is_sender_pending,
    has_external_recipients,
    expires_at,
    expiry_password,
    scheduled_time,
    pgp_state: [pgp_override, set_pgp_override],
    current_draft_fields: carried_fields.current,
    clear_unresolved: carried_fields.clear_unresolved,
    missing_files: carried_fields.missing_files,
    edit_draft,
    session_storage_key,
    enable_offline_queue,
    on_close,
    on_draft_cleared,
    reset_form,
    clear_all_errors,
    set_is_scheduling,
    is_sending_ref,
    save_timer_ref,
    draft_context_id_ref,
  });

  const has_user_content =
    message.trim().length > 0 ||
    subject.trim().length > 0 ||
    recipients.to.length + recipients.cc.length + recipients.bcc.length > 0;
  const sender_resolved_ref = useRef(false);
  const effective_selected_alias = compose_selected_alias(
    preferences.compose_from_selected_alias,
    edit_draft,
    selected_alias,
  );

  useLayoutEffect(() => {
    if (sender_options.length === 0) return;
    if (sender_manually_selected_ref.current) return;
    if (ghost_mode.is_ghost_enabled) return;
    if (!preferred_sender_ready && !preferred_sender_id) return;
    if (sender_resolved_ref.current && has_user_content) return;

    const resolved = resolve_from_sender({
      options: sender_options,
      draft_from: edit_draft?.from_email,
      thread_addresses,
      preferred_sender_id,
      display_sender_id,
      selected_alias: effective_selected_alias,
    });

    if (!resolved) return;
    sender_resolved_ref.current = !sender_is_pending({
      loading: aliases_loading,
      chosen_by_user: false,
      draft_from: edit_draft?.from_email,
      selected_email: resolved.option.email,
      thread_bound: (thread_addresses?.length ?? 0) > 0,
    });
    if (resolved.option.id === selected_sender?.id) return;

    set_selected_sender_state(resolved.option);
  }, [
    sender_options,
    selected_sender,
    preferred_sender_id,
    display_sender_id,
    preferred_sender_ready,
    edit_draft,
    ghost_mode.is_ghost_enabled,
    has_user_content,
    effective_selected_alias,
    aliases_loading,
  ]);

  useEffect(() => {
    if (aliases_loading || !selected_sender) return;
    if (selected_sender.type === "ghost") return;
    if (sender_options.some((o) => o.id === selected_sender.id)) return;

    sender_manually_selected_ref.current = false;
    sender_resolved_ref.current = false;
    set_selected_sender_state(null);
  }, [aliases_loading, sender_options, selected_sender]);

  const select_sender = use_ghost_sender_binding(
    ghost_mode,
    selected_sender,
    set_selected_sender,
  );

  const update_input = useCallback(
    (field: keyof InputsState, value: string) => {
      set_inputs((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const add_recipient = useCallback(
    (field: keyof RecipientsState, email: string) => {
      dispatch_recipients({ type: "ADD", field, email });
      set_inputs((prev) => ({ ...prev, [field]: "" }));
    },
    [],
  );

  const pending_recipient_inputs = useMemo(() => {
    const fields: (keyof RecipientsState)[] = ["to", "cc", "bcc"];

    return fields
      .map((field) => ({ field, email: inputs[field].trim() }))
      .filter((entry) => is_valid_email(entry.email));
  }, [inputs]);

  const has_sendable_recipients =
    recipients.to.length + recipients.cc.length + recipients.bcc.length > 0 ||
    pending_recipient_inputs.length > 0;

  useEffect(() => {
    if (pending_recipient_inputs.length === 0) return;

    const data = draft_hook.draft_data_ref.current;
    const merged: RecipientsState = {
      to: [...data.recipients.to],
      cc: [...data.recipients.cc],
      bcc: [...data.recipients.bcc],
    };

    pending_recipient_inputs.forEach((entry) => {
      if (merged[entry.field].includes(entry.email)) return;
      merged[entry.field].push(entry.email);
    });

    draft_hook.draft_data_ref.current = { ...data, recipients: merged };
  });

  useEffect(() => {
    const commit_pending_recipients = () => {
      if (document.visibilityState !== "hidden") return;
      if (is_sending_ref.current) return;

      pending_recipient_inputs.forEach((entry) =>
        add_recipient(entry.field, entry.email),
      );
    };

    document.addEventListener("visibilitychange", commit_pending_recipients);

    return () =>
      document.removeEventListener(
        "visibilitychange",
        commit_pending_recipients,
      );
  }, [pending_recipient_inputs, add_recipient]);

  const [pending_send_mode, set_pending_send_mode] = useState<
    "send" | "schedule" | null
  >(null);

  const invalid_recipient_inputs = useMemo(() => {
    const fields: (keyof RecipientsState)[] = ["to", "cc", "bcc"];

    return fields
      .map((field) => inputs[field].trim())
      .filter((value) => value.length > 0 && !is_valid_email(value));
  }, [inputs]);

  commit_typed_recipients_ref.current = () => {
    if (invalid_recipient_inputs.length > 0) {
      show_toast(t("common.please_enter_valid_email"), "error");

      return true;
    }

    if (pending_recipient_inputs.length > 0) {
      flushSync(() =>
        pending_recipient_inputs.forEach((entry) =>
          add_recipient(entry.field, entry.email),
        ),
      );
    }

    return false;
  };

  const flush_pending_recipients = useCallback(
    (mode: "send" | "schedule") => {
      if (invalid_recipient_inputs.length > 0) {
        show_toast(t("common.please_enter_valid_email"), "error");

        return true;
      }

      if (!has_sendable_recipients) {
        show_toast(t("errors.no_recipients"), "error");

        return true;
      }

      if (pending_recipient_inputs.length === 0) return false;

      pending_recipient_inputs.forEach((entry) =>
        add_recipient(entry.field, entry.email),
      );
      set_pending_send_mode(mode);

      return true;
    },
    [
      invalid_recipient_inputs,
      pending_recipient_inputs,
      has_sendable_recipients,
      add_recipient,
      t,
    ],
  );

  const send_hook_ref = useRef(send_hook);

  send_hook_ref.current = send_hook;

  const [reply_from_prompt, set_reply_from_prompt] = useState<
    "send" | "schedule" | null
  >(null);
  const pending_send_ack_ref = useRef(false);
  const reply_from_guard = reply_from_guard_state({
    draft_type: edit_draft?.draft_type,
    thread_addresses,
    sender_options,
    selected_email: selected_sender?.email,
    sender_chosen:
      sender_manually_selected_ref.current || ghost_mode.is_ghost_enabled,
  });
  const reply_from_guard_ref = useRef(reply_from_guard);

  reply_from_guard_ref.current = reply_from_guard;

  const needs_reply_from_prompt = useCallback(
    (kind: "send" | "schedule", acknowledged: boolean): boolean => {
      if (acknowledged) return false;
      if (is_sender_pending()) return false;
      if (!reply_from_guard_ref.current.needs_confirm) return false;
      set_reply_from_prompt(kind);

      return true;
    },
    [is_sender_pending],
  );

  const stop_for_passed_expiry = useCallback(
    (kind: "send" | "schedule"): boolean => {
      if (kind !== "send") return false;
      if (!has_expiry_passed(send_options_ref.current.expires_at)) return false;
      show_toast(t("common.message_expiry_passed"), "error");

      return true;
    },
    [t],
  );

  const run_send = useCallback(
    async (kind: "send" | "schedule", acknowledged: boolean) => {
      flush_editor_input_now();
      if (stop_for_passed_expiry(kind)) return;
      pending_send_ack_ref.current = acknowledged;

      if (flush_pending_recipients(kind)) return;
      if (needs_reply_from_prompt(kind, acknowledged)) return;

      if (kind === "schedule") {
        await send_hook_ref.current.handle_scheduled_send();

        return;
      }
      await send_hook_ref.current.handle_send();
    },
    [
      flush_editor_input_now,
      stop_for_passed_expiry,
      flush_pending_recipients,
      needs_reply_from_prompt,
    ],
  );

  const handle_send = useCallback(() => run_send("send", false), [run_send]);

  const handle_scheduled_send = useCallback(
    () => run_send("schedule", false),
    [run_send],
  );

  const reply_from_mismatch: ReplyFromMismatchState = {
    open: reply_from_prompt !== null,
    received: reply_from_guard.received ?? "",
    selected: selected_sender?.email ?? "",
    can_use_received: !!reply_from_guard.received_option,
    on_cancel: () => {
      set_reply_from_prompt(null);
    },
    on_send_anyway: () => {
      const kind = reply_from_prompt;

      set_reply_from_prompt(null);
      if (kind) void run_send(kind, true);
    },
    on_use_received: () => {
      const option = reply_from_guard.received_option;

      set_reply_from_prompt(null);
      if (!option) return;
      if (option.sending_disabled) {
        show_toast(t("errors.alias_sending_disabled"), "error");

        return;
      }
      set_selected_sender(option);
    },
  };

  useEffect(() => {
    if (!pending_send_mode) return;

    const mode = pending_send_mode;
    const acknowledged = pending_send_ack_ref.current;

    pending_send_ack_ref.current = false;
    set_pending_send_mode(null);
    if (stop_for_passed_expiry(mode)) return;
    if (needs_reply_from_prompt(mode, acknowledged)) return;
    if (mode === "schedule") {
      void send_hook.handle_scheduled_send();

      return;
    }
    void send_hook.handle_send();
  }, [
    pending_send_mode,
    stop_for_passed_expiry,
    needs_reply_from_prompt,
    send_hook.handle_send,
    send_hook.handle_scheduled_send,
  ]);

  const remove_recipient = useCallback(
    (field: keyof RecipientsState, email: string) => {
      dispatch_recipients({ type: "REMOVE", field, email });
    },
    [],
  );

  const remove_last_recipient = useCallback((field: keyof RecipientsState) => {
    dispatch_recipients({ type: "REMOVE_LAST", field });
  }, []);

  const replace_recipient = useCallback(
    (field: keyof RecipientsState, from: string, email: string) => {
      dispatch_recipients({ type: "REPLACE", field, from, email });
    },
    [],
  );

  const move_recipient = useCallback(
    (from: keyof RecipientsState, to: keyof RecipientsState, email: string) => {
      dispatch_recipients({ type: "MOVE", from, to, email });
      if (to !== "to") {
        set_visibility((prev) => ({ ...prev, [to]: true }));
      }
    },
    [],
  );

  const show_cc_field = useCallback(
    () => set_visibility((prev) => ({ ...prev, cc: true })),
    [],
  );
  const show_bcc_field = useCallback(
    () => set_visibility((prev) => ({ ...prev, bcc: true })),
    [],
  );
  const hide_cc_field = useCallback(() => {
    dispatch_recipients({ type: "SET", field: "cc", emails: [] });
    set_inputs((prev) => ({ ...prev, cc: "" }));
    set_visibility((prev) => ({ ...prev, cc: false }));
  }, []);
  const hide_bcc_field = useCallback(() => {
    dispatch_recipients({ type: "SET", field: "bcc", emails: [] });
    set_inputs((prev) => ({ ...prev, bcc: "" }));
    set_visibility((prev) => ({ ...prev, bcc: false }));
  }, []);

  useEffect(() => {
    const load_recent_recipients_fn = async () => {
      if (!preferences.auto_save_recent_recipients) {
        set_recent_recipients_list([]);

        return;
      }

      try {
        const response = await list_recent_recipients(50);

        if (response.data?.items) {
          const decrypted = await decrypt_recent_recipients(
            response.data.items,
          );

          set_recent_recipients_list(decrypted);
        }
      } catch {
        set_recent_recipients_list([]);
      }
    };

    load_recent_recipients_fn();
  }, [load_contacts_trigger, preferences.auto_save_recent_recipients]);

  useLayoutEffect(() => {
    if (init_trigger === undefined) {
      if (initialized_ref.current) return;
      initialized_ref.current = true;
    }

    inject_token_ref.current += 1;

    is_sending_ref.current = false;
    draft_hook.user_modified_ref.current = false;
    auto_inserted_bodies_ref.current = [];
    auto_body_session_ref.current = false;
    reset_form();
    draft_hook.set_draft_status("idle");
    set_inputs(INITIAL_INPUTS);
    set_show_delete_confirm(false);
    clear_all_errors();

    if (draft_context_id_ref.current) {
      draft_manager.clear_context(draft_context_id_ref.current);
      draft_context_id_ref.current = null;
    }

    if (edit_draft) {
      draft_context_id_ref.current = draft_manager.load_context(
        edit_draft.id,
        edit_draft.version,
        edit_draft.draft_type || "new",
        edit_draft.reply_to_id,
        edit_draft.forward_from_id,
        edit_draft.restore_owner,
        to_draft_send_options(
          edit_draft.expires_at,
          edit_draft.expiry_password,
        ),
      );
      if (session_storage_key) {
        draft_manager.set_context_owner(
          draft_context_id_ref.current,
          session_storage_key,
        );
      }
      const is_unsaved_restore =
        !!edit_draft.is_restored_send && edit_draft.id === "";

      draft_hook.just_loaded_draft_ref.current = !is_unsaved_restore;
      dispatch_recipients({
        type: "SET",
        field: "to",
        emails: edit_draft.to_recipients,
      });
      dispatch_recipients({
        type: "SET",
        field: "cc",
        emails: edit_draft.cc_recipients,
      });
      dispatch_recipients({
        type: "SET",
        field: "bcc",
        emails: edit_draft.bcc_recipients,
      });
      set_subject(edit_draft.subject);
      const is_saved_draft =
        edit_draft.id !== "" || Boolean(edit_draft.is_restored_send);
      const plain_draft_text = edit_draft.is_plain_text
        ? escaped_html_to_plain_text(edit_draft.message)
        : null;
      const next_plain_text_mode =
        plain_draft_text !== null
          ? true
          : is_saved_draft
            ? false
            : preferences.compose_mode === "plain_text";

      is_plain_text_ref.current = next_plain_text_mode;
      editor_hook.set_plain_text_mode(next_plain_text_mode);
      set_message(
        plain_draft_text ??
          (next_plain_text_mode
            ? outgoing_html_to_plain_text(edit_draft.message)
            : edit_draft.message),
      );
      const restored_expiry = parse_expiry_date(edit_draft.expires_at);
      const restored_password = edit_draft.expiry_password || null;
      const limits_loaded = plan_gate_ref.current.plan_limits !== null;

      set_expires_at(restored_expiry);
      set_expiry_password(restored_password);
      set_scheduled_time(draft_schedule_time(edit_draft));
      set_pgp_override(edit_draft.draft_options?.force_pgp === true || null);
      carried_fields.restore(edit_draft);
      const unresolved = unresolved_draft_options(edit_draft);
      const has_unresolved = has_option_kinds(
        unresolved_option_kinds(unresolved),
      );

      if (has_missing_attachments(unresolved)) {
        show_toast(t("common.draft_files_missing"), "warning", 8000);
      }
      if (has_unresolved) {
        show_toast(t("common.draft_options_missing"), "warning", 8000);
      }
      expiry_restore_pending_ref.current =
        !limits_loaded && (!!restored_expiry || !!restored_password);
      if (
        find_locked_expiry_feature({
          expires_at: restored_expiry,
          expiry_password: restored_password,
          limits_loaded,
          is_feature_locked: plan_gate_ref.current.is_feature_locked,
        })
      ) {
        show_toast(t("common.draft_options_need_upgrade"), "warning", 8000);
      } else if (has_expiry_passed(restored_expiry)) {
        show_toast(t("common.message_expiry_passed"), "warning", 8000);
      }
      if (edit_draft.id) {
        const options_token = inject_token_ref.current;

        void open_draft_options(
          edit_draft.id,
          {
            expires_at: edit_draft.expires_at,
            expiry_password: edit_draft.expiry_password,
          },
          edit_draft.restore_owner,
        ).then((missing) => {
          if (inject_token_ref.current !== options_token) return;
          if (has_option_kinds(missing) && !has_unresolved) {
            show_toast(t("common.draft_options_missing"), "warning", 8000);
          }
        });
      }
      if (edit_draft.attachments && edit_draft.attachments.length > 0) {
        const restored_files = restore_draft_attachments(
          edit_draft.attachments,
          strip_photos_ref.current,
        );

        attachment_hook.set_attachments(restored_files.attachments);
        if (restored_files.unstripped.length > 0) {
          show_toast(
            t("common.metadata_not_removed", {
              names: restored_files.unstripped.join(", "),
            }),
            "warning",
            5000,
          );
        }
      }
      set_visibility({
        cc: edit_draft.cc_recipients.length > 0,
        bcc: edit_draft.bcc_recipients.length > 0,
      });
      if (!is_unsaved_restore) {
        draft_hook.set_draft_status("saved");
        draft_hook.set_last_saved_time(new Date(edit_draft.updated_at));
      }

      const forward_source_id = forward_source_to_load(edit_draft);

      if (forward_source_id) {
        const attachments_token = inject_token_ref.current;

        set_is_loading_forward_attachments(true);
        load_forward_attachments(forward_source_id, {
          body_html: edit_draft.message,
          is_cancelled: () => inject_token_ref.current !== attachments_token,
          on_dropped: (_count, reason) => {
            if (inject_token_ref.current !== attachments_token) return;

            attachment_hook.set_attachment_error(
              reason === "changed"
                ? t("common.forward_attachments_changed")
                : reason === "unavailable"
                  ? t("common.forward_attachments_unavailable")
                  : t("common.forward_attachments_locked"),
            );
          },
          on_missing: (files) => {
            if (inject_token_ref.current !== attachments_token) return;

            carried_fields.add_missing_files(files);
          },
        })
          .then((carried) => {
            if (inject_token_ref.current !== attachments_token) return;
            if (carried.length === 0) return;

            attachment_hook.set_attachments((prev) => {
              const seen = new Set(
                prev.map((a) => `${a.name}:${a.size_bytes}`),
              );

              return [
                ...prev,
                ...carried.filter(
                  (a) => !seen.has(`${a.name}:${a.size_bytes}`),
                ),
              ];
            });
          })
          .catch((caught) => {
            if (inject_token_ref.current === attachments_token) {
              carried_fields.add_missing_files();
              attachment_hook.set_attachment_error(
                t("common.forward_attachments_unavailable"),
              );
            }
            ignore_error(
              "components/compose/use_compose:load_recent_recipients_fn",
              caught,
            );
          })
          .finally(() => {
            if (inject_token_ref.current === attachments_token) {
              set_is_loading_forward_attachments(false);
            }
          });
      } else {
        set_is_loading_forward_attachments(false);
      }

      if (plain_draft_text !== null) {
        if (message_textarea_ref.current) {
          message_textarea_ref.current.innerText = plain_draft_text;
        }
      } else if (message_textarea_ref.current && edit_draft.message) {
        draft_hook.just_loaded_draft_ref.current = !is_unsaved_restore;
        const sanitized_result = sanitize_html(
          edit_draft.message,
          get_compose_sanitize_options(),
        );
        const token = inject_token_ref.current;

        void inject_html_with_inline_images(
          sanitized_result.html,
          edit_draft.reply_to_id ?? edit_draft.forward_from_id,
          () => inject_token_ref.current === token,
          (resolved_html) => {
            if (!message_textarea_ref.current) return;

            message_textarea_ref.current.innerHTML = defer_compose_images(
              contain_draft_quotes(
                resolved_html,
                quote_options_ref.current(),
                !!edit_draft.forward_from_id,
              ),
            );
            set_message(
              is_plain_text_ref.current
                ? editor_plain_text(message_textarea_ref.current)
                : read_compose_editor_html(
                    message_textarea_ref.current.innerHTML,
                  ),
            );
          },
        );
      }
    } else {
      const next_plain_text_mode = preferences.compose_mode === "plain_text";

      is_plain_text_ref.current = next_plain_text_mode;
      editor_hook.set_plain_text_mode(next_plain_text_mode);
      draft_context_id_ref.current = draft_manager.create_context("new");
      if (session_storage_key) {
        draft_manager.set_context_owner(
          draft_context_id_ref.current,
          session_storage_key,
        );
      }
      content_initialized_ref.current = false;
      set_is_loading_forward_attachments(false);

      if (initial_to) {
        const emails = initial_to
          .split(",")
          .map((e) => e.trim())
          .filter((e) => is_valid_email(e));

        if (emails.length > 0) {
          dispatch_recipients({ type: "SET", field: "to", emails });
        }
      }

      if (initial_subject) {
        set_subject(initial_subject);
      }

      if (initial_attachments && initial_attachments.length > 0) {
        files_drop_ref.current?.(initial_attachments);
      }
    }

    return () => {
      inject_token_ref.current += 1;
      if (save_timer_ref.current) {
        clearTimeout(save_timer_ref.current);
        save_timer_ref.current = null;
      }
    };
  }, [init_trigger]);

  useEffect(() => {
    if (!expiry_restore_pending_ref.current || plan_limits === null) return;
    expiry_restore_pending_ref.current = false;

    if (
      find_locked_expiry_feature({
        ...send_options_ref.current,
        limits_loaded: true,
        is_feature_locked,
      })
    ) {
      show_toast(t("common.draft_options_need_upgrade"), "warning", 8000);
    }
  }, [plan_limits, is_feature_locked, t]);

  useLayoutEffect(() => {
    if (content_initialized_ref.current) return;

    const is_fresh_reply_forward =
      !!edit_draft &&
      edit_draft.id === "" &&
      edit_draft.draft_type !== "new" &&
      !edit_draft.is_restored_send;

    if (edit_draft && !is_fresh_reply_forward) return;

    if (include_badge_signature && !badges_loaded) return;

    content_initialized_ref.current = true;

    if (!message_textarea_ref.current) return;

    draft_hook.just_loaded_draft_ref.current = true;

    let content = "";

    const badge_html = active_badge ? build_badge_html([active_badge]) : "";

    const initial_signature = signature_for_sender(
      selected_sender,
      resolve_signature,
      default_signature,
    );
    const signature_block =
      preferences.signature_mode === "auto" && initial_signature
        ? SIGNATURE_GAP_BLOCK +
          get_formatted_signature(initial_signature) +
          badge_html
        : badge_html;

    const default_block = build_compose_default_block(
      preferences.compose_font_size,
      preferences.compose_font_color,
    );
    const footer_html = is_fresh_reply_forward
      ? ""
      : get_aster_footer(t, preferences.show_aster_branding);
    const caret_block =
      default_block ||
      (signature_block || footer_html ? COMPOSE_CARET_BLOCK : "");

    if (is_fresh_reply_forward && edit_draft) {
      content = caret_block + signature_block + edit_draft.message;
    } else {
      const spaced_footer =
        caret_block && !signature_block
          ? footer_html.replace(/^<br><br>/, "<br>")
          : footer_html;

      content = caret_block + signature_block + spaced_footer;
      auto_inserted_bodies_ref.current = [content];
      auto_body_session_ref.current = true;
    }

    const sanitized_result = sanitize_html(
      content,
      get_compose_sanitize_options(),
    );

    const token = inject_token_ref.current;

    void inject_html_with_inline_images(
      sanitized_result.html,
      is_fresh_reply_forward
        ? (edit_draft?.reply_to_id ?? edit_draft?.forward_from_id)
        : undefined,
      () => inject_token_ref.current === token,
      (resolved_html) => {
        if (!message_textarea_ref.current) return;

        message_textarea_ref.current.innerHTML = defer_compose_images(
          contain_draft_quotes(resolved_html, quote_options_ref.current()),
        );
        if (is_plain_text_ref.current) {
          set_message(
            flatten_editor_to_plain_text(message_textarea_ref.current),
          );
        } else {
          set_message(
            read_compose_editor_html(message_textarea_ref.current.innerHTML),
          );
        }
      },
    );
  }, [
    init_trigger,
    badges_loaded,
    badges,
    edit_draft,
    include_badge_signature,
    active_badge,
    preferences.show_aster_branding,
    preferences.signature_mode,
    preferences.compose_font_size,
    preferences.compose_font_color,
    default_signature,
    get_formatted_signature,
    resolve_signature,
    selected_sender,
    t,
  ]);

  useLayoutEffect(() => {
    if (!branding_off) return;
    if (!content_initialized_ref.current) return;
    if (is_plain_text_ref.current) return;
    const editor = message_textarea_ref.current;

    if (!editor || !remove_own_aster_footer(editor)) return;

    set_message(read_compose_editor_html(editor.innerHTML));
  }, [branding_off, message]);

  const last_signature_id_ref = useRef<string | null>(null);

  before_sender_change_ref.current = () => {
    const editor = message_textarea_ref.current;

    if (content_initialized_ref.current || !edit_draft || !editor) return;
    if (
      edit_draft.id === "" &&
      edit_draft.draft_type !== "new" &&
      !edit_draft.is_restored_send
    ) {
      return;
    }

    const previous = signature_for_sender(
      selected_sender,
      resolve_signature,
      default_signature,
    );

    content_initialized_ref.current = true;
    last_signature_id_ref.current =
      find_own_signature(editor)?.getAttribute("data-aster-signature-id") ??
      previous?.id ??
      null;
  };

  useLayoutEffect(() => {
    if (!content_initialized_ref.current) return;
    if (preferences.signature_mode !== "auto") return;
    const editor = message_textarea_ref.current;

    if (!editor) return;

    const target = signature_for_sender(
      selected_sender,
      resolve_signature,
      default_signature,
    );

    if (!target) {
      const had_signature =
        !!selected_sender &&
        (selected_sender.type === "ghost" ||
          last_signature_id_ref.current !== null);
      const stale = had_signature ? find_own_signature(editor) : null;

      if (stale) {
        stale.remove();
        set_message(
          is_plain_text_ref.current
            ? editor_plain_text(editor)
            : read_compose_editor_html(editor.innerHTML),
        );
        last_signature_id_ref.current = null;
      }

      return;
    }
    if (last_signature_id_ref.current === target.id) return;

    const existing = find_own_signature(editor);

    if (!existing && last_signature_id_ref.current !== null) {
      last_signature_id_ref.current = target.id;

      return;
    }
    const raw_html = get_formatted_signature(target);
    const sanitized = sanitize_html(raw_html, get_compose_sanitize_options());
    const wrapper = document.createElement("div");

    wrapper.innerHTML = defer_compose_images(sanitized.html);
    const rich_node = wrapper.firstElementChild;

    if (!rich_node) {
      last_signature_id_ref.current = target.id;

      return;
    }
    const new_node = is_plain_text_ref.current
      ? to_plain_text_signature_node(rich_node)
      : rich_node;

    if (existing) {
      existing.replaceWith(new_node);
    } else {
      insert_signature_node(editor, new_node);
    }
    set_message(
      is_plain_text_ref.current
        ? editor_plain_text(editor)
        : read_compose_editor_html(editor.innerHTML),
    );
    last_signature_id_ref.current = target.id;
  }, [
    selected_sender,
    preferences.signature_mode,
    resolve_signature,
    default_signature,
    get_formatted_signature,
  ]);

  files_drop_ref.current = attachment_hook.handle_files_drop;

  useEffect(() => {
    if (!enable_ctrl_enter_send) return;

    const editor_el = message_textarea_ref.current;

    if (!editor_el) return;

    const handle_keydown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "enter" &&
        !e.shiftKey
      ) {
        e.preventDefault();

        if (scheduled_time) {
          void handle_scheduled_send();

          return;
        }

        void handle_send();
      }
    };

    editor_el.addEventListener("keydown", handle_keydown);

    return () => editor_el.removeEventListener("keydown", handle_keydown);
  }, [
    enable_ctrl_enter_send,
    scheduled_time,
    handle_send,
    handle_scheduled_send,
  ]);

  const restore_key = edit_draft?.restore_key;
  const restore_owner = edit_draft?.restore_owner;
  const close_ref = useRef(on_close);

  close_ref.current = on_close;

  useEffect(() => {
    if (confirm_restored_compose(restore_key, restore_owner)) return;

    if (draft_context_id_ref.current) {
      draft_manager.clear_context(draft_context_id_ref.current);
      draft_context_id_ref.current = null;
    }
    close_ref.current();
  }, [restore_key, restore_owner]);

  useEffect(() => {
    const handle_undo_event = (event: CustomEvent<UndoSendEvent>) => {
      const { id } = event.detail;

      if (id !== send_hook.queued_email_id) return;

      const data = take_pending_send_stash(session_storage_key);

      if (data && restore_undo_in_place) {
        try {
          dispatch_recipients({
            type: "SET",
            field: "to",
            emails: data.to_recipients || [],
          });
          dispatch_recipients({
            type: "SET",
            field: "cc",
            emails: data.cc_recipients || [],
          });
          dispatch_recipients({
            type: "SET",
            field: "bcc",
            emails: data.bcc_recipients || [],
          });
          set_subject(data.subject || "");
          const plain_text = data.is_plain_text
            ? escaped_html_to_plain_text(data.message || "")
            : null;

          if (plain_text !== null) {
            editor_hook.set_plain_text_mode(true);
            if (message_textarea_ref.current) {
              message_textarea_ref.current.innerText = plain_text;
            }
          }
          set_message(plain_text ?? (data.message || ""));
          const options = event.detail.payload ?? data;

          set_expires_at(parse_expiry_date(options.expires_at));
          set_expiry_password(options.expiry_password || null);
          set_scheduled_time(draft_schedule_time(options));
          set_pgp_override(options.draft_options?.force_pgp === true || null);
          carried_fields.restore(options);
          set_visibility({
            cc: (data.cc_recipients || []).length > 0,
            bcc: (data.bcc_recipients || []).length > 0,
          });
        } catch (error) {
          if (import.meta.env.DEV) console.error(error);
          show_toast(t("common.failed_to_restore_draft"), "error");
        }
      }

      send_hook.set_queued_email_id(null);
    };

    window.addEventListener(
      "astermail:undo-send",
      handle_undo_event as EventListener,
    );

    return () => {
      window.removeEventListener(
        "astermail:undo-send",
        handle_undo_event as EventListener,
      );
    };
  }, [
    send_hook.queued_email_id,
    session_storage_key,
    restore_undo_in_place,
    t,
  ]);

  const choose_expires_at = useCallback(
    (value: Date | null) => {
      set_expires_at(value);
      carried_fields.clear_unresolved(EXPIRY_UNUSABLE);
    },
    [carried_fields.clear_unresolved],
  );
  const choose_expiry_password = useCallback(
    (value: string | null) => {
      set_expiry_password(value);
      carried_fields.clear_unresolved(PASSWORD_MISSING);
    },
    [carried_fields.clear_unresolved],
  );

  const handle_show_delete_confirm = useCallback(
    () => set_show_delete_confirm(true),
    [],
  );
  const handle_hide_delete_confirm = useCallback(
    () => set_show_delete_confirm(false),
    [],
  );

  return {
    is_draft_unconfirmed: is_unconfirmed_draft(carried_fields.fields),
    select_typed_sender,
    recipients,
    inputs,
    visibility,
    subject,
    set_subject,
    message,
    attachments: attachment_hook.attachments,
    is_loading_attachments: attachment_hook.is_loading_attachments,
    show_delete_confirm,
    draft_status: draft_hook.draft_status,
    last_saved_time: draft_hook.last_saved_time,
    attachment_error: attachment_hook.attachment_error,
    set_attachment_error: attachment_hook.set_attachment_error,
    is_loading_forward_attachments,
    quote_needs_confirmation,
    confirm_quote,
    lacks_quote,
    add_missing_quote,
    scheduled_time,
    set_scheduled_time,
    is_scheduling,
    contacts,
    recent_recipients: recent_recipients_list,
    sender_options,
    aliases_loading,
    selected_sender,
    set_selected_sender: select_sender,
    preferred_sender_id,
    set_preferred_sender,
    ghost_mode,
    editor: editor_hook.editor,
    active_formats: editor_hook.editor.format_state.active_formats,
    is_mac: editor_hook.editor.is_mac,
    is_plain_text_mode: editor_hook.is_plain_text_mode,
    toggle_plain_text_mode: editor_hook.toggle_plain_text_mode,
    priority,
    set_priority,
    ...public_key_option,
    show_plain_text_confirm: editor_hook.show_plain_text_confirm,
    confirm_plain_text_mode: editor_hook.confirm_plain_text_mode,
    cancel_plain_text_confirm: editor_hook.cancel_plain_text_confirm,
    has_external_recipients,
    has_sendable_recipients,
    expires_at,
    set_expires_at: choose_expires_at,
    expiry_password,
    set_expiry_password: choose_expiry_password,
    reply_from_mismatch,

    attachments_scroll_ref:
      attachment_hook.attachments_scroll_ref as React.RefObject<HTMLDivElement>,
    file_input_ref:
      attachment_hook.file_input_ref as React.RefObject<HTMLInputElement>,
    message_textarea_ref:
      message_textarea_ref as React.RefObject<HTMLDivElement>,
    contain_quoted_content,

    update_input,
    add_recipient,
    remove_recipient,
    remove_last_recipient,
    replace_recipient,
    move_recipient,
    show_cc_field,
    show_bcc_field,
    hide_cc_field,
    hide_bcc_field,
    reset_form,
    clear_all_errors,
    remove_attachment: attachment_hook.remove_attachment,
    handle_file_select: attachment_hook.handle_file_select,
    handle_files_drop: attachment_hook.handle_files_drop,
    trigger_file_select: attachment_hook.trigger_file_select,
    handle_editor_input: editor_hook.handle_editor_input,
    handle_editor_paste: editor_hook.handle_editor_paste,
    handle_template_select: editor_hook.handle_template_select,
    exec_format_command: editor_hook.exec_format_command,
    handle_send,
    is_sending: send_hook.is_sending,
    lane_viewer: send_hook.lane_viewer,
    handle_scheduled_send,
    handle_delete_draft: draft_hook.handle_delete_draft,
    handle_show_delete_confirm,
    pgp_enabled: send_hook.pgp_enabled,
    pgp_override: send_hook.pgp_override,
    toggle_pgp: send_hook.toggle_pgp,
    lock_scope: send_hook.lock_scope,
    handle_hide_delete_confirm,
    handle_close: draft_hook.handle_close,
    show_discard_confirm: draft_hook.show_discard_confirm,
    confirm_discard_close: draft_hook.confirm_discard_close,
    cancel_discard_close: draft_hook.cancel_discard_close,

    schedule_picker_element: null,
    expiration_picker_element: null,
    template_picker_element: null,
  };
}
