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
import type { Badge } from "@/services/api/user";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
  useReducer,
} from "react";

import { UseReplyModalProps } from "./reply_modal_types";
import { use_quotable_original } from "./use_quotable_original";
import { use_quote_consent } from "./use_quote_consent";
import { get_max_total_attachments_size } from "@/services/attachment_limits";

import { use_draggable_modal } from "@/hooks/use_draggable_modal";
import { use_editor } from "@/hooks/use_editor";
import { MODAL_SIZES } from "@/constants/modal";
import { build_reply_recipients } from "@/services/mail_actions";
import { strip_aster_footers_html } from "@/lib/aster_footer_strip";
import { as_quotable_html } from "@/lib/html_text";
import {
  draft_has_quote,
  draft_has_wrapped_quote,
  quote_matches_source,
} from "@/lib/draft_quote_text";
import { clean_quoted_history_html } from "@/lib/quoted_history_clean";
import { visible_quote_html } from "@/lib/visible_quote";
import {
  build_reply_subject,
  resolve_subject_override,
  restore_subject_override,
} from "@/lib/reply_subject";
import { reply_quote_date } from "@/lib/reply_quote_date";
import { safe_sender_name } from "@/lib/sender_trust_store";
import {
  reply_includes_quoted_by_default,
  resolve_reply_prefix,
} from "@/lib/reply_defaults";
import { SEND_LOCK_STALL_MS } from "@/components/compose/send_lock";
import { use_auth } from "@/contexts/auth_context";
import { draft_save_refused } from "@/services/compose_owner";
import { note_draft_replaced } from "@/services/draft_replacements";
import { use_send_owner_snapshot } from "@/hooks/use_send_owner_snapshot";
import { use_preferences } from "@/contexts/preferences_context";
import { use_signatures } from "@/contexts/signatures_context";
import { show_toast } from "@/components/toast/simple_toast";
import {
  create_draft,
  delete_thread_draft,
  update_draft,
  type DraftContent,
} from "@/services/api/multi_drafts";
import {
  announce_draft_copy,
  update_draft_keeping_both,
} from "@/services/draft_copy";
import {
  get_vault_from_memory,
  wait_for_keys_ready,
  are_keys_ready,
} from "@/services/crypto/memory_key_store";
import { api_client } from "@/services/api/client";
import { has_csrf_token } from "@/services/api/csrf";
import { use_should_reduce_motion } from "@/provider";
import { MAIL_EVENTS } from "@/hooks/mail_events";
import { use_i18n } from "@/lib/i18n/context";
import {
  type Attachment,
  type DraftStatus,
  type RecipientsState,
  type InputsState,
  recipients_reducer,
  get_aster_footer,
} from "@/components/compose/compose_shared";
import {
  use_sender_aliases,
  type SenderOption,
} from "@/hooks/use_sender_aliases";
import { use_sender_signature } from "@/hooks/use_sender_signature";
import { use_ghost_mode } from "@/hooks/use_ghost_mode";
import { use_ghost_sender_binding } from "@/hooks/use_ghost_sender_binding";
import {
  get_preferred_sender_id,
  set_preferred_sender_id,
  subscribe_preferred_sender,
} from "@/lib/preferred_sender";
import { use_preferred_sender_ready } from "@/hooks/use_preferred_sender_ready";
import { resolve_from_sender } from "@/components/compose/resolve_from_sender";
import { use_suggestion_contacts } from "@/hooks/use_suggestion_contacts";
import {
  sanitize_html,
  sanitize_outgoing_html,
  repair_comment_markup,
} from "@/lib/html_sanitizer";
import { get_compose_sanitize_options } from "@/lib/compose_image_sources";
import { defer_compose_images } from "@/lib/compose_deferred_images";
import {
  build_quoted_editor_html,
  contain_draft_quotes,
  read_compose_editor_html,
  resolve_quoted_image_blocking,
  type EditableQuotedHtmlOptions,
} from "@/lib/editable_quoted_html";
import { inline_email_css } from "@/lib/forward_css_inliner";
import {
  cap_quoted_images,
  embed_quoted_cid_images,
  is_embeddable_quoted_image,
} from "@/lib/quoted_inline_images";
import { outgoing_html_to_plain_text } from "@/lib/outgoing_plain_text";
import {
  editor_plain_text,
  escape_html as escape_plain_text,
  escaped_html_to_plain_text,
} from "@/hooks/editor_utils";
import { fetch_my_badges } from "@/services/api/user";
import { use_my_badge_prefs } from "@/stores/my_badge_prefs_store";
import {
  attachments_to_draft_data,
  build_badge_html,
} from "@/components/compose/compose_draft_helpers";
import { restore_draft_attachments } from "@/components/compose/restore_draft_attachments";
import { drop_blanks_before_newline } from "@/lib/address_scans";
import { ignore_error } from "@/lib/ignore_error";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import {
  append_template_after_typed_text,
  has_typed_content,
  with_caret_block,
} from "@/lib/signature_html";
import { with_compose_default_block } from "@/lib/compose_defaults";
import {
  compose_options_from_draft,
  draft_schedule_time,
  draft_send_options_signature,
  has_missing_attachments,
  has_option_kinds,
  parse_expiry_date,
  read_draft_send_options,
  signature_option_kinds,
  to_draft_send_options,
  unresolved_draft_options,
  unresolved_option_kinds,
  with_draft_controls,
  EXPIRY_UNUSABLE,
  PASSWORD_MISSING,
  type CarriedDraftFields,
} from "@/services/draft_send_options";
import { with_draft_kind } from "@/services/draft_kind";
import { use_carried_draft_fields } from "@/components/compose/use_carried_draft_fields";
import {
  open_draft_options,
  settle_saved_draft_options,
} from "@/services/draft_options_record";

function attachments_key(ids: string[]): string {
  return ids.join(",");
}

function reply_draft_fields(
  carried: CarriedDraftFields | null | undefined,
  scheduled_at: Date | null,
): CarriedDraftFields {
  return with_draft_controls(carried, {
    force_pgp: carried?.draft_options?.force_pgp === true,
    scheduled_at,
  });
}

function saved_fields_signature(
  saved: CarriedDraftFields | null | undefined,
): string {
  return JSON.stringify(reply_draft_fields(saved, draft_schedule_time(saved)));
}

export function use_reply_modal_state(props: UseReplyModalProps) {
  const {
    is_open,
    on_close,
    recipient_name,
    recipient_email,
    quote_sender_name,
    quote_sender_email,
    original_subject,
    original_body: received_body,
    original_timestamp,
    original_cc,
    original_to,
    reply_all,
    thread_token,
    original_email_id,
    is_external,
    thread_ghost_email,
    reply_from_address,
    on_draft_saved,
    existing_draft,
  } = props;
  const target_email_id = props.reply_target_id ?? original_email_id;

  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const { user, vault } = use_auth();
  const draft_owner_snapshot = use_send_owner_snapshot(user?.id, is_open);
  const draft_owner_ref = useRef<string | null>(null);
  const visible_draft_owner = draft_owner_snapshot();

  if (is_open && visible_draft_owner) {
    draft_owner_ref.current = visible_draft_owner;
  }
  const { preferences, is_loading: preferences_loading } = use_preferences();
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
          "components/modals/hooks/use_reply_modal_state:fetch_my_badges",
          caught,
        ),
      )
      .finally(() => set_badges_loaded(true));
  }, []);
  const { sender_options, loading: sender_loading } = use_sender_aliases([
    existing_draft?.content.from_email,
    reply_from_address,
    ...(original_to ?? []),
    ...(original_cc ?? []),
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
  const ghost_mode = use_ghost_mode(thread_token, thread_ghost_email);
  const display_sender_id = use_display_sender_id();
  const [preferred_sender_id, set_preferred_sender_state] = useState<
    string | null
  >(() => get_preferred_sender_id());
  const [adopted_draft, set_adopted_draft] =
    useState<UseReplyModalProps["existing_draft"]>(null);
  const [recipients, apply_recipients] = useReducer(recipients_reducer, {
    to: [],
    cc: [],
    bcc: [],
  } as RecipientsState);
  const recipients_edited_ref = useRef(false);
  const dispatch_recipients = useCallback(
    (action: Parameters<typeof recipients_reducer>[1]) => {
      recipients_edited_ref.current = true;
      apply_recipients(action);
    },
    [],
  );
  const [inputs, set_inputs] = useState<InputsState>({
    to: "",
    cc: "",
    bcc: "",
  });
  const inputs_ref = useRef(inputs);

  inputs_ref.current = inputs;

  const has_edited_recipients = useCallback(
    () =>
      recipients_edited_ref.current ||
      Object.values(inputs_ref.current).some((value) => value.trim() !== ""),
    [],
  );
  const [show_cc, set_show_cc] = useState(false);
  const [show_bcc, set_show_bcc] = useState(false);
  const contacts = use_suggestion_contacts(is_open);
  const [reply_message, set_reply_message] = useState("");
  const [is_sending, set_is_sending] = useState(false);
  const [error_message, set_error_message] = useState<string | null>(null);
  const [is_minimized, set_is_minimized] = useState(false);
  const [is_expanded, set_is_expanded] = useState(false);
  const [attachments, set_attachments] = useState<Attachment[]>([]);
  const [attachment_error, set_attachment_error] = useState<string | null>(
    null,
  );
  const [show_quoted, set_show_quoted] = useState(false);
  const [quote_default, set_quote_default] = useState(
    reply_includes_quoted_by_default,
  );
  const [quote_choice, set_quote_choice] = useState<boolean | null>(null);
  const [quote_inlined, set_quote_inlined] = useState(false);
  const [reopened_quote, set_reopened_quote] = useState<{
    html: string;
    source_header: string;
  } | null>(null);
  const quote_header_text_ref = useRef("");
  const [draft_id, set_draft_id_state] = useState<string | null>(null);
  const draft_id_ref = useRef<string | null>(null);
  const draft_version_ref = useRef(1);
  const missing_draft_ref = useRef<{ id: string | null }>({ id: null });
  const set_draft_id = useCallback((id: string | null) => {
    draft_id_ref.current = id;
    set_draft_id_state(id);
  }, []);
  const set_draft_version = useCallback((version: number) => {
    draft_version_ref.current = version;
  }, []);
  const [expires_at, set_expires_at] = useState<Date | null>(null);
  const [expiry_password, set_expiry_password] = useState<string | null>(null);
  const send_options_signature = draft_send_options_signature(
    to_draft_send_options(expires_at, expiry_password),
  );
  const [scheduled_time, set_scheduled_time] = useState<Date | null>(null);
  const {
    fields: carried_fields,
    current: current_draft_fields,
    restore: restore_draft_fields,
    clear_unresolved,
    choose_public_key,
  } = use_carried_draft_fields();
  const pgp_override = carried_fields.draft_options?.force_pgp === true || null;
  const toggle_pgp = useCallback(() => {
    const fields = current_draft_fields();

    restore_draft_fields(
      with_draft_controls(fields, {
        force_pgp: fields.draft_options?.force_pgp !== true,
        scheduled_at: draft_schedule_time(fields),
      }),
    );
  }, [current_draft_fields, restore_draft_fields]);
  const draft_fields_signature = JSON.stringify(
    reply_draft_fields(carried_fields, scheduled_time),
  );
  const choose_expires_at = useCallback(
    (value: Date | null) => {
      set_expires_at(value);
      clear_unresolved(EXPIRY_UNUSABLE);
    },
    [clear_unresolved],
  );
  const choose_expiry_password = useCallback(
    (value: string | null) => {
      set_expiry_password(value);
      clear_unresolved(PASSWORD_MISSING);
    },
    [clear_unresolved],
  );
  const [is_scheduling, set_is_scheduling] = useState(false);
  const [draft_status, set_draft_status] = useState<DraftStatus>("idle");
  const [last_saved_time, set_last_saved_time] = useState<Date | null>(null);
  const [show_delete_confirm, set_show_delete_confirm] = useState(false);
  const [is_plain_text_mode, set_is_plain_text_mode] = useState(
    preferences.compose_mode === "plain_text",
  );
  const is_plain_text_ref = useRef(is_plain_text_mode);
  const default_plain_text_ref = useRef(false);

  is_plain_text_ref.current = is_plain_text_mode;
  default_plain_text_ref.current = preferences.compose_mode === "plain_text";

  const read_editor_message = useCallback((editor: HTMLElement): string => {
    if (!is_plain_text_ref.current) {
      return read_compose_editor_html(editor.innerHTML);
    }

    const text = editor_plain_text(editor);

    editor.innerText = text;

    return text;
  }, []);
  const [show_from_mismatch, set_show_from_mismatch] = useState(false);
  const [send_after_sender_switch, set_send_after_sender_switch] =
    useState(false);
  const from_mismatch_ack_ref = useRef(false);
  const pending_send_kind_ref = useRef<"send" | "scheduled" | null>(null);
  const reply_prefix = resolve_reply_prefix(t("mail.reply_subject_prefix"));
  const default_subject = build_reply_subject(original_subject, reply_prefix);
  const [edited_subject, set_edited_subject] = useState<string | null>(null);
  const [is_editing_subject, set_is_editing_subject] = useState(false);
  const subject_override = resolve_subject_override(
    edited_subject,
    default_subject,
  );
  const reply_subject = subject_override ?? default_subject;
  const subject_source_ref = useRef({ original_subject, reply_prefix });

  subject_source_ref.current = { original_subject, reply_prefix };

  const reset_subject = useCallback(() => set_edited_subject(null), []);
  const handle_send_ref = useRef<() => Promise<void>>(async () => {});
  const handle_scheduled_send_ref = useRef<() => Promise<void>>(async () => {});

  const message_editor_ref = useRef<HTMLDivElement>(null);
  const file_input_ref = useRef<HTMLInputElement>(null);
  const attachments_scroll_ref = useRef<HTMLDivElement>(null);
  const pending_thread_token_ref = useRef<string | null>(null);
  const optimistic_id_ref = useRef<string | null>(null);
  const save_draft_timeout = useRef<number | null>(null);
  const last_saved_text = useRef<string>("");
  const last_saved_plain = useRef(false);
  const last_saved_from = useRef<string | undefined>(undefined);
  const last_saved_recipients = useRef<string>("");
  const last_saved_attachments = useRef<string>("");
  const last_saved_subject = useRef<string | null>(null);
  const last_saved_options = useRef<string>(draft_send_options_signature({}));
  const last_saved_fields = useRef<string>(saved_fields_signature(null));
  const missing_draft_id_ref = useRef<string | null>(null);
  const is_sending_ref = useRef(false);
  const has_sent_ref = useRef(false);
  const pending_save_ref = useRef<Promise<void> | null>(null);
  const has_own_save_ref = useRef(false);
  const send_lock_started_at_ref = useRef(0);
  const last_send_time_ref = useRef<number>(0);
  const content_initialized_ref = useRef(false);
  const body_edited_ref = useRef(false);
  const initial_content_ref = useRef<string>("");

  useEffect(() => {
    if (!is_sending) return;

    const timer = window.setTimeout(() => {
      is_sending_ref.current = false;
      send_lock_started_at_ref.current = 0;
      last_send_time_ref.current = 0;
      set_is_sending(false);
    }, SEND_LOCK_STALL_MS);

    return () => window.clearTimeout(timer);
  }, [is_sending]);

  const reply_message_ref = useRef("");
  const save_draft_fn_ref = useRef<(text: string) => Promise<void>>(
    async () => {},
  );
  const has_unsaved_change_ref = useRef<(text: string) => boolean>(
    () => false,
  );
  const prev_is_open_ref = useRef(false);
  const files_drop_ref = useRef<((files: File[]) => void) | null>(null);

  const editor = use_editor({
    editor_ref: message_editor_ref as React.RefObject<HTMLDivElement | null>,
    on_change: (html: string) => {
      body_edited_ref.current = true;
      set_reply_message(html);
    },
    enable_rich_paste: !is_plain_text_mode,
    enable_keyboard_shortcuts: true,
    is_plain_text_mode,
    on_files_drop: (files: File[]) => files_drop_ref.current?.(files),
    strip_exif_on_compose: preferences.strip_exif_on_compose,
    get_inline_image_budget: () =>
      get_max_total_attachments_size() -
      attachments.reduce((total, file) => total + file.size_bytes, 0),
  });

  const active_formats = editor.format_state.active_formats;

  const { handle_drag_start, get_position_style } = use_draggable_modal(
    is_open,
    MODAL_SIZES.large,
  );

  const is_mac = editor.is_mac;

  const sender_resolution_ready =
    !sender_loading && (preferred_sender_ready || !!preferred_sender_id);

  const resolved_sender = resolve_from_sender({
    options: sender_options,
    draft_from: adopted_draft?.content.from_email,
    thread_addresses: [
      reply_from_address,
      ...(original_to ?? []),
      ...(original_cc ?? []),
    ],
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

  const own_addresses = useMemo(
    () =>
      [user?.email, ...sender_options.map((s) => s.email)].filter(
        (value): value is string => !!value,
      ),
    [user?.email, sender_options],
  );

  const seeded_recipients = useMemo(
    () =>
      build_reply_recipients(
        {
          original: {
            sender_email: recipient_email,
            sender_name: recipient_name,
            subject: original_subject,
            body: "",
            timestamp: original_timestamp,
            cc: original_cc,
            to: original_to,
          },
          message: "",
          reply_all,
          own_addresses,
        },
        user?.email ?? "",
      ),
    [
      recipient_email,
      recipient_name,
      original_subject,
      original_timestamp,
      original_cc,
      original_to,
      reply_all,
      own_addresses,
      user?.email,
    ],
  );

  const seed_signature = `${seeded_recipients.to.join(",")}|${seeded_recipients.cc.join(",")}`;
  const seed_source = `${original_email_id}|${reply_all}`;
  const seeded_signature_ref = useRef<string | null>(null);
  const seeded_source_ref = useRef<string | null>(null);
  const draft_seeded_ref = useRef<string | null>(null);

  const draft_recipients = useMemo(() => {
    if (
      !adopted_draft ||
      (adopted_draft.reply_to_id &&
        adopted_draft.reply_to_id !== original_email_id &&
        adopted_draft.reply_to_id !== target_email_id)
    ) {
      return null;
    }

    const to = adopted_draft.content.to_recipients ?? [];

    if (to.length === 0) return null;

    return {
      id: adopted_draft.id,
      to,
      cc: adopted_draft.content.cc_recipients ?? [],
      bcc: adopted_draft.content.bcc_recipients ?? [],
    };
  }, [adopted_draft, original_email_id, target_email_id]);

  useEffect(() => {
    if (!is_open) {
      seeded_signature_ref.current = null;
      seeded_source_ref.current = null;
      draft_seeded_ref.current = null;
      set_adopted_draft(null);

      return;
    }

    const apply = (to: string[], cc: string[], bcc: string[]) => {
      apply_recipients({ type: "SET", field: "to", emails: to });
      apply_recipients({ type: "SET", field: "cc", emails: cc });
      apply_recipients({ type: "SET", field: "bcc", emails: bcc });
      set_inputs({ to: "", cc: "", bcc: "" });
      set_show_cc(cc.length > 0);
      set_show_bcc(bcc.length > 0);
    };

    if (draft_recipients) {
      if (draft_seeded_ref.current === draft_recipients.id) return;
      draft_seeded_ref.current = draft_recipients.id;
      seeded_signature_ref.current = seed_signature;
      seeded_source_ref.current = seed_source;
      apply(draft_recipients.to, draft_recipients.cc, draft_recipients.bcc);

      return;
    }

    if (seeded_signature_ref.current === seed_signature) return;

    seeded_signature_ref.current = seed_signature;
    if (seeded_source_ref.current === seed_source && has_edited_recipients()) {
      return;
    }

    seeded_source_ref.current = seed_source;
    apply(seeded_recipients.to, seeded_recipients.cc, []);
  }, [
    is_open,
    seed_signature,
    seed_source,
    seeded_recipients,
    draft_recipients,
    has_edited_recipients,
  ]);

  const commit_pending_recipient_inputs = useCallback(() => {
    const pending_to = inputs.to.trim();
    const pending_cc = inputs.cc.trim();
    const pending_bcc = inputs.bcc.trim();

    if (pending_to) {
      dispatch_recipients({ type: "ADD", field: "to", email: pending_to });
      set_inputs((prev) => ({ ...prev, to: "" }));
    }
    if (pending_cc) {
      dispatch_recipients({ type: "ADD", field: "cc", email: pending_cc });
      set_inputs((prev) => ({ ...prev, cc: "" }));
    }

    if (pending_bcc) {
      dispatch_recipients({ type: "ADD", field: "bcc", email: pending_bcc });
      set_inputs((prev) => ({ ...prev, bcc: "" }));
    }

    const pending = [
      { field: "to", email: pending_to },
      { field: "cc", email: pending_cc },
      { field: "bcc", email: pending_bcc },
    ] as const;

    return pending.reduce(
      (merged, { field, email }) =>
        email
          ? recipients_reducer(merged, { type: "ADD", field, email })
          : merged,
      recipients,
    );
  }, [inputs, recipients, dispatch_recipients]);

  const { body: original_body, is_unavailable: is_original_unavailable } =
    use_quotable_original(received_body, original_email_id, is_open);
  const {
    is_restricted: is_quote_restricted,
    allowed_by_default: is_quote_allowed_by_default,
    may_send: may_send_quote,
    confirm_for: confirm_quote_for,
  } = use_quote_consent({
    is_open,
    source_id: original_email_id,
    own_addresses,
  });
  const all_recipients = useMemo(
    () => [...recipients.to, ...recipients.cc, ...recipients.bcc],
    [recipients],
  );
  const include_quoted =
    !is_original_unavailable &&
    (quote_choice === null
      ? quote_default && is_quote_allowed_by_default(all_recipients)
      : quote_choice && may_send_quote(all_recipients));
  const quote_unavailable =
    is_original_unavailable &&
    !quote_inlined &&
    (quote_choice ?? quote_default);
  const quote_withheld =
    is_quote_restricted &&
    !is_original_unavailable &&
    !include_quoted &&
    !quote_inlined &&
    (quote_choice ?? quote_default);
  const is_quote_source_unclear = useMemo(
    () =>
      !!reopened_quote &&
      !quote_matches_source(
        reopened_quote.html,
        [
          t("common.from_label"),
          t("common.date_label"),
          t("common.subject_label"),
        ],
        as_quotable_html(original_body),
        (header) => header === reopened_quote.source_header,
      ),
    [reopened_quote, original_body, t],
  );
  const quote_needs_confirmation =
    quote_inlined && !may_send_quote(all_recipients, is_quote_source_unclear);

  const confirm_quote = useCallback(
    () => confirm_quote_for(all_recipients),
    [confirm_quote_for, all_recipients],
  );

  const set_include_quoted = useCallback(
    (value: boolean) => {
      if (value && is_quote_restricted) {
        confirm_quote_for(all_recipients);
        set_show_quoted(true);
      }
      set_quote_choice(value);
    },
    [is_quote_restricted, confirm_quote_for, all_recipients],
  );

  const is_quote_send_blocked = useCallback(
    (send_recipients: { to: string[]; cc: string[]; bcc: string[] }) =>
      (include_quoted || quote_inlined) &&
      !may_send_quote(
        [...send_recipients.to, ...send_recipients.cc, ...send_recipients.bcc],
        quote_inlined && is_quote_source_unclear,
      ),
    [include_quoted, quote_inlined, may_send_quote, is_quote_source_unclear],
  );

  const select_sender = use_ghost_sender_binding(
    ghost_mode,
    selected_sender,
    set_selected_sender,
  );

  const is_mobile = useMemo(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 640;
    }

    return false;
  }, []);

  const quote_images_task_ref = useRef<{
    body: string;
    source_id: string | undefined;
    promise: Promise<string>;
  } | null>(null);
  const resolved_quote_ref = useRef<{
    body: string;
    source_id: string | undefined;
    html: string;
  } | null>(null);
  const [quote_images_version, set_quote_images_version] = useState(0);

  const await_quote_images = useCallback((): Promise<string> => {
    const current = quote_images_task_ref.current;

    if (
      current &&
      current.body === original_body &&
      current.source_id === original_email_id
    ) {
      return current.promise;
    }

    const body = original_body;
    const source_id = original_email_id;
    const promise = embed_quoted_cid_images(body, source_id).then((html) => {
      if (quote_images_task_ref.current?.promise === promise) {
        resolved_quote_ref.current = { body, source_id, html };
        set_quote_images_version((version) => version + 1);
      }

      return html;
    });

    quote_images_task_ref.current = { body, source_id, promise };

    return promise;
  }, [original_body, original_email_id]);

  useEffect(() => {
    if (!is_open || !original_body) return;

    void await_quote_images();
  }, [is_open, original_body, await_quote_images]);

  const build_quoted_content = useCallback(
    (for_display: boolean | "plain" = false): string => {
      const formatted_date = reply_quote_date(original_timestamp);
      const resolved_quote = resolved_quote_ref.current;
      const quote_source =
        resolved_quote &&
        resolved_quote.body === original_body &&
        resolved_quote.source_id === original_email_id
          ? resolved_quote.html
          : cap_quoted_images(original_body);
      const cleaned_body = clean_quoted_history_html(
        as_quotable_html(quote_source),
      );
      const quotable_body = is_quote_restricted
        ? visible_quote_html(strip_aster_footers_html(cleaned_body))
        : cleaned_body;
      const attribution_name = quote_sender_name || recipient_name;
      const attribution_email = quote_sender_email || recipient_email;
      const safe_name = safe_sender_name(attribution_name, attribution_email)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      const safe_email = attribution_email
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      const header = t("mail.reply_quote_header", {
        date: formatted_date,
        name: safe_name ? `${safe_name} &lt;${safe_email}&gt;` : safe_email,
      });

      quote_header_text_ref.current =
        new DOMParser().parseFromString(header, "text/html").body.textContent ??
        "";

      if (for_display === "plain") {
        const quoted_text = outgoing_html_to_plain_text(
          strip_aster_footers_html(quotable_body),
        )
          .split("\n")
          .map((line) => (line.length > 0 ? `> ${line}` : ">"))
          .join("\n");

        return `<br><br><div>${header}<br><br>${escape_plain_text(quoted_text).replace(/\n/g, "<br>")}</div>`;
      }

      if (for_display) {
        const preview_images: string[] = [];
        const plain_body = (() => {
          const doc = new DOMParser().parseFromString(
            repair_comment_markup(quotable_body),
            "text/html",
          );

          doc
            .querySelectorAll("script, style, head")
            .forEach((el) => el.remove());
          doc.querySelectorAll("img").forEach((el) => {
            const src = el.getAttribute("src") ?? "";

            if (is_embeddable_quoted_image(src)) {
              el.replaceWith(`\uE000${preview_images.length}\uE001`);
              preview_images.push(src.replace(/\s+/g, ""));

              return;
            }

            const alt = el.getAttribute("alt");

            el.replaceWith(alt?.trim() ? `[${alt.trim()}]` : "[image]");
          });
          doc.querySelectorAll("br").forEach((el) => el.replaceWith("\n"));
          doc
            .querySelectorAll("p, div, tr, li")
            .forEach((el) => el.after("\n"));

          return drop_blanks_before_newline(doc.body.textContent ?? "", false)
            .replace(/\n{3,}/g, "\n\n")
            .trim();
        })();

        const escape_html = (text: string): string =>
          text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");

        const quoted_body = plain_body
          .split("\n")
          .map((line) => `&gt; ${escape_html(line)}`)
          .join("<br>")
          .replace(/\uE000(\d+)\uE001/g, (_match, index: string) => {
            const src = preview_images[Number(index)];

            return src && is_embeddable_quoted_image(src)
              ? `<img src="${escape_html(src)}" alt="" style="max-width:100%;height:auto;vertical-align:middle">`
              : "";
          });

        return `<div>${header}<br><br>${quoted_body}</div>`;
      }

      return `<br><br><div class="aster_quote"><div class="aster_quote_attr">${header}</div><blockquote class="aster_quote_body" style="margin:0 0 0 0.8ex;border-left:1px solid #ccc;padding-left:1ex">${sanitize_outgoing_html(inline_email_css(strip_aster_footers_html(quotable_body)))}</blockquote></div>`;
    },
    [
      t,
      original_body,
      original_timestamp,
      recipient_email,
      recipient_name,
      quote_sender_email,
      quote_sender_name,
      original_email_id,
      quote_images_version,
      is_quote_restricted,
    ],
  );

  const build_quoted_content_ref = useRef(build_quoted_content);

  build_quoted_content_ref.current = build_quoted_content;

  const mark_inlined_quote_in_draft = useCallback(
    (editor_el: HTMLElement, draft_html: string) => {
      build_quoted_content_ref.current("plain");
      const header = quote_header_text_ref.current.trim();
      const translate = translate_ref.current;
      const holds_whole_quote =
        draft_has_wrapped_quote(draft_html) ||
        (!!header && editor_el.innerText.includes(header));

      if (holds_whole_quote) set_quote_choice(false);
      if (
        holds_whole_quote ||
        draft_has_quote(draft_html, [
          translate("common.from_label"),
          translate("common.date_label"),
          translate("common.subject_label"),
        ])
      ) {
        set_reopened_quote({
          html: draft_html,
          source_header: header.normalize("NFC").replace(/\s+/g, " "),
        });
        set_quote_inlined(true);
      }
    },
    [],
  );

  const quote_options_ref = useRef<() => EditableQuotedHtmlOptions>(() => ({
    block_remote_images: false,
  }));

  quote_options_ref.current = () => ({
    ...resolve_quoted_image_blocking({
      block_external_content: preferences.block_external_content,
      block_remote_images: preferences.block_remote_images,
      block_tracking_pixels: preferences.block_tracking_pixels,
      load_remote_images: preferences.load_remote_images,
      source_email_id: original_email_id,
    }),
    blocked_image_labels: {
      image: t("common.image_blocked"),
      tracking_pixel: t("common.tracking_pixel_blocked"),
    },
  });

  const inline_quoted_text = useCallback(() => {
    const editor_el = message_editor_ref.current;

    if (!editor_el) return;

    const quoted = build_quoted_content(
      is_plain_text_ref.current ? "plain" : false,
    );

    editor_el.insertAdjacentHTML(
      "beforeend",
      defer_compose_images(
        build_quoted_editor_html(
          sanitize_html(quoted, get_compose_sanitize_options()).html,
          quote_options_ref.current(),
        ),
      ),
    );
    body_edited_ref.current = true;
    set_reply_message(read_editor_message(editor_el));
    set_quote_choice(false);
    set_show_quoted(false);
    set_quote_inlined(true);
    editor_el.focus();
  }, [build_quoted_content, read_editor_message]);

  use_escape_layer(is_open, on_close, "reply_modal");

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
      set_reply_message(read_compose_editor_html(editor.innerHTML)),
  });

  before_sender_change_ref.current = () => {
    if (content_initialized_ref.current) adopt_existing_signature();
  };

  const existing_draft_ref = useRef(existing_draft);

  existing_draft_ref.current = existing_draft;

  const strip_photos_ref = useRef(true);

  strip_photos_ref.current = preferences.strip_exif_on_compose;

  const translate_ref = useRef(t);

  translate_ref.current = t;

  const options_lookup_token_ref = useRef(0);

  useEffect(
    () => () => {
      options_lookup_token_ref.current += 1;
    },
    [is_open, original_email_id],
  );

  const restore_draft_record = useCallback(
    (
      matching_draft: UseReplyModalProps["existing_draft"],
      keeps_recipients = false,
    ) => {
      set_adopted_draft(matching_draft ?? null);
      if (keeps_recipients && matching_draft) {
        draft_seeded_ref.current = matching_draft.id;
      }
      const restored_files = restore_draft_attachments(
        matching_draft?.content.attachments ?? [],
        strip_photos_ref.current,
      );

      set_attachments((current) => [...restored_files.attachments, ...current]);
      if (restored_files.unstripped.length > 0) {
        show_toast(
          translate_ref.current("common.metadata_not_removed", {
            names: restored_files.unstripped.join(", "),
          }),
          "warning",
          5000,
        );
      }
      missing_draft_ref.current = { id: null };
      set_draft_id(matching_draft?.id ?? null);
      set_draft_version(matching_draft?.version ?? 1);
      set_scheduled_time(
        (current) => current ?? draft_schedule_time(matching_draft?.content),
      );
      restore_draft_fields(matching_draft?.content);
      last_saved_fields.current = saved_fields_signature(
        matching_draft?.content,
      );
      set_draft_status(matching_draft ? "saved" : "idle");
      const saved_plain_text = matching_draft?.content.is_plain_text
        ? escaped_html_to_plain_text(matching_draft.content.message)
        : null;
      const starts_plain =
        saved_plain_text !== null ||
        (!matching_draft && default_plain_text_ref.current);

      is_plain_text_ref.current = starts_plain;
      set_is_plain_text_mode(starts_plain);
      last_saved_text.current =
        saved_plain_text ?? matching_draft?.content.message ?? "";
      last_saved_plain.current = saved_plain_text !== null;
      last_saved_from.current = matching_draft?.content.from_email;
      last_saved_recipients.current = JSON.stringify({
        to: matching_draft?.content.to_recipients ?? [],
        cc: matching_draft?.content.cc_recipients ?? [],
        bcc: matching_draft?.content.bcc_recipients ?? [],
      });
      const saved_subject = restore_subject_override(
        matching_draft?.content.subject,
        subject_source_ref.current.original_subject,
        subject_source_ref.current.reply_prefix,
      );

      set_edited_subject((current) => current ?? saved_subject);
      set_is_editing_subject((current) => current || saved_subject !== null);
      last_saved_subject.current = saved_subject;
      last_saved_attachments.current = attachments_key(
        matching_draft?.content.attachments?.map((a) => a.id) ?? [],
      );
      const saved_options = compose_options_from_draft(
        matching_draft?.content ?? {},
      );

      set_expires_at(
        (current) => current ?? parse_expiry_date(saved_options.expires_at),
      );
      set_expiry_password(
        (current) => current ?? saved_options.expiry_password ?? null,
      );
      missing_draft_id_ref.current = null;
      last_saved_options.current = draft_send_options_signature(
        read_draft_send_options(matching_draft?.content ?? {}),
      );
    },
    [set_draft_id, set_draft_version, restore_draft_fields],
  );

  useEffect(() => {
    content_initialized_ref.current = false;
    body_edited_ref.current = false;
    recipients_edited_ref.current = false;
    reset_signature();

    if (!is_open) return;

    const draft_snapshot = existing_draft_ref.current;
    const matching_draft =
      draft_snapshot &&
      (!draft_snapshot.reply_to_id ||
        draft_snapshot.reply_to_id === original_email_id)
        ? draft_snapshot
        : null;

    is_sending_ref.current = false;
    has_sent_ref.current = false;
    send_lock_started_at_ref.current = 0;
    set_is_sending(false);
    set_error_message(null);
    set_attachments([]);
    set_attachment_error(null);
    set_show_quoted(false);
    set_quote_default(reply_includes_quoted_by_default());
    set_quote_choice(null);
    set_quote_inlined(false);
    set_reopened_quote(null);
    set_scheduled_time(null);
    set_is_scheduling(false);
    set_last_saved_time(null);
    set_show_delete_confirm(false);
    set_edited_subject(null);
    set_is_editing_subject(false);
    set_expires_at(null);
    set_expiry_password(null);
    has_own_save_ref.current = false;
    restore_draft_record(matching_draft);
  }, [is_open, original_email_id, reset_signature, restore_draft_record]);

  useEffect(() => {
    if (!is_open || content_initialized_ref.current) return;

    const draft_snapshot = existing_draft_ref.current;
    const matching_draft =
      draft_snapshot &&
      (!draft_snapshot.reply_to_id ||
        draft_snapshot.reply_to_id === original_email_id)
        ? draft_snapshot
        : null;
    const has_typed_text = () =>
      body_edited_ref.current && has_typed_content(message_editor_ref.current);

    const is_restored = matching_draft?.id === draft_id_ref.current;
    const can_restore =
      is_restored ||
      (!has_own_save_ref.current &&
        !is_sending_ref.current &&
        !has_sent_ref.current);

    if (matching_draft && can_restore && !has_typed_text()) {
      content_initialized_ref.current = true;

      if (!is_restored) {
        const has_padlock = () =>
          current_draft_fields().draft_options?.force_pgp === true;
        const keeps_padlock = has_padlock();

        restore_draft_record(matching_draft, has_edited_recipients());
        if (keeps_padlock && !has_padlock()) toggle_pgp();
      }

      const plain_text = matching_draft.content.is_plain_text
        ? escaped_html_to_plain_text(matching_draft.content.message)
        : null;

      is_plain_text_ref.current = plain_text !== null;
      set_is_plain_text_mode(plain_text !== null);

      const draft_options = compose_options_from_draft(matching_draft.content);

      const unresolved = unresolved_draft_options(matching_draft.content);
      const has_unresolved = has_option_kinds(
        unresolved_option_kinds(unresolved),
      );
      const options_token = options_lookup_token_ref.current;

      void open_draft_options(
        matching_draft.id,
        draft_options,
        draft_owner_ref.current,
      ).then((missing) => {
        if (options_lookup_token_ref.current !== options_token) return;
        if (has_missing_attachments(unresolved)) {
          show_toast(
            translate_ref.current("common.draft_files_missing"),
            "warning",
            8000,
          );
        }
        if (has_unresolved || has_option_kinds(missing)) {
          show_toast(
            translate_ref.current("common.draft_options_missing"),
            "warning",
            8000,
          );
        }
      });

      setTimeout(() => {
        if (!message_editor_ref.current) return;

        if (plain_text !== null) {
          message_editor_ref.current.innerText = plain_text;
          set_reply_message(plain_text);
          mark_inlined_quote_in_draft(
            message_editor_ref.current,
            matching_draft.content.message,
          );
          message_editor_ref.current.focus();

          return;
        }

        const sanitized_result = sanitize_html(
          matching_draft.content.message,
          get_compose_sanitize_options(),
        );

        message_editor_ref.current.innerHTML = defer_compose_images(
          contain_draft_quotes(
            sanitized_result.html,
            quote_options_ref.current(),
          ),
        );
        set_reply_message(read_editor_message(message_editor_ref.current));
        mark_inlined_quote_in_draft(
          message_editor_ref.current,
          matching_draft.content.message,
        );
        message_editor_ref.current.focus();
      }, 0);

      return;
    }

    if (preferences_loading) return;
    if (preferences.signature_mode === "auto" && signatures_loading) return;
    if (include_badge_signature && !badges_loaded) return;

    content_initialized_ref.current = true;

    setTimeout(() => {
      if (!message_editor_ref.current) return;

      let content = "";

      const badge_html = active_badge ? build_badge_html([active_badge]) : "";
      const signature =
        preferences.signature_mode === "auto" ? signature_ref.current : null;

      if (signature) {
        content =
          get_formatted_signature(signature) +
          badge_html +
          get_aster_footer(t, preferences.show_aster_branding);
      } else {
        content =
          badge_html + get_aster_footer(t, preferences.show_aster_branding);
      }

      content = is_plain_text_ref.current
        ? with_caret_block(content)
        : with_compose_default_block(
            content,
            preferences.compose_font_size,
            preferences.compose_font_color,
          );

      const sanitized_result = sanitize_html(
        content,
        get_compose_sanitize_options(),
      );

      if (has_typed_text()) {
        append_template_after_typed_text(
          message_editor_ref.current,
          defer_compose_images(sanitized_result.html),
        );
        set_reply_message(read_editor_message(message_editor_ref.current));
        mark_signature_applied(signature);

        return;
      }

      message_editor_ref.current.innerHTML = defer_compose_images(
        sanitized_result.html,
      );
      mark_signature_applied(signature);
      initial_content_ref.current = read_editor_message(
        message_editor_ref.current,
      );
      set_reply_message(initial_content_ref.current);
      message_editor_ref.current.focus();
    }, 0);
  }, [
    is_open,
    original_email_id,
    signatures_loading,
    default_signature,
    signature_ref,
    mark_signature_applied,
    preferences_loading,
    preferences.show_aster_branding,
    preferences.signature_mode,
    preferences.compose_font_size,
    preferences.compose_font_color,
    include_badge_signature,
    active_badge,
    badges_loaded,
    get_formatted_signature,
    read_editor_message,
    mark_inlined_quote_in_draft,
    current_draft_fields,
    restore_draft_record,
    toggle_pgp,
    t,
  ]);

  const attachments_signature = useMemo(
    () => attachments_key(attachments.map((a) => a.id)),
    [attachments],
  );

  const recipients_signature = JSON.stringify(recipients);

  const has_user_content = useCallback((text: string) => {
    if (!text.trim()) return false;
    if (text === initial_content_ref.current) return false;

    return true;
  }, []);

  const save_thread_draft = useCallback(
    async (text: string) => {
      if (!target_email_id) return;
      if (is_sending_ref.current || has_sent_ref.current) return;
      if (
        !has_user_content(text) &&
        attachments.length === 0 &&
        subject_override === null &&
        last_saved_subject.current === null
      )
        return;

      has_own_save_ref.current = true;

      const draft_owner = draft_owner_ref.current;
      const draft_fields = reply_draft_fields(
        current_draft_fields(),
        scheduled_time,
      );
      const missing_draft = missing_draft_ref.current;

      if (draft_save_refused(draft_owner)) return;

      if (!are_keys_ready()) {
        await wait_for_keys_ready();
      }

      if (draft_save_refused(draft_owner)) return;

      const draft_vault = get_vault_from_memory();

      if (!draft_vault) return;

      if (!has_csrf_token()) {
        await api_client.refresh_session();
        if (!has_csrf_token()) {
          show_toast(t("common.session_expired_refresh"), "error");

          return;
        }
      }

      if (has_sent_ref.current) return;

      set_draft_status("saving");

      const opened_draft = existing_draft_ref.current;
      const content: DraftContent = {
        to_recipients:
          recipients.to.length > 0 ? recipients.to : [recipient_email],
        cc_recipients: recipients.cc,
        bcc_recipients: recipients.bcc,
        subject: reply_subject,
        message: is_plain_text_mode
          ? escape_plain_text(text).replace(/\n/g, "<br>")
          : text,
        from_email: selected_sender?.email,
        attachments:
          attachments.length > 0
            ? attachments_to_draft_data(attachments)
            : undefined,
        is_plain_text: is_plain_text_mode || undefined,
        ...to_draft_send_options(expires_at, expiry_password),
        ...with_draft_kind(
          draft_fields,
          "reply",
          opened_draft?.id === draft_id_ref.current
            ? opened_draft?.draft_type
            : undefined,
        ),
      };

      const previous_save = pending_save_ref.current;

      const persist = async (): Promise<void> => {
        if (previous_save) {
          await previous_save.catch(() => undefined);
        }

        if (has_sent_ref.current) return;

        const existing_id = draft_id_ref.current;

        const settle_options = (saved_id: string) => {
          void settle_saved_draft_options({
            draft_id: saved_id,
            previous_id: missing_draft_id_ref.current,
            known: signature_option_kinds(last_saved_options.current),
            saved: signature_option_kinds(send_options_signature),
            owner: draft_owner,
          });
          missing_draft_id_ref.current = null;
          last_saved_options.current = send_options_signature;
          last_saved_fields.current = JSON.stringify(draft_fields);
        };

        const push_update = (id: string, version: number) =>
          update_draft(
            id,
            content,
            version,
            draft_vault,
            "reply",
            target_email_id,
            undefined,
            thread_token,
            draft_owner,
          );

        let is_draft_missing = false;
        let is_conflict = false;

        if (existing_id) {
          const result = await update_draft_keeping_both(
            existing_id,
            content,
            draft_version_ref.current,
            draft_vault,
            (version) => push_update(existing_id, version),
          );

          is_conflict = result.code === "CONFLICT";

          if (is_conflict) draft_id_ref.current = null;

          if (has_sent_ref.current) return;

          if (result.owner_refused) {
            set_draft_status("idle");

            return;
          }

          is_draft_missing = result.code === "NOT_FOUND";

          if (is_conflict) {
            set_draft_version(1);
          } else if (is_draft_missing) {
            missing_draft_id_ref.current = existing_id;
            missing_draft.id = existing_id;
            set_draft_id(null);
            set_draft_version(1);
          } else if (result.data && !result.error) {
            set_draft_version(result.data.version);
            last_saved_text.current = text;
            last_saved_plain.current = is_plain_text_mode;
            last_saved_from.current = selected_sender?.email;
            last_saved_recipients.current = recipients_signature;
            last_saved_attachments.current = attachments_signature;
            last_saved_subject.current = subject_override;
            settle_options(existing_id);
            set_draft_status("saved");
            set_last_saved_time(new Date());

            if (is_sending_ref.current) return;

            on_draft_saved?.({
              id: existing_id,
              version: result.data.version,
              reply_to_id: target_email_id,
              content,
            });
          } else {
            set_draft_status("error");
          }

          if (!is_draft_missing && !is_conflict) return;
        }

        const result = await create_draft(
          content,
          draft_vault,
          "reply",
          target_email_id,
          undefined,
          thread_token,
          draft_owner,
        );

        if (result.owner_refused) {
          set_draft_status("idle");

          return;
        }

        if (!result.data) {
          if (!has_sent_ref.current) set_draft_status("error");

          return;
        }

        if (missing_draft.id) {
          note_draft_replaced(missing_draft.id, result.data.id);
          missing_draft.id = null;
        }

        if (has_sent_ref.current) {
          delete_thread_draft(result.data.id, thread_token).catch((caught) =>
            ignore_error(
              "components/modals/hooks/use_reply_modal_state:late_draft",
              caught,
            ),
          );

          return;
        }

        set_draft_id(result.data.id);
        set_draft_version(result.data.version);
        if (is_conflict) announce_draft_copy();
        last_saved_text.current = text;
        last_saved_plain.current = is_plain_text_mode;
        last_saved_from.current = selected_sender?.email;
        last_saved_recipients.current = recipients_signature;
        last_saved_attachments.current = attachments_signature;
        last_saved_subject.current = subject_override;
        settle_options(result.data.id);
        set_draft_status("saved");
        set_last_saved_time(new Date());

        if (is_sending_ref.current) return;

        on_draft_saved?.({
          id: result.data.id,
          version: result.data.version,
          reply_to_id: target_email_id,
          content,
        });
      };

      const save_promise = persist();

      pending_save_ref.current = save_promise;

      try {
        await save_promise;
      } finally {
        if (Object.is(pending_save_ref.current, save_promise)) {
          pending_save_ref.current = null;
        }
      }
    },
    [
      t,
      thread_token,
      target_email_id,
      reply_subject,
      subject_override,
      recipient_email,
      selected_sender?.email,
      recipients.to,
      recipients.cc,
      recipients.bcc,
      recipients_signature,
      set_draft_id,
      set_draft_version,
      on_draft_saved,
      attachments,
      attachments_signature,
      has_user_content,
      is_plain_text_mode,
      expires_at,
      expiry_password,
      send_options_signature,
      current_draft_fields,
      scheduled_time,
    ],
  );

  save_draft_fn_ref.current = save_thread_draft;
  reply_message_ref.current = reply_message;
  has_unsaved_change_ref.current = (text) =>
    (text !== last_saved_text.current ||
      is_plain_text_mode !== last_saved_plain.current ||
      recipients_signature !== last_saved_recipients.current ||
      attachments_signature !== last_saved_attachments.current ||
      subject_override !== last_saved_subject.current ||
      send_options_signature !== last_saved_options.current ||
      draft_fields_signature !== last_saved_fields.current ||
      selected_sender?.email !== last_saved_from.current) &&
    (has_user_content(text) ||
      attachments_signature !== "" ||
      subject_override !== null ||
      last_saved_subject.current !== null) &&
    !!original_email_id;

  useEffect(() => {
    const handle_flush_request = () => {
      if (!save_draft_timeout.current) return;
      clearTimeout(save_draft_timeout.current);
      save_draft_timeout.current = null;
      void save_draft_fn_ref.current(reply_message_ref.current);
    };

    window.addEventListener(MAIL_EVENTS.FLUSH_DRAFTS, handle_flush_request);

    return () =>
      window.removeEventListener(
        MAIL_EVENTS.FLUSH_DRAFTS,
        handle_flush_request,
      );
  }, []);

  useEffect(() => {
    if (prev_is_open_ref.current && !is_open) {
      if (save_draft_timeout.current) {
        clearTimeout(save_draft_timeout.current);
        save_draft_timeout.current = null;
      }
      if (!is_sending_ref.current && !has_sent_ref.current) {
        const current_text = reply_message_ref.current;

        if (has_unsaved_change_ref.current(current_text)) {
          save_draft_fn_ref.current(current_text);
        }
      }
    }
    prev_is_open_ref.current = is_open;
  }, [is_open]);

  useEffect(() => {
    if (!is_open || !original_email_id) return;
    if (
      !has_user_content(reply_message) &&
      attachments_signature === "" &&
      subject_override === null &&
      last_saved_subject.current === null
    )
      return;
    if (
      reply_message === last_saved_text.current &&
      is_plain_text_mode === last_saved_plain.current &&
      recipients_signature === last_saved_recipients.current &&
      attachments_signature === last_saved_attachments.current &&
      subject_override === last_saved_subject.current &&
      send_options_signature === last_saved_options.current &&
      draft_fields_signature === last_saved_fields.current &&
      selected_sender?.email === last_saved_from.current
    )
      return;

    if (save_draft_timeout.current) {
      clearTimeout(save_draft_timeout.current);
    }

    save_draft_timeout.current = window.setTimeout(() => {
      save_thread_draft(reply_message);
    }, 1500);

    return () => {
      if (save_draft_timeout.current) {
        clearTimeout(save_draft_timeout.current);
      }
    };
  }, [
    is_open,
    original_email_id,
    reply_message,
    save_thread_draft,
    recipients_signature,
    selected_sender?.email,
    has_user_content,
    attachments_signature,
    is_plain_text_mode,
    subject_override,
    send_options_signature,
    draft_fields_signature,
  ]);

  useEffect(() => {
    return () => {
      if (save_draft_timeout.current) {
        clearTimeout(save_draft_timeout.current);
      }
      const text = reply_message_ref.current;

      if (
        !prev_is_open_ref.current ||
        (!content_initialized_ref.current && !body_edited_ref.current) ||
        is_sending_ref.current ||
        has_sent_ref.current ||
        !has_unsaved_change_ref.current(text)
      ) {
        return;
      }
      save_draft_fn_ref.current(text).catch((caught) =>
        ignore_error(
          "components/modals/hooks/use_reply_modal_state:save_on_unmount",
          caught,
        ),
      );
    };
  }, []);

  const exec_format_command = useCallback(
    (command: string) => {
      editor.exec_format(command);
    },
    [editor],
  );

  return {
    t,
    reduce_motion,
    user,
    vault,
    preferences,
    sender_options,
    selected_sender,
    set_selected_sender: select_sender,
    ghost_mode,
    preferred_sender_id,
    subject_value: edited_subject ?? default_subject,
    set_edited_subject,
    reset_subject,
    is_editing_subject,
    set_is_editing_subject,
    subject_override,
    reply_subject,
    recipients,
    dispatch_recipients,
    inputs,
    set_inputs,
    show_cc,
    set_show_cc,
    show_bcc,
    set_show_bcc,
    contacts,
    reply_message,
    set_reply_message,
    is_sending,
    set_is_sending,
    error_message,
    set_error_message,
    is_minimized,
    set_is_minimized,
    is_expanded,
    set_is_expanded,
    attachments,
    set_attachments,
    attachment_error,
    set_attachment_error,
    show_quoted,
    set_show_quoted,
    include_quoted,
    set_include_quoted,
    quote_inlined,
    original_body,
    quote_unavailable,
    quote_withheld,
    quote_needs_confirmation,
    confirm_quote,
    is_quote_send_blocked,
    inline_quoted_text,
    draft_id,
    set_draft_id,
    set_draft_version,
    expires_at,
    set_expires_at: choose_expires_at,
    expiry_password,
    set_expiry_password: choose_expiry_password,
    current_draft_fields,
    carried_fields,
    choose_public_key,
    pgp_override,
    toggle_pgp,
    clear_unresolved,
    scheduled_time,
    set_scheduled_time,
    is_scheduling,
    set_is_scheduling,
    draft_status,
    last_saved_time,
    show_delete_confirm,
    set_show_delete_confirm,
    is_plain_text_mode,
    set_is_plain_text_mode,
    show_from_mismatch,
    set_show_from_mismatch,
    send_after_sender_switch,
    set_send_after_sender_switch,
    from_mismatch_ack_ref,
    sender_manually_selected_ref,
    sender_loading,
    sender_resolution_ready,
    expected_sender_email,
    pending_send_kind_ref,
    handle_send_ref,
    handle_scheduled_send_ref,
    message_editor_ref,
    file_input_ref,
    attachments_scroll_ref,
    pending_thread_token_ref,
    optimistic_id_ref,
    save_draft_timeout,
    save_thread_draft,
    last_saved_text,
    is_sending_ref,
    has_sent_ref,
    draft_id_ref,
    missing_draft_id_ref,
    last_saved_options,
    pending_save_ref,
    send_lock_started_at_ref,
    last_send_time_ref,
    files_drop_ref,
    editor,
    active_formats,
    handle_drag_start,
    get_position_style,
    is_mac,
    handle_set_preferred,
    own_addresses,
    commit_pending_recipient_inputs,
    is_mobile,
    build_quoted_content,
    await_quote_images,
    exec_format_command,
  };
}
