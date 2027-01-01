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
import { readable_error } from "@/lib/readable_error";
import { use_display_sender_id } from "@/lib/display_address_preference";
import type { Badge } from "@/services/api/user";

import {
  useState,
  useEffect,
  useCallback,
  useId,
  useRef,
  useReducer,
  useMemo,
} from "react";

import { outgoing_priority, type MailPriority } from "@/services/mail_priority";
import {
  UseForwardModalProps,
  apply_inline_image_substitutions,
  strip_unresolved_cid_images,
  merge_pending_recipients,
  has_invalid_pending_recipient,
  forward_subject_for,
} from "./helpers";

import { prepare_image_attachments } from "@/services/image_size_reduction";
import { use_draggable_modal } from "@/hooks/use_draggable_modal";
import { use_editor } from "@/hooks/use_editor";
import {
  editor_plain_text,
  escape_html as escape_plain_text,
} from "@/hooks/editor_utils";
import { as_quotable_html } from "@/lib/html_text";
import { is_embedded_in_body } from "@/services/forward_attachments";
import {
  store_pending_send_payload,
  undo_send_manager,
} from "@/hooks/use_undo_send";
import { MODAL_SIZES } from "@/constants/modal";
import { send_forward, type OriginalEmail } from "@/services/mail_actions";
import { get_undo_send_delay_ms } from "@/services/send_queue";
import {
  can_acquire_send_lock,
  SEND_LOCK_STALL_MS,
} from "@/components/compose/send_lock";
import { use_preferences } from "@/contexts/preferences_context";
import { auto_save_recipients_to_contacts } from "@/services/contacts_auto_save";
import { should_auto_save_contacts } from "@/services/contacts_auto_save_gate";
import { use_auth } from "@/contexts/auth_context";
import { show_toast } from "@/components/toast/simple_toast";
import {
  discard_failed_send_draft,
  save_failed_send_as_draft,
  type KeptFailedDraft,
} from "@/components/compose/compose_failed_send_draft";
import { draft_manager } from "@/services/crypto/encrypted_drafts";
import { show_email_sent_toast } from "@/components/toast/email_sent_toast";
import { play_iconic_sound } from "@/services/iconic_sounds";
import {
  apply_metadata_strip,
  unique_attachment_name,
} from "@/components/compose/use_compose_attachments";
import { use_attachment_session } from "@/components/compose/use_attachment_session";
import { format_bytes } from "@/lib/utils";
import { safe_sender_name } from "@/lib/sender_trust_store";
import {
  MAX_RECIPIENTS_PER_FIELD,
  MAX_RECIPIENTS_PER_SEND,
  recipient_limit_violation,
} from "@/lib/recipient_limits";
import { use_suggestion_contacts } from "@/hooks/use_suggestion_contacts";
import { check_scheduled_send } from "@/services/scheduled_send_gate";
import { use_recipient_lock_scope } from "@/services/recipient_lock_state";
import {
  create_scheduled_email,
  type ScheduledEmailContent,
} from "@/services/api/scheduled";
import { emit_email_sent, emit_scheduled_changed } from "@/hooks/mail_events";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import {
  get_preferred_sender_id,
  set_preferred_sender_id,
  subscribe_preferred_sender,
} from "@/lib/preferred_sender";
import { use_preferred_sender_ready } from "@/hooks/use_preferred_sender_ready";
import { resolve_from_sender } from "@/components/compose/resolve_from_sender";
import { sender_is_pending } from "@/components/compose/sender_pending";
import { use_send_when_sender_ready } from "@/components/compose/use_send_when_sender_ready";
import {
  type Attachment,
  type DraftStatus,
  type RecipientsState,
  type InputsState,
  type VisibilityState,
  recipients_reducer,
  generate_attachment_id,
  get_aster_footer,
  EVENT_DISPATCH_DELAY_MS,
} from "@/components/compose/compose_shared";
import {
  MAX_ATTACHMENTS_PER_SEND,
  ensure_attachment_limits,
  get_max_attachment_size,
  get_max_total_attachments_size,
} from "@/services/attachment_limits";
import {
  describe_oversized_file,
  describe_too_many_attachments,
  describe_would_exceed_total,
  prompt_attachment_upgrade,
} from "@/services/attachment_rejection";
import {
  use_sender_aliases,
  type SenderOption,
} from "@/hooks/use_sender_aliases";
import { use_sender_signature } from "@/hooks/use_sender_signature";
import { use_ghost_mode } from "@/hooks/use_ghost_mode";
import { use_ghost_sender_binding } from "@/hooks/use_ghost_sender_binding";
import { send_via_external_account } from "@/services/api/external_accounts";
import { external_sent_key } from "@/components/compose/external_sent_message";
import { block_if_sending_limited } from "@/services/sending_state";
import { refuse_send_for_owner } from "@/services/compose_owner";
import { use_send_owner_snapshot } from "@/hooks/use_send_owner_snapshot";
import { list_attachments } from "@/services/api/attachments";
import {
  decrypt_attachment_meta,
  decrypt_attachment_data,
  type AttachmentMeta,
} from "@/services/crypto/attachment_crypto";
import { prepare_external_account_send } from "@/components/compose/external_account_send_content";
import { listed_attachment_rows } from "@/services/crypto/inbound_attachment_keys";
import { is_sent_file_row } from "@/services/crypto/sent_file_rows";
import {
  get_decrypted_mime_attachments,
  mime_attachment_bytes,
} from "@/services/decrypted_mime_attachments";
import {
  is_opened_pgp_wrapper,
  list_forwarded_attachment_names,
} from "@/services/original_attachment_names";
import {
  get_forward_mail_id,
  get_forward_from_candidates,
  clear_forward_mail_id,
} from "@/services/forward_store";
import { fetch_my_badges } from "@/services/api/user";
import { use_my_badge_prefs } from "@/stores/my_badge_prefs_store";
import { build_badge_html } from "@/components/compose/compose_draft_helpers";
import { use_signatures } from "@/contexts/signatures_context";
import { sanitize_html, sanitize_outgoing_html } from "@/lib/html_sanitizer";
import { outgoing_html_to_plain_text } from "@/lib/outgoing_plain_text";
import { get_compose_sanitize_options } from "@/lib/compose_image_sources";
import { defer_compose_images } from "@/lib/compose_deferred_images";
import { read_compose_editor_html } from "@/lib/editable_quoted_html";
import { inline_email_css } from "@/lib/forward_css_inliner";
import { visible_quote_html } from "@/lib/visible_quote";
import { use_quotable_original } from "@/components/modals/hooks/use_quotable_original";
import { use_quote_consent } from "@/components/modals/hooks/use_quote_consent";
import {
  app_hour12,
  app_locale,
  format_datetime_hint,
  get_display_time_zone,
} from "@/utils/date_format";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import { user_facing_error } from "@/utils/user_facing_error";
import { record_review_prompt_action } from "@/lib/review_prompt";
import { ignore_error } from "@/lib/ignore_error";
import {
  append_template_after_typed_text,
  has_typed_content,
  with_caret_block,
} from "@/lib/signature_html";
import { with_compose_default_block } from "@/lib/compose_defaults";
import { read_file_bytes } from "@/lib/read_file_bytes";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import {
  find_locked_expiry_feature,
  prompt_expiry_upgrade,
} from "@/components/compose/expiry_plan_gate";
import {
  draft_public_key_choice,
  has_expiry_passed,
  unresolved_draft_options,
} from "@/services/draft_send_options";
import {
  confirm_missing_draft_options,
  is_same_draft_content,
} from "@/services/draft_options_consent";
import { use_carried_draft_fields } from "@/components/compose/use_carried_draft_fields";
import {
  linked_sender_awaits_settings,
  linked_sender_lacks_protection,
} from "@/components/compose/linked_sender_gate";
import {
  resolve_attach_public_key,
  with_outgoing_public_key,
} from "@/services/public_key_attachment";
import { use_public_key_option } from "@/components/compose/use_public_key_option";
import { is_unconfirmed_draft } from "@/services/draft_origin";

export function use_forward_modal({
  is_open,
  on_close,
  sender_name,
  sender_email,
  email_subject,
  email_body,
  email_timestamp,
  is_external,
  original_mail_id,
  reply_target_id,
  thread_token,
  thread_ghost_email,
}: UseForwardModalProps) {
  const lane_viewer = useId();
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const { user, vault } = use_auth();
  const {
    preferences,
    is_loading: preferences_loading,
    has_loaded_from_server: preferences_from_server,
  } = use_preferences();
  const { limits: plan_limits, is_feature_locked } = use_plan_limits();
  const {
    default_signature,
    get_formatted_signature,
    is_loading: signatures_loading,
  } = use_signatures();
  const [badges, set_badges] = useState<Badge[]>([]);
  const [badges_loaded, set_badges_loaded] = useState(false);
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
        if (r.data) set_badges(r.data);
      })
      .catch((caught) =>
        ignore_error(
          "components/modals/hooks/use_forward_modal/hook:fetch_my_badges",
          caught,
        ),
      )
      .finally(() => set_badges_loaded(true));
  }, []);
  const { sender_options, loading: sender_loading } = use_sender_aliases();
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
  const display_sender_id = use_display_sender_id();
  const [preferred_sender_id, set_preferred_sender_state] = useState<
    string | null
  >(() => get_preferred_sender_id());
  const ghost_mode = use_ghost_mode(thread_token, thread_ghost_email);
  const [recipients, dispatch_recipients] = useReducer(recipients_reducer, {
    to: [],
    cc: [],
    bcc: [],
  } as RecipientsState);
  const [inputs, set_inputs] = useState<InputsState>({
    to: "",
    cc: "",
    bcc: "",
  });
  const [visibility, set_visibility] = useState<VisibilityState>({
    cc: false,
    bcc: false,
  });
  const [forward_message, set_forward_message] = useState("");
  const [is_forward_visible, set_is_forward_visible] = useState(false);
  const [is_sending, set_is_sending] = useState(false);
  const [error_message, set_error_message] = useState<string | null>(null);
  const [is_minimized, set_is_minimized] = useState(false);
  const [is_expanded, set_is_expanded] = useState(false);
  const [expires_at, set_expires_at] = useState<Date | null>(null);
  const [expiry_password, set_expiry_password] = useState<string | null>(null);
  const [scheduled_time, set_scheduled_time] = useState<Date | null>(null);
  const [is_scheduling, set_is_scheduling] = useState(false);
  const [attachments, set_attachments] = useState<Attachment[]>([]);
  const [is_loading_attachments, set_is_loading_attachments] = useState(false);
  const [attachment_error, set_attachment_error] = useState<string | null>(
    null,
  );
  const [is_plain_text_mode, set_is_plain_text_mode] = useState(
    preferences.compose_mode === "plain_text",
  );
  const [priority, set_priority] = useState<MailPriority>("normal");
  const is_plain_text_ref = useRef(is_plain_text_mode);
  const default_plain_text_ref = useRef(false);

  is_plain_text_ref.current = is_plain_text_mode;
  default_plain_text_ref.current = preferences.compose_mode === "plain_text";
  const contacts = use_suggestion_contacts(is_open);
  const [draft_status] = useState<DraftStatus>("idle");
  const [last_saved_time] = useState<Date | null>(null);

  const message_editor_ref = useRef<HTMLDivElement>(null);
  const file_input_ref = useRef<HTMLInputElement>(null);
  const attachments_scroll_ref = useRef<HTMLDivElement>(null);
  const is_sending_ref = useRef(false);
  const attachment_session = use_attachment_session();
  const send_lock_started_at_ref = useRef(0);
  const forward_content_ref = useRef("");
  const edited_forward_content_ref = useRef<string | null>(null);
  const initial_message_ref = useRef("");
  const content_initialized_ref = useRef(false);
  const body_edited_ref = useRef(false);
  const attachments_touched_ref = useRef(false);
  const open_token_ref = useRef(0);
  const missing_files_pending_ref = useRef(false);
  const {
    fields: carried_fields,
    current: current_draft_fields,
    restore: restore_draft_fields,
    choose_public_key,
    add_missing_files,
    missing_files,
  } = use_carried_draft_fields();
  const public_key_option = use_public_key_option({
    sender_email: selected_sender?.email || user?.email,
    fields: carried_fields,
    preference: preferences.attach_public_key,
    choose: choose_public_key,
  });

  useEffect(() => {
    if (!is_sending) return;

    const timer = window.setTimeout(() => {
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
      set_is_sending(false);
    }, SEND_LOCK_STALL_MS);

    return () => window.clearTimeout(timer);
  }, [is_sending]);

  const effective_mail_id = original_mail_id || get_forward_mail_id();
  const original_mail_id_ref = useRef(effective_mail_id);

  original_mail_id_ref.current = effective_mail_id;
  const attachments_ref = useRef<Attachment[]>([]);

  attachments_ref.current = attachments;

  const original_has_attachments_ref = useRef(false);
  const failed_draft_ref = useRef<{ draft: KeptFailedDraft | null }>({
    draft: null,
  });
  const files_drop_ref = useRef<((files: File[]) => void) | null>(null);
  const original_attachment_ids_ref = useRef<Set<string>>(new Set());

  const editor = use_editor({
    editor_ref: message_editor_ref as React.RefObject<HTMLDivElement | null>,
    on_change: (html: string) => {
      body_edited_ref.current = true;
      set_forward_message(html);
    },
    enable_rich_paste: !is_plain_text_mode,
    enable_keyboard_shortcuts: true,
    is_plain_text_mode,
    on_files_drop: (files: File[]) => files_drop_ref.current?.(files),
    strip_exif_on_compose: preferences.strip_exif_on_compose,
    get_inline_image_budget: () =>
      get_max_total_attachments_size() -
      attachments_ref.current.reduce(
        (total, file) => total + file.size_bytes,
        0,
      ),
  });

  const active_formats = editor.format_state.active_formats;

  const { handle_drag_start, get_position_style } = use_draggable_modal(
    is_open,
    MODAL_SIZES.large,
  );

  const is_mobile = useMemo(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 640;
    }

    return false;
  }, []);

  const format_date = useCallback((timestamp: string): string => {
    const date = new Date(timestamp);

    return date.toLocaleDateString(app_locale(), {
      timeZone: get_display_time_zone(),
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      hour12: app_hour12(),
      minute: "2-digit",
    });
  }, []);

  const own_addresses = useMemo(
    () =>
      [user?.email, ...sender_options.map((option) => option.email)].filter(
        (value): value is string => !!value,
      ),
    [user?.email, sender_options],
  );
  const {
    is_restricted: is_quote_restricted,
    may_send: quote_may_send,
    confirm_for: confirm_quote_for,
  } = use_quote_consent({
    is_open,
    source_id: effective_mail_id ?? undefined,
    own_addresses,
  });
  const all_recipients = useMemo(
    () => [...recipients.to, ...recipients.cc, ...recipients.bcc],
    [recipients],
  );
  const [is_quote_requested, set_is_quote_requested] = useState(false);
  const quote_withheld = is_quote_restricted && !is_quote_requested;
  const [withheld_attachment_names, set_withheld_attachment_names] = useState<
    string[]
  >([]);
  const quote_needs_confirmation =
    is_quote_restricted &&
    is_quote_requested &&
    !quote_may_send(all_recipients);

  const { body: original_body, is_unavailable: is_original_unavailable } =
    use_quotable_original(email_body, effective_mail_id ?? undefined, is_open);
  const quote_unavailable = is_original_unavailable && !quote_withheld;

  const forwarded_body = useMemo(() => {
    if (!is_open || quote_withheld) return "";

    const quotable = as_quotable_html(original_body);

    return is_quote_restricted
      ? visible_quote_html(quotable)
      : inline_email_css(quotable);
  }, [is_open, original_body, is_quote_restricted, quote_withheld]);

  const confirm_quote = useCallback(
    () => confirm_quote_for(all_recipients),
    [confirm_quote_for, all_recipients],
  );

  const include_quote = useCallback(() => {
    confirm_quote_for(all_recipients);
    set_is_quote_requested(true);
    set_is_forward_visible(true);
  }, [confirm_quote_for, all_recipients]);

  const is_quote_send_blocked = useCallback(
    (to_check: RecipientsState) =>
      is_quote_restricted &&
      is_quote_requested &&
      !quote_may_send([...to_check.to, ...to_check.cc, ...to_check.bcc]),
    [is_quote_restricted, is_quote_requested, quote_may_send],
  );

  const build_forward_content = useCallback((): string => {
    const formatted_date = format_date(email_timestamp);
    const safe_name = safe_sender_name(sender_name, sender_email)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const safe_email = sender_email
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    const header = `---------- ${t("common.forwarded_message")} ---------<br>${t("common.from_label")} ${safe_name ? `${safe_name} &lt;${safe_email}&gt;` : safe_email}<br>${t("common.date_label")} ${formatted_date}<br>${t("common.subject_label")} ${email_subject.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}<br><br>`;

    return header + forwarded_body;
  }, [
    t,
    forwarded_body,
    email_subject,
    email_timestamp,
    sender_email,
    sender_name,
    format_date,
  ]);
  const build_forward_content_ref = useRef(build_forward_content);

  build_forward_content_ref.current = build_forward_content;

  const forwarded_body_ref = useRef(forwarded_body);

  forwarded_body_ref.current = forwarded_body;

  const quote_state = quote_withheld
    ? "withheld"
    : forwarded_body
      ? "shown"
      : "empty";
  const built_quote_state_ref = useRef(quote_state);
  const [, set_rebuild_count] = useState(0);

  useEffect(() => {
    if (built_quote_state_ref.current === quote_state) return;
    built_quote_state_ref.current = quote_state;
    if (!is_open || !forward_content_ref.current) return;

    forward_content_ref.current = build_forward_content_ref.current();
    edited_forward_content_ref.current =
      quote_state !== "withheld" && edited_forward_content_ref.current !== null
        ? edited_forward_content_ref.current + forwarded_body_ref.current
        : null;
    set_rebuild_count((count) => count + 1);
  }, [is_open, quote_state]);

  const [is_discard_open, set_is_discard_open] = useState(false);

  const update_forward_content = useCallback((html: string) => {
    edited_forward_content_ref.current = html;
  }, []);

  const get_forward_content = useCallback(
    (): string =>
      edited_forward_content_ref.current ??
      (forward_content_ref.current || build_forward_content()),
    [build_forward_content],
  );

  const has_unsaved_content = useCallback(() => {
    if (
      forward_message.trim() &&
      forward_message !== initial_message_ref.current
    ) {
      return true;
    }
    if (edited_forward_content_ref.current !== null) return true;
    if (attachments_touched_ref.current) return true;

    const fields = ["to", "cc", "bcc"] as const;

    return fields.some(
      (field) => recipients[field].length > 0 || inputs[field].trim() !== "",
    );
  }, [forward_message, inputs, recipients]);

  const commit_pending_recipient_inputs = useCallback(() => {
    const pending: Record<"to" | "cc" | "bcc", string> = {
      to: inputs.to.trim(),
      cc: inputs.cc.trim(),
      bcc: inputs.bcc.trim(),
    };

    (["to", "cc", "bcc"] as const).forEach((field) => {
      if (pending[field]) {
        dispatch_recipients({ type: "ADD", field, email: pending[field] });
      }
    });

    if (pending.to || pending.cc || pending.bcc) {
      set_inputs((prev) => ({
        to: pending.to ? "" : prev.to,
        cc: pending.cc ? "" : prev.cc,
        bcc: pending.bcc ? "" : prev.bcc,
      }));
    }

    return merge_pending_recipients(recipients, pending);
  }, [inputs.to, inputs.cc, inputs.bcc, recipients]);

  const handle_close = useCallback(() => {
    if (has_unsaved_content()) {
      set_is_discard_open(true);

      return;
    }

    on_close();
  }, [has_unsaved_content, on_close]);

  const confirm_discard = useCallback(() => {
    set_is_discard_open(false);
    on_close();
  }, [on_close]);

  const cancel_discard = useCallback(() => {
    set_is_discard_open(false);
  }, []);

  const request_discard = useCallback(() => {
    set_is_discard_open(true);
  }, []);

  use_escape_layer(is_open, handle_close, "forward_modal");

  const {
    signature_ref,
    mark_signature_applied,
    reset_signature,
    adopt_existing_signature,
  } = use_sender_signature({
    editor_ref: message_editor_ref,
    selected_sender,
    enabled:
      is_open && preferences.signature_mode === "auto" && !is_plain_text_mode,
    on_swapped: (editor) =>
      set_forward_message(read_compose_editor_html(editor.innerHTML)),
  });

  before_sender_change_ref.current = () => {
    if (content_initialized_ref.current) adopt_existing_signature();
  };

  useEffect(() => {
    attachment_session.reset();
    open_token_ref.current += 1;
    restore_draft_fields(null);
    if (is_open) {
      dispatch_recipients({ type: "RESET" });
      set_inputs({ to: "", cc: "", bcc: "" });
      set_visibility({ cc: false, bcc: false });
      set_is_sending(false);
      set_is_discard_open(false);
      set_error_message(null);
      set_attachments([]);
      original_has_attachments_ref.current = false;
      original_attachment_ids_ref.current = new Set();
      failed_draft_ref.current = { draft: null };
      attachments_touched_ref.current = false;
      set_is_loading_attachments(false);
      set_attachment_error(null);
      set_scheduled_time(null);
      set_is_scheduling(false);
      set_expires_at(null);
      set_expiry_password(null);
      sender_manually_selected_ref.current = false;
      set_selected_sender_state(null);
      set_is_forward_visible(false);
      set_is_quote_requested(false);
      set_withheld_attachment_names([]);
      is_plain_text_ref.current = default_plain_text_ref.current;
      set_is_plain_text_mode(default_plain_text_ref.current);
      set_priority("normal");
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
      content_initialized_ref.current = false;
      body_edited_ref.current = false;
      forward_content_ref.current = "";
      edited_forward_content_ref.current = null;
      initial_message_ref.current = "";
      reset_signature();
    } else {
      clear_forward_mail_id();
    }
  }, [is_open, reset_signature, attachment_session, restore_draft_fields]);

  useEffect(() => {
    if (!is_open || content_initialized_ref.current) return;
    if (preferences_loading) return;
    if (preferences.signature_mode === "auto" && signatures_loading) return;
    if (include_badge_signature && !badges_loaded) return;

    content_initialized_ref.current = true;

    setTimeout(() => {
      forward_content_ref.current = build_forward_content_ref.current();
      if (!message_editor_ref.current) return;

      const badge_html = active_badge ? build_badge_html([active_badge]) : "";
      let content = "";
      const signature =
        preferences.signature_mode === "auto" ? signature_ref.current : null;

      if (signature) {
        content = get_formatted_signature(signature) + badge_html;
      } else if (badge_html) {
        content = badge_html;
      }

      content = is_plain_text_ref.current
        ? with_caret_block(content)
        : with_compose_default_block(
            content,
            preferences.compose_font_size,
            preferences.compose_font_color,
          );

      const sanitized = sanitize_html(content, get_compose_sanitize_options());

      const has_typed_text =
        body_edited_ref.current &&
        has_typed_content(message_editor_ref.current);

      if (has_typed_text) {
        append_template_after_typed_text(
          message_editor_ref.current,
          defer_compose_images(sanitized.html),
        );
      } else {
        message_editor_ref.current.innerHTML = defer_compose_images(
          sanitized.html,
        );
      }
      mark_signature_applied(signature);

      let seeded_message: string;

      if (is_plain_text_ref.current) {
        seeded_message = editor_plain_text(message_editor_ref.current);
        message_editor_ref.current.innerText = seeded_message;
      } else {
        seeded_message = read_compose_editor_html(
          message_editor_ref.current.innerHTML,
        );
      }
      if (!has_typed_text) initial_message_ref.current = seeded_message;
      set_forward_message(seeded_message);
    }, 0);
  }, [
    is_open,
    build_forward_content,
    signatures_loading,
    badges_loaded,
    include_badge_signature,
    active_badge,
    default_signature,
    signature_ref,
    mark_signature_applied,
    get_formatted_signature,
    preferences_loading,
    preferences.signature_mode,
    preferences.compose_font_size,
    preferences.compose_font_color,
  ]);

  useEffect(() => {
    const mail_id = original_mail_id || get_forward_mail_id();

    if (!is_open || !mail_id) return;

    let cancelled = false;

    set_withheld_attachment_names([]);
    restore_draft_fields(null);

    if (quote_withheld) {
      const original_ids = original_attachment_ids_ref.current;

      original_attachment_ids_ref.current = new Set();
      original_has_attachments_ref.current = false;
      set_is_loading_attachments(false);
      set_attachments((prev) =>
        prev.filter((attachment) => !original_ids.has(attachment.id)),
      );
      list_forwarded_attachment_names(mail_id).then((names) => {
        if (!cancelled) set_withheld_attachment_names(names);
      });

      return () => {
        cancelled = true;
      };
    }

    set_is_loading_attachments(true);

    const report_unknown_files = () => {
      add_missing_files();
      set_attachment_error(t("common.forward_attachments_unavailable"));
    };

    const load_original_attachments = async () => {
      try {
        const decrypted_parts = get_decrypted_mime_attachments(mail_id);
        const response =
          decrypted_parts.length > 0 ? null : await list_attachments(mail_id);
        const original_attachments = response
          ? listed_attachment_rows(response.data?.attachments ?? [], mail_id)
          : decrypted_parts;

        if (cancelled || original_attachments.length === 0) {
          if (!cancelled) {
            if (response?.error) report_unknown_files();
            set_is_loading_attachments(false);
          }

          return;
        }

        let loaded: Attachment[] = [];
        const missing_names: string[] = [];
        let total_size = 0;
        let dropped = 0;
        let locked = 0;
        let left_out = 0;
        let changed = 0;
        const added_files = () =>
          attachments_ref.current.filter(
            (attachment) =>
              !original_attachment_ids_ref.current.has(attachment.id),
          );

        for (let index = 0; index < original_attachments.length; index++) {
          const att = original_attachments[index];

          if (cancelled) return;

          let filename = "";

          try {
            let meta: Pick<
              AttachmentMeta,
              "filename" | "content_type" | "content_id"
            >;
            let decrypted_data: ArrayBuffer;

            if ("filename" in att) {
              meta = att;
              filename = att.filename;
              decrypted_data = mime_attachment_bytes(att);
            } else {
              const row_meta = await decrypt_attachment_meta(
                att.encrypted_meta,
                att.meta_nonce,
                att.mail_item_id,
                att.seq_num,
              );

              meta = row_meta;
              filename = row_meta.filename;

              if (!(await is_sent_file_row(mail_id, att, row_meta))) {
                dropped += 1;
                changed += 1;
                if (filename) missing_names.push(filename);
                continue;
              }

              decrypted_data = await decrypt_attachment_data(
                att.encrypted_data,
                att.data_nonce,
                row_meta.session_key,
                att.mail_item_id,
                att.seq_num,
                row_meta.data_version,
              );
            }

            const quoted_html = is_plain_text_ref.current
              ? ""
              : build_forward_content_ref.current();

            if (
              (!("filename" in att) &&
                is_opened_pgp_wrapper(mail_id, meta, decrypted_data)) ||
              is_embedded_in_body(meta, decrypted_data, quoted_html)
            ) {
              left_out += 1;
              continue;
            }

            const original: Attachment = {
              id: generate_attachment_id(),
              name: meta.filename,
              size: format_bytes(decrypted_data.byteLength),
              size_bytes: decrypted_data.byteLength,
              mime_type: meta.content_type,
              data: decrypted_data,
              content_id: meta.content_id,
            };

            if (
              "filename" in att &&
              original.size_bytes > get_max_attachment_size()
            ) {
              dropped += 1;
              if (filename) missing_names.push(filename);
              continue;
            }

            if (
              added_files().reduce(
                (total, file) => total + file.size_bytes,
                0,
              ) +
                total_size +
                original.size_bytes >
              get_max_total_attachments_size()
            ) {
              dropped += original_attachments.length - index;
              if (filename) missing_names.push(filename);

              break;
            }

            total_size += original.size_bytes;
            loaded.push(original);
          } catch {
            dropped += 1;
            locked += 1;
            if (filename) missing_names.push(filename);
          }
        }

        if (!cancelled) {
          const added_count = added_files().length;

          if (loaded.length + added_count > MAX_ATTACHMENTS_PER_SEND) {
            const { embedded_attachment_ids } =
              apply_inline_image_substitutions(
                build_forward_content_ref.current(),
                loaded,
              );
            const overflow = loaded
              .filter((file) => !embedded_attachment_ids.has(file.id))
              .slice(Math.max(0, MAX_ATTACHMENTS_PER_SEND - added_count));

            loaded = loaded.filter((file) => !overflow.includes(file));
            dropped += overflow.length;
            missing_names.push(...overflow.map((file) => file.name));
          }

          if (loaded.length > 0 || left_out > 0) {
            original_has_attachments_ref.current = true;
          }

          if (loaded.length > 0) {
            const previous_original_ids = original_attachment_ids_ref.current;

            original_attachment_ids_ref.current = new Set(
              loaded.map((attachment) => attachment.id),
            );
            set_attachments((prev) => {
              const added = prev.filter(
                (attachment) => !previous_original_ids.has(attachment.id),
              );
              const taken_names = new Set(loaded.map((a) => a.name));
              const renamed = added.map((attachment) => {
                const name = unique_attachment_name(
                  attachment.name,
                  taken_names,
                );

                taken_names.add(name);

                return name === attachment.name
                  ? attachment
                  : { ...attachment, name };
              });

              return [...loaded, ...renamed];
            });
          }

          if (dropped > 0) {
            add_missing_files({ names: missing_names, count: dropped });
            set_attachment_error(
              changed > 0
                ? t("common.forward_attachments_changed")
                : locked > 0
                  ? t("common.forward_attachments_locked")
                  : t("common.forward_attachments_unavailable"),
            );
          }

          set_is_loading_attachments(false);
        }
      } catch {
        if (!cancelled) {
          report_unknown_files();
          set_is_loading_attachments(false);
        }
      }
    };

    load_original_attachments();

    return () => {
      cancelled = true;
    };
  }, [is_open, original_mail_id, effective_mail_id, quote_withheld]);

  const sender_resolution_ready =
    !sender_loading && (preferred_sender_ready || !!preferred_sender_id);

  const resolved_sender = resolve_from_sender({
    options: sender_options,
    thread_addresses: get_forward_from_candidates(effective_mail_id),
    prefer_external: is_external,
    preferred_sender_id,
    display_sender_id,
  });
  const resolved_sender_option = resolved_sender?.option ?? null;

  const expected_sender_email = sender_resolution_ready
    ? (resolved_sender_option?.email ?? null)
    : null;

  useEffect(() => {
    if (!sender_resolution_ready) return;
    if (sender_manually_selected_ref.current) return;
    if (ghost_mode.is_ghost_enabled) return;
    if (!resolved_sender_option) return;
    if (resolved_sender_option.id === selected_sender?.id) return;

    set_selected_sender_state(resolved_sender_option);
  }, [
    sender_resolution_ready,
    resolved_sender_option,
    selected_sender,
    ghost_mode.is_ghost_enabled,
  ]);

  useEffect(() => {
    return subscribe_preferred_sender((id) => set_preferred_sender_state(id));
  }, []);

  const handle_set_preferred = useCallback((id: string | null) => {
    set_preferred_sender_id(id);
    set_preferred_sender_state(id);
  }, []);

  const select_sender = use_ghost_sender_binding(
    ghost_mode,
    selected_sender,
    set_selected_sender,
  );

  const exec_format_command = useCallback(
    (command: string) => {
      editor.exec_format(command);
    },
    [editor],
  );

  const handle_template_select = useCallback(
    (content: string) => {
      editor.insert_text(content);
    },
    [editor],
  );

  const toggle_plain_text_mode = useCallback(() => {
    const element = message_editor_ref.current;

    if (element) {
      const text = editor_plain_text(element);

      if (is_plain_text_mode) {
        const html = escape_plain_text(text).replace(/\n/g, "<br>");

        element.innerHTML = html;
        set_forward_message(html);
      } else {
        element.innerText = text;
        set_forward_message(text);
      }
    }

    set_is_plain_text_mode(!is_plain_text_mode);
  }, [
    is_plain_text_mode,
    message_editor_ref,
    set_is_plain_text_mode,
    set_forward_message,
  ]);

  const outgoing_forward_message = is_plain_text_mode
    ? escape_plain_text(forward_message).replace(/\n/g, "<br>")
    : forward_message;

  const lock_scope = use_recipient_lock_scope();

  const is_sender_pending = useCallback(
    () =>
      sender_is_pending({
        loading: sender_loading,
        chosen_by_user:
          sender_manually_selected_ref.current || ghost_mode.is_ghost_enabled,
        selected_email: selected_sender?.email,
        thread_bound: true,
        resolution_ready: sender_resolution_ready,
        expected_email: expected_sender_email,
      }),
    [
      sender_loading,
      ghost_mode.is_ghost_enabled,
      selected_sender?.email,
      sender_resolution_ready,
      expected_sender_email,
    ],
  );

  const forward_send_ref = useRef<() => void>(() => {});
  const forward_scheduled_ref = useRef<() => void>(() => {});
  const { wait_for_sender } = use_send_when_sender_ready(
    is_sender_pending,
    is_open,
  );
  const send_owner = use_send_owner_snapshot(user?.id, is_open);

  useEffect(
    () => () => {
      open_token_ref.current += 1;
    },
    [],
  );

  const send_content_ref = useRef<readonly unknown[]>([]);

  send_content_ref.current = [
    forward_message,
    attachments,
    selected_sender?.id,
    expires_at?.getTime(),
    expiry_password,
    scheduled_time?.getTime(),
    is_plain_text_mode,
    priority,
  ];

  const confirm_missing_files = useCallback(
    async (to_send: {
      to: string[];
      cc: string[];
      bcc: string[];
    }): Promise<boolean> => {
      const fields = current_draft_fields();
      const unresolved = unresolved_draft_options(fields);
      const is_unconfirmed = is_unconfirmed_draft(fields);

      if (unresolved.length === 0 && !is_unconfirmed) return true;

      const open_token = open_token_ref.current;
      const content_now = () => [
        ...send_content_ref.current,
        edited_forward_content_ref.current,
      ];
      const content = content_now();
      const owner = send_owner();

      missing_files_pending_ref.current = true;

      try {
        const is_confirmed = await confirm_missing_draft_options({
          draft_id: "",
          expires_at: undefined,
          expiry_password: undefined,
          unresolved,
          missing_files: missing_files(),
          owner,
          ...(is_unconfirmed
            ? {
                unconfirmed_origin: {
                  from: selected_sender?.email ?? user?.email,
                  ...to_send,
                  files: attachments_ref.current.map(
                    (attachment) => attachment.name,
                  ),
                },
              }
            : {}),
        });

        if (!is_confirmed || open_token_ref.current !== open_token)
          return false;
      } finally {
        missing_files_pending_ref.current = false;
      }

      const late_owner_refusal = refuse_send_for_owner(owner);

      if (late_owner_refusal) {
        show_toast(late_owner_refusal, "info");

        return false;
      }

      if (!is_same_draft_content(content, content_now())) {
        show_toast(t("common.message_changed_before_send"), "info");

        return false;
      }

      return true;
    },
    [current_draft_fields, missing_files, send_owner, selected_sender, user, t],
  );

  const handle_forward = useCallback(async () => {
    if (missing_files_pending_ref.current) return;
    if (
      !can_acquire_send_lock(
        {
          held: is_sending_ref.current,
          started_at: send_lock_started_at_ref.current,
        },
        Date.now(),
      )
    )
      return;

    if (block_if_sending_limited()) return;

    const owner_refusal = refuse_send_for_owner(send_owner());

    if (owner_refusal) {
      show_toast(owner_refusal, "info");

      return;
    }

    if (has_invalid_pending_recipient(inputs)) {
      set_error_message(t("common.please_enter_valid_email"));

      return;
    }

    const send_recipients = commit_pending_recipient_inputs();

    if (send_recipients.to.length === 0) {
      set_error_message(t("errors.no_recipients"));

      return;
    }

    const recipient_violation = recipient_limit_violation(
      send_recipients.to,
      send_recipients.cc,
      send_recipients.bcc,
    );

    if (recipient_violation) {
      set_error_message(
        recipient_violation === "field"
          ? t("common.too_many_recipients_in_field", {
              max: MAX_RECIPIENTS_PER_FIELD,
            })
          : t("common.too_many_recipients_in_message", {
              max: MAX_RECIPIENTS_PER_SEND,
            }),
      );

      return;
    }

    if (is_loading_attachments) {
      set_error_message(t("mail.attaching_original_files"));

      return;
    }

    if (is_sender_pending()) {
      wait_for_sender(() => forward_send_ref.current());
      show_toast(t("common.loading"), "info");

      return;
    }

    if (selected_sender?.sending_disabled) {
      show_toast(t("errors.alias_sending_disabled"), "error");

      return;
    }

    if (
      linked_sender_lacks_protection({
        sender: selected_sender,
        require_encryption: preferences.require_encryption,
        expires_at,
        expiry_password,
      })
    ) {
      show_toast(t("common.connected_account_no_protection"), "error");

      return;
    }

    if (
      linked_sender_awaits_settings(
        selected_sender,
        preferences.require_encryption,
      )
    ) {
      show_toast(t("common.offline_settings_unavailable"), "error");

      return;
    }

    if (attachment_session.has_pending_reads()) {
      show_toast(t("common.loading"), "info");

      return;
    }

    const locked_expiry_feature = find_locked_expiry_feature({
      expires_at,
      limits_loaded: plan_limits !== null,
      is_feature_locked,
    });

    if (locked_expiry_feature) {
      prompt_expiry_upgrade(
        locked_expiry_feature,
        t("settings.feature_requires_upgrade"),
      );

      return;
    }

    if (is_quote_send_blocked(send_recipients)) {
      set_error_message(t("mail.quote_check_recipients"));

      return;
    }

    if (!(await confirm_missing_files(send_recipients))) return;

    const kept_fields = current_draft_fields();

    if (has_expiry_passed(expires_at)) {
      show_toast(t("common.message_expiry_passed"), "error");

      return;
    }

    const { content: send_content, embedded_attachment_ids } =
      apply_inline_image_substitutions(
        get_forward_content(),
        attachments_ref.current,
      );

    if (
      attachments_ref.current.length - embedded_attachment_ids.size >
      MAX_ATTACHMENTS_PER_SEND
    ) {
      set_error_message(describe_too_many_attachments(t));

      return;
    }

    is_sending_ref.current = true;
    send_lock_started_at_ref.current = Date.now();
    set_error_message(null);
    set_is_sending(true);

    const auto_save_contacts = should_auto_save_contacts({
      preferences,
      has_loaded_from_server: preferences_from_server,
    });

    if (auto_save_contacts) {
      void auto_save_recipients_to_contacts(
        [...send_recipients.to, ...send_recipients.cc, ...send_recipients.bcc],
        {
          enabled: auto_save_contacts,
          own_addresses: user?.email ? [user.email] : [],
        },
      );
    }

    const attach_public_key = await resolve_attach_public_key(
      draft_public_key_choice(kept_fields),
      preferences.attach_public_key,
      selected_sender?.email || user?.email,
    );

    if (selected_sender?.type === "external" && selected_sender.address_hash) {
      const outgoing = await with_outgoing_public_key({
        attach_public_key,
        attachments: attachments_ref.current.filter(
          (att) => !embedded_attachment_ids.has(att.id),
        ),
        sender_email: selected_sender.email,
      });
      const subject = forward_subject_for(
        email_subject,
        t("mail.forward_subject_prefix"),
      );
      const ext_body =
        (outgoing_forward_message
          ? outgoing_forward_message + "<br><br>"
          : "") +
        sanitize_outgoing_html(send_content) +
        get_aster_footer(t, preferences.show_aster_branding);
      const { body: external_body, attachments: external_attachments } =
        prepare_external_account_send(
          ext_body,
          outgoing.attachments ?? [],
          is_plain_text_ref.current,
        );
      const ext_result = await send_via_external_account(
        selected_sender.address_hash,
        send_recipients.to,
        send_recipients.cc,
        send_recipients.bcc,
        subject,
        external_body,
        external_attachments,
        undefined,
        is_plain_text_ref.current,
        selected_sender.display_name,
      ).catch((error: unknown) => ({
        error: readable_error(error, t("common.failed_to_send_email")),
      }));

      if (ext_result.error) {
        is_sending_ref.current = false;
        send_lock_started_at_ref.current = 0;
        set_error_message(ext_result.error);
        set_is_sending(false);

        return;
      }

      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
      show_toast(
        t(
          external_sent_key(
            "data" in ext_result ? ext_result.data : undefined,
            "common.email_sent",
          ),
        ),
        "success",
      );
      record_review_prompt_action();
      on_close();

      return;
    }

    const original: OriginalEmail = {
      sender_email,
      sender_name,
      subject: email_subject,
      body: forwarded_body,
      timestamp: email_timestamp,
    };

    const delay_ms = get_undo_send_delay_ms(
      preferences.undo_send_enabled,
      preferences.undo_send_seconds,
      preferences.undo_send_period,
    );
    const delay_seconds = delay_ms / 1000;

    const fwd_sender_email =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender.email
        : undefined;
    const fwd_sender_alias_hash =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender.address_hash
        : undefined;
    const fwd_sender_display_name =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender.display_name
        : undefined;

    const store_mail_id = get_forward_mail_id();
    const fwd_mail_id =
      reply_target_id ||
      original_mail_id_ref.current ||
      original_mail_id ||
      store_mail_id;
    const loaded_attachments =
      attachments_ref.current.length > 0
        ? attachments_ref.current
        : attachments;
    const remaining_attachments = loaded_attachments.filter(
      (att) => !embedded_attachment_ids.has(att.id),
    );
    const fwd_attachments =
      remaining_attachments.length > 0 ? remaining_attachments : undefined;
    const fwd_server_source_id =
      original_has_attachments_ref.current ||
      quote_withheld ||
      unresolved_draft_options(kept_fields).length > 0
        ? undefined
        : fwd_mail_id;

    const forward_subject = forward_subject_for(
      email_subject,
      t("mail.forward_subject_prefix"),
    );
    let handed_off = false;
    const failed_draft = failed_draft_ref.current;
    const failed_forward_owner = send_owner();
    const keep_failed_forward = async (): Promise<boolean> => {
      if (!vault) return false;

      const kept = await save_failed_send_as_draft(
        draft_manager,
        vault,
        {
          to: send_recipients.to,
          cc: send_recipients.cc,
          bcc: send_recipients.bcc,
          subject: forward_subject,
          body:
            (outgoing_forward_message
              ? outgoing_forward_message + "<br><br>"
              : "") + sanitize_outgoing_html(send_content),
          sender_email: selected_sender?.email,
          attachments: fwd_attachments,
          expires_at: expires_at?.toISOString(),
          expiry_password: expiry_password || undefined,
          ...kept_fields,
        },
        failed_draft.draft,
        { draft_type: "forward", forward_from_id: fwd_mail_id || undefined },
        false,
        failed_forward_owner,
      ).catch(() => ({ saved: false, draft: null }));

      if (kept.draft) failed_draft.draft = kept.draft;

      return kept.saved || ("held" in kept && kept.held === true);
    };

    const result = await send_forward(
      {
        original,
        recipients: send_recipients.to,
        cc_recipients: send_recipients.cc,
        bcc_recipients: send_recipients.bcc,
        message: outgoing_forward_message,
        prebuilt_content: send_content,
        expires_at: expires_at?.toISOString(),
        sender_email: fwd_sender_email,
        sender_alias_hash: fwd_sender_alias_hash,
        sender_display_name: fwd_sender_display_name,
        attachments: fwd_attachments,
        forward_original_mail_id: fwd_server_source_id,
        require_encryption: preferences.require_encryption === true,
        is_plain_text: is_plain_text_mode,
        priority: outgoing_priority(priority),
        ...(attach_public_key ? { attach_public_key: true } : {}),
        lock_scope,
        owner_account_id: send_owner(),
      },
      {
        lane_viewer,
        on_complete: (sent_id?: string) => {
          is_sending_ref.current = false;
          send_lock_started_at_ref.current = 0;
          set_is_sending(false);
          if (failed_draft.draft) {
            void discard_failed_send_draft(draft_manager, failed_draft.draft);
            failed_draft.draft = null;
          }
          setTimeout(() => {
            emit_email_sent();
          }, 100);
          record_review_prompt_action();
          show_email_sent_toast(
            t("common.email_sent"),
            delay_seconds > 0,
            sent_id,
          );
        },
        on_cancel: () => {
          is_sending_ref.current = false;
          send_lock_started_at_ref.current = 0;
          set_is_sending(false);
        },
        on_error: (error) => {
          is_sending_ref.current = false;
          send_lock_started_at_ref.current = 0;
          set_error_message(error);
          set_is_sending(false);
          if (handed_off) {
            void keep_failed_forward().then((kept) => {
              show_toast(
                error || t("common.failed_to_forward"),
                "error",
                10000,
              );
              if (!kept) show_toast(t("common.failed_to_save"), "error");
            });
          }
        },
      },
      delay_ms,
      preferences.show_aster_branding,
    ).catch((error: unknown) => ({
      success: false as const,
      error: readable_error(error, t("common.failed_to_send_email")),
      queued_id: undefined,
    }));

    if (result.success && result.queued_id) {
      handed_off = true;
      if (delay_seconds > 0) {
        const undo_subject = forward_subject;
        const forwarded_html =
          sanitize_outgoing_html(send_content) +
          get_aster_footer(t, preferences.show_aster_branding);
        const undo_body = is_plain_text_mode
          ? escape_plain_text(
              [forward_message, outgoing_html_to_plain_text(forwarded_html)]
                .filter((part) => part.length > 0)
                .join("\n\n"),
            ).replace(/\n/g, "<br>")
          : (outgoing_forward_message
              ? outgoing_forward_message + "<br><br>"
              : "") + forwarded_html;

        store_pending_send_payload(result.queued_id, {
          to: send_recipients.to,
          cc: send_recipients.cc,
          bcc: send_recipients.bcc,
          subject: undo_subject,
          body: undo_body,
          sender_email: fwd_sender_email,
          draft_type: "forward",
          forward_from_id: fwd_mail_id || undefined,
          expires_at: expires_at?.toISOString(),
          attachments: fwd_attachments,
          ...kept_fields,
          restore_verbatim: true,
          is_plain_text: is_plain_text_mode || undefined,
        });
        undo_send_manager.add({
          id: result.queued_id,
          to: send_recipients.to,
          cc: send_recipients.cc,
          bcc: send_recipients.bcc,
          subject: undo_subject,
          body: outgoing_forward_message,
          sender_email: fwd_sender_email,
          scheduled_time: Date.now() + delay_ms,
          total_seconds: delay_seconds,
          is_server_queued: result.is_server_queued,
          server_queue_id: result.is_server_queued
            ? result.queued_id
            : undefined,
          owner_account_id: send_owner() ?? undefined,
        });
      }

      on_close();
    } else if (!result.success) {
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
      set_error_message(result.error ?? null);
      set_is_sending(false);
      if (
        result.error &&
        !("owner_refused" in result && result.owner_refused)
      ) {
        void keep_failed_forward().then((kept) => {
          if (!kept) show_toast(t("common.failed_to_save"), "error");
        });
      }
    }
  }, [
    lane_viewer,
    lock_scope,
    t,
    commit_pending_recipient_inputs,
    inputs,
    is_sending,
    sender_email,
    sender_name,
    email_subject,
    forwarded_body,
    is_quote_send_blocked,
    quote_withheld,
    email_timestamp,
    forward_message,
    outgoing_forward_message,
    is_plain_text_mode,
    priority,
    preferences.undo_send_period,
    preferences.undo_send_enabled,
    preferences.undo_send_seconds,
    preferences.auto_save_recent_recipients,
    preferences_from_server,
    on_close,
    expires_at,
    expiry_password,
    preferences.require_encryption,
    preferences.attach_public_key,
    plan_limits,
    is_feature_locked,
    selected_sender,
    attachments,
    is_loading_attachments,
    original_mail_id,
    reply_target_id,
    get_forward_content,
    preferences.show_aster_branding,
    vault,
    attachment_session,
    is_sender_pending,
    wait_for_sender,
    send_owner,
    confirm_missing_files,
    current_draft_fields,
  ]);

  forward_send_ref.current = handle_forward;

  const schedule_gate_pending_ref = useRef(false);

  const handle_scheduled_send = useCallback(async () => {
    if (schedule_gate_pending_ref.current || is_sending_ref.current) return;
    if (missing_files_pending_ref.current) return;

    if (!user || !vault || !scheduled_time) return;

    if (block_if_sending_limited()) return;

    const scheduled_owner_refusal = refuse_send_for_owner(send_owner());

    if (scheduled_owner_refusal) {
      show_toast(scheduled_owner_refusal, "info");

      return;
    }

    if (has_invalid_pending_recipient(inputs)) {
      set_error_message(t("common.please_enter_valid_email"));

      return;
    }

    const send_recipients = commit_pending_recipient_inputs();

    if (send_recipients.to.length === 0) return;

    if (is_loading_attachments) {
      set_error_message(t("mail.attaching_original_files"));

      return;
    }

    if (is_sender_pending()) {
      wait_for_sender(() => forward_scheduled_ref.current());
      show_toast(t("common.loading"), "info");

      return;
    }

    if (selected_sender?.sending_disabled) {
      show_toast(t("errors.alias_sending_disabled"), "error");

      return;
    }

    if (attachment_session.has_pending_reads()) {
      show_toast(t("common.loading"), "info");

      return;
    }

    if (attachments.length > 0) {
      set_error_message(t("common.scheduled_no_attachments"));

      return;
    }

    if (selected_sender?.type === "external") {
      set_error_message(t("common.scheduled_connected_account"));

      return;
    }

    if (expires_at) {
      set_error_message(t("common.scheduled_no_expiry"));

      return;
    }

    const recipient_violation = recipient_limit_violation(
      send_recipients.to,
      send_recipients.cc,
      send_recipients.bcc,
    );

    if (recipient_violation) {
      set_error_message(
        recipient_violation === "field"
          ? t("common.too_many_recipients_in_field", {
              max: MAX_RECIPIENTS_PER_FIELD,
            })
          : t("common.too_many_recipients_in_message", {
              max: MAX_RECIPIENTS_PER_SEND,
            }),
      );

      return;
    }

    if (is_quote_send_blocked(send_recipients)) {
      set_error_message(t("mail.quote_check_recipients"));

      return;
    }

    if (!(await confirm_missing_files(send_recipients))) return;

    const kept_fields = current_draft_fields();

    const { content: scheduled_content } = apply_inline_image_substitutions(
      get_forward_content(),
      attachments_ref.current,
    );
    const scheduled_message =
      (outgoing_forward_message ? outgoing_forward_message + "<br><br>" : "") +
      sanitize_outgoing_html(strip_unresolved_cid_images(scheduled_content));
    const scheduled_alias =
      selected_sender && selected_sender.type !== "primary"
        ? selected_sender
        : null;
    const scheduled_sender_email = scheduled_alias?.email ?? user.email;
    schedule_gate_pending_ref.current = true;
    let scheduled_gate: Awaited<ReturnType<typeof check_scheduled_send>>;

    try {
      scheduled_gate = await check_scheduled_send(
        [...send_recipients.to, ...send_recipients.cc, ...send_recipients.bcc],
        scheduled_sender_email,
        scheduled_time,
        preferences.require_encryption === true,
        preferences.show_encryption_indicators ? lock_scope : null,
      );
    } finally {
      schedule_gate_pending_ref.current = false;
    }

    if (!scheduled_gate.proceed) {
      if (scheduled_gate.blocked_by) {
        set_error_message(
          scheduled_gate.message ?? t(scheduled_gate.blocked_by),
        );
      }

      return;
    }

    is_sending_ref.current = true;
    set_is_scheduling(true);
    set_error_message(null);

    const scheduled_body =
      scheduled_message + get_aster_footer(t, preferences.show_aster_branding);
    const failed_draft = failed_draft_ref.current;
    const failed_schedule_owner = send_owner();
    const keep_failed_schedule = async (): Promise<void> => {
      const kept = await save_failed_send_as_draft(
        draft_manager,
        vault,
        {
          to: send_recipients.to,
          cc: send_recipients.cc,
          bcc: send_recipients.bcc,
          subject: content.subject,
          body: scheduled_message,
          sender_email: scheduled_alias?.email,
          attachments:
            attachments_ref.current.length > 0
              ? attachments_ref.current
              : undefined,
          ...kept_fields,
        },
        failed_draft.draft,
        {
          draft_type: "forward",
          forward_from_id:
            original_mail_id_ref.current || original_mail_id || undefined,
        },
        false,
        failed_schedule_owner,
      ).catch(() => ({ saved: false, draft: null }));

      if (kept.draft) failed_draft.draft = kept.draft;
      if (!kept.saved) show_toast(t("common.failed_to_save"), "error");
    };
    const content: ScheduledEmailContent = {
      to_recipients: send_recipients.to,
      cc_recipients: send_recipients.cc,
      bcc_recipients: send_recipients.bcc,
      subject: forward_subject_for(
        email_subject,
        t("mail.forward_subject_prefix"),
      ),
      body: scheduled_body,
      scheduled_at: scheduled_time.toISOString(),
      ...(scheduled_alias
        ? {
            from: {
              name: scheduled_alias.display_name || "",
              email: scheduled_alias.email,
            },
          }
        : {}),
    };

    const late_scheduled_refusal = refuse_send_for_owner(send_owner());

    if (late_scheduled_refusal) {
      set_error_message(late_scheduled_refusal);
      set_is_scheduling(false);
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;

      return;
    }

    try {
      const response = await create_scheduled_email(vault, content, {
        sender_alias_hash: scheduled_alias?.address_hash,
        sender_email: scheduled_sender_email,
        sender_display_name: scheduled_alias
          ? scheduled_alias.display_name || undefined
          : user.display_name || undefined,
        post_quantum_grant: scheduled_gate.post_quantum_grant,
      });

      if (response.error) {
        set_error_message(response.error);
        set_is_scheduling(false);
        is_sending_ref.current = false;
        send_lock_started_at_ref.current = 0;
        void keep_failed_schedule();

        return;
      }

      if (failed_draft.draft) {
        void discard_failed_send_draft(draft_manager, failed_draft.draft);
        failed_draft.draft = null;
      }

      on_close();
      show_toast(
        `${t("mail.scheduled_for")} ${format_datetime_hint(scheduled_time, true)}`,
        "success",
      );

      if (outgoing_priority(priority)) {
        show_toast(t("common.scheduled_no_priority"), "info");
      }

      if (
        await resolve_attach_public_key(
          draft_public_key_choice(current_draft_fields()),
          preferences.attach_public_key,
          scheduled_sender_email,
        )
      ) {
        show_toast(t("common.scheduled_no_public_key"), "info");
      }

      setTimeout(() => {
        emit_scheduled_changed({ action: "created" });
      }, EVENT_DISPATCH_DELAY_MS);
    } catch (error) {
      set_error_message(
        user_facing_error(error, t("common.failed_to_schedule")),
      );
      void keep_failed_schedule();
    } finally {
      set_is_scheduling(false);
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
    }
  }, [
    lock_scope,
    t,
    commit_pending_recipient_inputs,
    inputs,
    user,
    vault,
    scheduled_time,
    email_subject,
    is_quote_send_blocked,
    outgoing_forward_message,
    on_close,
    attachments,
    is_loading_attachments,
    get_forward_content,
    preferences.show_aster_branding,
    preferences.require_encryption,
    preferences.attach_public_key,
    preferences.show_encryption_indicators,
    selected_sender,
    expires_at,
    original_mail_id,
    attachment_session,
    is_sender_pending,
    wait_for_sender,
    send_owner,
    confirm_missing_files,
    current_draft_fields,
    priority,
  ]);

  forward_scheduled_ref.current = handle_scheduled_send;

  const get_total_attachments_size = useCallback(() => {
    return attachments.reduce((total, att) => total + att.size_bytes, 0);
  }, [attachments]);

  const handle_file_select = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const token = attachment_session.begin_read();

      try {
        const selected = event.target.files;

        if (!selected || selected.length === 0) return;

        const files = await prepare_image_attachments(Array.from(selected));

        if (!files) {
          if (file_input_ref.current) file_input_ref.current.value = "";

          return;
        }
        if (!attachment_session.is_current(token)) return;
        set_attachment_error(null);
        await ensure_attachment_limits();
        if (!attachment_session.is_current(token)) return;
        const new_attachments: Attachment[] = [];
        const current_total = get_total_attachments_size();
        let running_total = current_total;
        const taken_names = new Set(attachments.map((a) => a.name));
        const unstripped: string[] = [];

        for (let i = 0; i < files.length; i++) {
          const file = files[i];

          if (
            attachments.length + new_attachments.length >=
            MAX_ATTACHMENTS_PER_SEND
          ) {
            set_attachment_error(describe_too_many_attachments(t));
            break;
          }

          if (file.size > get_max_attachment_size()) {
            const rejection = describe_oversized_file(t, file.name, file.size);

            set_attachment_error(rejection.message);

            if (rejection.can_upgrade)
              prompt_attachment_upgrade(
                rejection.message,
                rejection.upgrade_plan_code,
              );
            continue;
          }

          if (running_total + file.size > get_max_total_attachments_size()) {
            set_attachment_error(describe_would_exceed_total(t, file.name));
            continue;
          }

          const mime_type = file.type || "application/octet-stream";

          const name = unique_attachment_name(file.name, taken_names);

          try {
            const raw = await read_file_bytes(file);
            const data = await apply_metadata_strip(
              raw,
              mime_type,
              preferences.strip_exif_on_compose,
              file.name,
              unstripped,
            );

            if (!attachment_session.is_current(token)) return;

            new_attachments.push({
              id: generate_attachment_id(),
              name,
              size: format_bytes(data.byteLength),
              size_bytes: data.byteLength,
              mime_type,
              data,
            });
            taken_names.add(name);
            running_total += data.byteLength;
          } catch (error) {
            if (!attachment_session.is_current(token)) return;
            if (import.meta.env.DEV) console.error(error);
            set_attachment_error(
              t("common.failed_to_read_named_file", { name: file.name }),
            );
          }
        }

        if (new_attachments.length > 0) {
          attachments_touched_ref.current = true;
          set_attachments((prev) => [...prev, ...new_attachments]);
          play_iconic_sound("upload");
        }

        if (unstripped.length > 0) {
          show_toast(
            t("common.metadata_not_removed", { names: unstripped.join(", ") }),
            "warning",
            5000,
          );
        }

        if (file_input_ref.current) {
          file_input_ref.current.value = "";
        }
      } finally {
        attachment_session.end_read(token);
      }
    },
    [
      attachments,
      attachment_session,
      get_total_attachments_size,
      preferences.strip_exif_on_compose,
      t,
    ],
  );

  const handle_files_drop = useCallback(
    async (dropped: File[]) => {
      const token = attachment_session.begin_read();

      try {
        const files = await prepare_image_attachments(dropped);

        if (!files) return 0;
        if (!attachment_session.is_current(token)) return 0;
        set_attachment_error(null);
        await ensure_attachment_limits();
        if (!attachment_session.is_current(token)) return 0;
        const new_attachments: Attachment[] = [];
        const current_total = get_total_attachments_size();
        let running_total = current_total;
        const taken_names = new Set(attachments.map((a) => a.name));
        const unstripped: string[] = [];

        for (const file of files) {
          if (
            attachments.length + new_attachments.length >=
            MAX_ATTACHMENTS_PER_SEND
          ) {
            set_attachment_error(describe_too_many_attachments(t));
            break;
          }

          if (file.size > get_max_attachment_size()) {
            const rejection = describe_oversized_file(t, file.name, file.size);

            set_attachment_error(rejection.message);

            if (rejection.can_upgrade)
              prompt_attachment_upgrade(
                rejection.message,
                rejection.upgrade_plan_code,
              );
            continue;
          }

          if (running_total + file.size > get_max_total_attachments_size()) {
            set_attachment_error(describe_would_exceed_total(t, file.name));
            continue;
          }

          const mime_type = file.type || "application/octet-stream";

          const name = unique_attachment_name(file.name, taken_names);

          try {
            const raw = await read_file_bytes(file);
            const data = await apply_metadata_strip(
              raw,
              mime_type,
              preferences.strip_exif_on_compose,
              file.name,
              unstripped,
            );

            if (!attachment_session.is_current(token)) return 0;

            new_attachments.push({
              id: generate_attachment_id(),
              name,
              size: format_bytes(data.byteLength),
              size_bytes: data.byteLength,
              mime_type,
              data,
            });
            taken_names.add(name);
            running_total += data.byteLength;
          } catch (error) {
            if (!attachment_session.is_current(token)) return 0;
            if (import.meta.env.DEV) console.error(error);
            set_attachment_error(
              t("common.failed_to_read_named_file", { name: file.name }),
            );
          }
        }

        if (new_attachments.length > 0) {
          attachments_touched_ref.current = true;
          set_attachments((prev) => [...prev, ...new_attachments]);
          play_iconic_sound("upload");
        }

        if (unstripped.length > 0) {
          show_toast(
            t("common.metadata_not_removed", { names: unstripped.join(", ") }),
            "warning",
            5000,
          );
        }

        return new_attachments.length;
      } finally {
        attachment_session.end_read(token);
      }
    },
    [
      attachments,
      attachment_session,
      get_total_attachments_size,
      preferences.strip_exif_on_compose,
      t,
    ],
  );

  files_drop_ref.current = handle_files_drop;

  const remove_attachment = useCallback((id: string) => {
    attachments_touched_ref.current = true;
    set_attachments((prev) => prev.filter((a) => a.id !== id));
    set_attachment_error(null);
  }, []);

  const trigger_file_select = useCallback(() => {
    file_input_ref.current?.click();
  }, []);

  const can_send = !is_sending && !is_loading_attachments;

  return {
    lane_viewer,
    lock_scope,
    priority,
    set_priority,
    ...public_key_option,
    t,
    reduce_motion,
    user,
    sender_options,
    selected_sender,
    set_selected_sender: select_sender,
    preferred_sender_id,
    handle_set_preferred,
    ghost_mode,
    recipients,
    dispatch_recipients,
    inputs,
    set_inputs,
    visibility,
    set_visibility,
    forward_message,
    is_forward_visible,
    set_is_forward_visible,
    is_sending,
    error_message,
    set_error_message,
    is_minimized,
    set_is_minimized,
    is_expanded,
    set_is_expanded,
    expires_at,
    set_expires_at,
    expiry_password,
    set_expiry_password,
    scheduled_time,
    set_scheduled_time,
    is_scheduling,
    attachments,
    is_loading_attachments,
    attachment_error,
    set_attachment_error,
    is_plain_text_mode,
    contacts,
    draft_status,
    last_saved_time,
    message_editor_ref,
    file_input_ref,
    attachments_scroll_ref,
    forward_content_ref,
    update_forward_content,
    get_forward_content,
    quote_unavailable,
    quote_withheld,
    withheld_attachment_names,
    quote_needs_confirmation,
    include_quote,
    confirm_quote,
    editor,
    active_formats,
    handle_drag_start,
    get_position_style,
    is_mobile,
    exec_format_command,
    handle_template_select,
    toggle_plain_text_mode,
    handle_forward,
    handle_scheduled_send,
    handle_close,
    has_unsaved_content,
    is_discard_open,
    confirm_discard,
    cancel_discard,
    request_discard,
    handle_file_select,
    handle_files_drop,
    remove_attachment,
    trigger_file_select,
    can_send,
    is_external,
    email_subject,
  };
}
