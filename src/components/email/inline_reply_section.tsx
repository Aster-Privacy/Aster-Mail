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
import type { DecryptedThreadMessage } from "@/types/thread";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback, useEffect, useRef, forwardRef } from "react";
import { flushSync } from "react-dom";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";

import { StatusAlert } from "@/components/ui/status_alert";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import EmojiPicker from "@/components/compose/emoji_picker";
import {
  send_reply,
  cancel_mail_action,
  send_mail_now,
  type OriginalEmail,
} from "@/services/mail_actions";
import { use_auth } from "@/contexts/auth_context";
import { block_if_sending_limited } from "@/services/sending_state";
import {
  draft_save_refused,
  refuse_send_for_owner,
} from "@/services/compose_owner";
import { use_send_owner_snapshot } from "@/hooks/use_send_owner_snapshot";
import { use_preferences } from "@/contexts/preferences_context";
import {
  build_send_fingerprint,
  forget_send,
  is_duplicate_send,
  record_send,
} from "@/components/compose/send_lock";
import { use_i18n } from "@/lib/i18n/context";
import { use_signatures } from "@/contexts/signatures_context";
import { show_email_sent_toast } from "@/components/toast/email_sent_toast";
import { emit_thread_reply_sent } from "@/hooks/mail_events";
import {
  add_pending_thread_reply,
  remove_pending_thread_reply,
  settle_pending_thread_reply,
} from "@/hooks/pending_thread_replies";
import { use_should_reduce_motion } from "@/provider";
import {
  create_draft,
  update_draft,
  delete_draft,
  type DraftContent,
  type DraftType,
} from "@/services/api/multi_drafts";
import {
  announce_draft_copy,
  update_draft_keeping_both,
} from "@/services/draft_copy";
import {
  compose_options_from_draft,
  draft_option_kinds,
  draft_schedule_time,
  has_expiry_passed,
  read_draft_send_options,
  to_draft_send_options,
  unresolved_draft_options,
} from "@/services/draft_send_options";
import { with_draft_kind } from "@/services/draft_kind";
import { restore_draft_attachments } from "@/components/compose/restore_draft_attachments";
import {
  forget_draft_options,
  open_draft_options,
  settle_saved_draft_options,
} from "@/services/draft_options_record";
import {
  clear_confirmed_entries,
  confirm_missing_draft_options,
  needs_draft_options_check,
  with_agreed_options,
  type AgreedDraftOptions,
} from "@/services/draft_options_consent";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import { build_reply_subject } from "@/lib/reply_subject";
import { resolve_reply_prefix } from "@/lib/reply_defaults";
import { get_aster_footer } from "@/components/compose/compose_shared";
import { build_badge_html } from "@/components/compose/compose_draft_helpers";
import { use_carried_draft_fields } from "@/components/compose/use_carried_draft_fields";
import { fetch_my_badges, type Badge } from "@/services/api/user";
import { use_my_badge_prefs } from "@/stores/my_badge_prefs_store";
import { ButtonSpinner } from "@/components/ui/spinner";
import { ignore_error } from "@/lib/ignore_error";
import { is_composing } from "@/utils/ime";
import { get_undo_send_delay_ms } from "@/services/send_queue";
import { with_caret_block } from "@/lib/signature_html";
import { show_toast } from "@/components/toast/simple_toast";
import { plan_reply_cancel } from "@/components/email/reply_cancel_outcome";
import { play_iconic_sound } from "@/services/iconic_sounds";
import { safe_sender_name } from "@/lib/sender_trust_store";
import { use_compose_spellcheck } from "@/hooks/use_compose_spellcheck";
import { is_unconfirmed_draft } from "@/services/draft_origin";
import { DraftOriginNotice } from "@/components/compose/draft_origin_notice";

type SendState = "idle" | "queued" | "sending" | "sent" | "error";

interface InlineReplySectionProps {
  email_id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  body: string;
  timestamp: string;
  thread_token?: string;
  is_visible: boolean;
  on_close: () => void;
  on_reply_sent: (message: DecryptedThreadMessage) => void;
  on_sending_start?: (message: DecryptedThreadMessage) => void;
  on_sending_end?: () => void;
  on_draft_saved?: (draft: {
    id: string;
    version: number;
    reply_to_id?: string;
    content: DraftContent;
  }) => void;
  existing_draft?: {
    id: string;
    version: number;
    reply_to_id?: string;
    draft_type?: DraftType;
    content: DraftContent;
  } | null;
}

export const InlineReplySection = forwardRef<
  HTMLDivElement,
  InlineReplySectionProps
>(function InlineReplySection(
  {
    email_id,
    sender_name: claimed_sender_name,
    sender_email,
    subject,
    body,
    timestamp,
    thread_token,
    is_visible,
    on_close,
    on_reply_sent,
    on_sending_start,
    on_sending_end,
    on_draft_saved,
    existing_draft,
  },
  ref,
) {
  const { t } = use_i18n();
  const spellcheck = use_compose_spellcheck();
  const { user } = use_auth();
  const send_owner = use_send_owner_snapshot(user?.id, is_visible);
  const draft_owner_ref = useRef<string | null>(null);
  const visible_send_owner = send_owner();

  if (is_visible && visible_send_owner) {
    draft_owner_ref.current = visible_send_owner;
  }
  const { preferences } = use_preferences();
  const { default_signature, get_formatted_signature } = use_signatures();
  const reduce_motion = use_should_reduce_motion();
  const sender_name =
    safe_sender_name(claimed_sender_name, sender_email) || sender_email;

  const matching_draft =
    existing_draft &&
    (!existing_draft.reply_to_id || existing_draft.reply_to_id === email_id)
      ? existing_draft
      : null;

  const [reply_text, set_reply_text] = useState(
    matching_draft?.content.message ?? "",
  );
  const [show_emoji_picker, set_show_emoji_picker] = useState(false);
  const emoji_anchor_ref = useRef<HTMLDivElement>(null);
  const [send_state, set_send_state] = useState<SendState>("idle");
  const [error_message, set_error_message] = useState<string | null>(null);
  const [queued_id, set_queued_id] = useState<string | null>(null);
  const [countdown, set_countdown] = useState(0);
  const [draft_id, set_draft_id] = useState<string | null>(
    matching_draft?.id ?? null,
  );
  const [draft_version, set_draft_version] = useState<number>(
    matching_draft?.version ?? 1,
  );
  const draft_id_ref = useRef(draft_id);
  const textarea_ref = useRef<HTMLTextAreaElement>(null);
  const save_draft_timeout = useRef<number | null>(null);
  const last_saved_text = useRef<string>(matching_draft?.content.message ?? "");
  const is_sending_ref = useRef(false);
  const options_check_pending_ref = useRef(false);
  const is_changed_rerun_ref = useRef(false);
  const agreed_options_ref = useRef<AgreedDraftOptions | null>(null);
  const handle_send_ref = useRef<() => Promise<void>>(async () => {});
  const open_token_ref = useRef(0);
  const missing_draft_id_ref = useRef<string | null>(null);
  const opened_options_key_ref = useRef<string | null>(null);
  const {
    fields: carried_fields,
    current: current_draft_fields,
    restore: restore_draft_fields,
    clear_unresolved,
  } = use_carried_draft_fields(matching_draft?.content);
  const adopted_draft_ref = useRef(matching_draft);
  const carried_attachments_ref = useRef(matching_draft?.content.attachments);
  const carried_fields_key_ref = useRef<string | null>(null);
  const last_send_time_ref = useRef<number>(0);
  const reply_text_ref = useRef(reply_text);
  const save_draft_fn_ref = useRef<(text: string) => Promise<void>>(
    async () => {},
  );
  const prev_visible_ref = useRef(false);
  const has_sent_ref = useRef(false);
  const thread_token_ref = useRef(thread_token);
  const [badges, set_badges] = useState<Badge[]>([]);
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
          "components/email/inline_reply_section:fetch_my_badges",
          caught,
        ),
      );
  }, []);

  const undo_delay_ms = get_undo_send_delay_ms(
    preferences.undo_send_enabled ?? true,
    preferences.undo_send_seconds,
    preferences.undo_send_period,
  );
  const undo_seconds = undo_delay_ms / 1000;

  useEffect(() => {
    if (!matching_draft) return;
    if (draft_id === matching_draft.id) {
      if (
        matching_draft.version > draft_version &&
        (matching_draft.content.message ?? "") === last_saved_text.current
      ) {
        set_draft_version(matching_draft.version);
      }

      return;
    }
    if (draft_id) return;

    const typed = reply_text_ref.current;

    if (typed.trim() && typed !== last_saved_text.current) return;

    draft_id_ref.current = matching_draft.id;
    set_draft_id(matching_draft.id);
    set_draft_version(matching_draft.version);
    last_saved_text.current = matching_draft.content.message ?? "";
    set_reply_text(matching_draft.content.message ?? "");
  }, [matching_draft, draft_id, draft_version]);

  useEffect(() => {
    if (!matching_draft || draft_id !== matching_draft.id) return;

    const carried_key = `${matching_draft.id}:${matching_draft.version}`;

    if (carried_fields_key_ref.current === carried_key) return;

    carried_fields_key_ref.current = carried_key;
    adopted_draft_ref.current = matching_draft;
    restore_draft_fields(matching_draft.content);
    carried_attachments_ref.current = matching_draft.content.attachments;
  }, [matching_draft, draft_id, restore_draft_fields]);

  useEffect(() => {
    if (!is_visible) {
      opened_options_key_ref.current = null;

      return;
    }
    if (!matching_draft || draft_id !== matching_draft.id) return;

    const opened_key = `${matching_draft.id}:${matching_draft.version}`;

    if (opened_options_key_ref.current === opened_key) return;

    opened_options_key_ref.current = opened_key;
    void open_draft_options(
      matching_draft.id,
      compose_options_from_draft(matching_draft.content),
      draft_owner_ref.current,
    );
  }, [is_visible, matching_draft, draft_id]);

  useEffect(() => {
    if (!is_visible) {
      is_sending_ref.current = false;
      set_send_state("idle");
      set_error_message(null);
      set_queued_id(null);
      set_countdown(0);
    } else {
      setTimeout(() => {
        textarea_ref.current?.focus();
      }, 100);
    }
  }, [is_visible]);

  useEffect(
    () => () => {
      open_token_ref.current += 1;
    },
    [is_visible, email_id],
  );

  const save_thread_draft = useCallback(
    async (text: string) => {
      if (!thread_token || !text.trim()) return;
      if (has_sent_ref.current) return;

      const draft_owner = draft_owner_ref.current;

      if (draft_save_refused(draft_owner)) return;

      const vault = get_vault_from_memory();

      if (!vault) return;

      const content: DraftContent = {
        to_recipients: [sender_email],
        cc_recipients: [],
        bcc_recipients: [],
        subject: build_reply_subject(
          subject,
          resolve_reply_prefix(t("mail.reply_subject_prefix")),
        ),
        message: text,
        ...to_draft_send_options(
          adopted_draft_ref.current?.content.message_expires_at,
          adopted_draft_ref.current?.content.message_password,
        ),
        ...(carried_attachments_ref.current?.length
          ? { attachments: carried_attachments_ref.current }
          : {}),
        ...with_draft_kind(
          current_draft_fields(),
          "reply",
          adopted_draft_ref.current?.draft_type,
        ),
      };

      let is_draft_missing = false;
      let is_conflict = false;

      if (draft_id) {
        const result = await update_draft_keeping_both(
          draft_id,
          content,
          draft_version,
          vault,
          (version) =>
            update_draft(
              draft_id,
              content,
              version,
              vault,
              "reply",
              email_id,
              undefined,
              thread_token,
              draft_owner,
            ),
        );

        if (result.owner_refused) return;

        is_draft_missing = result.code === "NOT_FOUND";
        is_conflict = result.code === "CONFLICT";

        if (is_conflict) {
          draft_id_ref.current = null;
        } else if (is_draft_missing) {
          missing_draft_id_ref.current = draft_id;
          draft_id_ref.current = null;
          set_draft_id(null);
          set_draft_version(1);
        } else if (result.data) {
          set_draft_version(result.data.version);

          if (!result.error) {
            last_saved_text.current = text;
            on_draft_saved?.({
              id: draft_id,
              version: result.data.version,
              reply_to_id: email_id,
              content,
            });
          }
        }
      }

      if (!draft_id || is_draft_missing || is_conflict) {
        const result = await create_draft(
          content,
          vault,
          "reply",
          email_id,
          undefined,
          thread_token,
          draft_owner,
        );

        if (result.data) {
          if (has_sent_ref.current) {
            delete_draft(result.data.id).catch((caught) =>
              ignore_error("components/email/inline_reply_section", caught),
            );

            return;
          }

          const saved_options = draft_option_kinds(content);

          void settle_saved_draft_options({
            draft_id: result.data.id,
            previous_id: missing_draft_id_ref.current,
            known: saved_options,
            saved: saved_options,
            owner: draft_owner,
          });
          missing_draft_id_ref.current = null;
          draft_id_ref.current = result.data.id;
          set_draft_id(result.data.id);
          set_draft_version(result.data.version);
          last_saved_text.current = text;
          if (is_conflict) announce_draft_copy();
          on_draft_saved?.({
            id: result.data.id,
            version: result.data.version,
            reply_to_id: email_id,
            content,
          });
        }
      }
    },
    [
      thread_token,
      sender_email,
      subject,
      email_id,
      current_draft_fields,
      draft_id,
      draft_version,
      on_draft_saved,
      t,
    ],
  );

  save_draft_fn_ref.current = save_thread_draft;
  reply_text_ref.current = reply_text;
  thread_token_ref.current = thread_token;

  useEffect(() => {
    if (prev_visible_ref.current && !is_visible) {
      if (save_draft_timeout.current) {
        clearTimeout(save_draft_timeout.current);
        save_draft_timeout.current = null;
      }
      if (!is_sending_ref.current && !has_sent_ref.current) {
        const current_text = reply_text_ref.current;

        if (
          current_text !== last_saved_text.current &&
          current_text.trim() &&
          thread_token
        ) {
          save_draft_fn_ref.current(current_text);
        }
      }
      has_sent_ref.current = false;
    }
    prev_visible_ref.current = is_visible;
  }, [is_visible, thread_token]);

  useEffect(() => {
    if (!is_visible || !thread_token || !reply_text.trim()) return;
    if (reply_text === last_saved_text.current) return;

    if (save_draft_timeout.current) {
      clearTimeout(save_draft_timeout.current);
    }

    save_draft_timeout.current = window.setTimeout(() => {
      save_thread_draft(reply_text);
    }, 1500);

    return () => {
      if (save_draft_timeout.current) {
        clearTimeout(save_draft_timeout.current);
      }
    };
  }, [is_visible, thread_token, reply_text, save_thread_draft]);

  useEffect(() => {
    return () => {
      if (save_draft_timeout.current) {
        clearTimeout(save_draft_timeout.current);
      }

      const current_text = reply_text_ref.current;

      if (
        prev_visible_ref.current &&
        !is_sending_ref.current &&
        current_text !== last_saved_text.current &&
        current_text.trim() &&
        thread_token_ref.current
      ) {
        void save_draft_fn_ref.current(current_text);
      }
    };
  }, []);

  useEffect(() => {
    if (send_state !== "queued") return;

    const timer = setInterval(() => {
      set_countdown((prev) => {
        if (prev <= 1) {
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [send_state]);

  const get_signature = useCallback((): string => {
    if (!user || preferences.signature_mode === "disabled") {
      return "";
    }

    if (preferences.signature_mode === "auto" && default_signature) {
      return with_caret_block(get_formatted_signature(default_signature));
    }

    return "";
  }, [
    user,
    preferences.signature_mode,
    default_signature,
    get_formatted_signature,
  ]);

  const handle_send_reply = useCallback(async () => {
    if (is_sending_ref.current || options_check_pending_ref.current) return;
    if (!reply_text.trim() || send_state !== "idle") return;

    let now = Date.now();

    if (now - last_send_time_ref.current < 2000) return;

    if (block_if_sending_limited()) return;

    const owner_refusal = refuse_send_for_owner(send_owner());

    if (owner_refusal) {
      show_toast(owner_refusal, "info");

      return;
    }

    const draft_options = read_draft_send_options(
      adopted_draft_ref.current?.content ?? {},
    );

    if (draft_options.message_expires_at || draft_options.message_password) {
      set_error_message(t("common.quick_reply_options_unsupported"));

      return;
    }

    const stored_schedule_time = draft_schedule_time(current_draft_fields());

    if (stored_schedule_time && !has_expiry_passed(stored_schedule_time)) {
      set_error_message(t("common.quick_reply_schedule_unsupported"));

      return;
    }

    const recorded_draft_id =
      draft_id_ref.current ?? missing_draft_id_ref.current;

    const unresolved = unresolved_draft_options(current_draft_fields());

    const is_unconfirmed = is_unconfirmed_draft(current_draft_fields());

    const options_check = (recorded_draft_id ||
      unresolved.length > 0 ||
      is_unconfirmed) && {
      draft_id: recorded_draft_id ?? "",
      expires_at: undefined,
      expiry_password: undefined,
      known: recorded_draft_id
        ? with_agreed_options(
            undefined,
            recorded_draft_id,
            agreed_options_ref.current,
          )
        : undefined,
      owner: send_owner(),
      unresolved,
      ...(is_unconfirmed
        ? {
            unconfirmed_origin: {
              from: user?.email,
              to: [sender_email],
              cc: [],
              bcc: [],
              files: (carried_attachments_ref.current ?? []).map(
                (attachment) => attachment.name,
              ),
            },
          }
        : {}),
    };

    if (options_check && needs_draft_options_check(options_check)) {
      const open_token = open_token_ref.current;
      let agreed: AgreedDraftOptions | null = null;

      options_check_pending_ref.current = true;

      try {
        if (
          !(await confirm_missing_draft_options({
            ...options_check,
            on_checking: (is_checking) =>
              set_send_state(is_checking ? "sending" : "idle"),
            on_agreed: (kinds) => {
              agreed = { draft_id: options_check.draft_id, kinds };
            },
          }))
        ) {
          return;
        }
      } finally {
        options_check_pending_ref.current = false;
      }

      if (open_token_ref.current !== open_token) return;

      const late_owner_refusal = refuse_send_for_owner(options_check.owner);

      if (late_owner_refusal) {
        show_toast(late_owner_refusal, "info");

        return;
      }

      clear_confirmed_entries(options_check, clear_unresolved);
      flushSync(() => set_send_state("idle"));

      if (
        reply_text_ref.current !== reply_text ||
        unresolved_draft_options(current_draft_fields()).length > 0
      ) {
        if (is_changed_rerun_ref.current) {
          show_toast(t("common.message_changed_before_send"), "info");

          return;
        }

        is_changed_rerun_ref.current = true;
        agreed_options_ref.current = agreed;

        try {
          await handle_send_ref.current();
        } finally {
          is_changed_rerun_ref.current = false;
          agreed_options_ref.current = null;
        }

        return;
      }

      now = Date.now();
    }

    const send_fingerprint = build_send_fingerprint(
      [sender_email],
      subject,
      reply_text,
    );

    if (is_duplicate_send(send_fingerprint, now)) {
      set_error_message(t("common.duplicate_send_blocked"));

      return;
    }

    is_sending_ref.current = true;
    has_sent_ref.current = true;

    const sent_draft_id = draft_id_ref.current;
    const sent_missing_id = missing_draft_id_ref.current;

    if (save_draft_timeout.current) {
      clearTimeout(save_draft_timeout.current);
      save_draft_timeout.current = null;
    }
    last_send_time_ref.current = now;
    record_send(send_fingerprint, now);
    set_error_message(null);
    set_send_state("queued");
    set_countdown(undo_seconds);

    const sending_message: DecryptedThreadMessage = {
      id: `sending_${Date.now()}`,
      item_type: "sent",
      sender_name: user?.display_name || user?.email || t("common.me"),
      sender_email: user?.email || "",
      subject: build_reply_subject(
        subject,
        resolve_reply_prefix(t("mail.reply_subject_prefix")),
      ),
      body: reply_text.trim(),
      timestamp: new Date().toISOString(),
      is_read: true,
      is_starred: false,
      is_deleted: false,
      is_external: false,
      is_sending: true,
      to_recipients: [{ name: sender_name, email: sender_email }],
    };

    on_sending_start?.(sending_message);

    const pending_reply_id = sending_message.id;

    if (thread_token) add_pending_thread_reply(thread_token, pending_reply_id);

    const original: OriginalEmail = {
      sender_email: sender_email,
      sender_name: sender_name,
      subject: subject,
      body: body,
      timestamp: timestamp,
    };

    const badge_html = active_badge ? build_badge_html([active_badge]) : "";
    const message_with_signature =
      reply_text.trim() +
      get_signature() +
      badge_html +
      get_aster_footer(t, preferences.show_aster_branding);

    const { attachments, unstripped } = restore_draft_attachments(
      carried_attachments_ref.current ?? [],
      preferences.strip_exif_on_compose,
    );

    if (unstripped.length > 0) {
      show_toast(
        t("common.metadata_not_removed", { names: unstripped.join(", ") }),
        "warning",
        5000,
      );
    }

    const result = await send_reply(
      {
        original,
        message: message_with_signature,
        thread_token,
        original_email_id: email_id,
        ...(attachments.length > 0 ? { attachments } : {}),
        ...(current_draft_fields().draft_options?.force_pgp
          ? { force_pgp: true as const }
          : {}),
        require_encryption: preferences.require_encryption === true,
        owner_account_id: send_owner(),
      },
      {
        on_complete: (sent_id?: string) => {
          is_sending_ref.current = false;
          restore_draft_fields(null);
          adopted_draft_ref.current = null;
          carried_attachments_ref.current = undefined;
          set_send_state("sent");
          on_sending_end?.();
          settle_pending_thread_reply(pending_reply_id);
          show_email_sent_toast(
            t("common.email_sent"),
            undo_seconds > 0,
            sent_id,
          );

          if (thread_token) {
            emit_thread_reply_sent({
              thread_token,
              original_email_id: email_id,
              sent_id,
            });
          }

          const new_message: DecryptedThreadMessage = {
            id: `temp_${Date.now()}`,
            item_type: "sent",
            sender_name: user?.display_name || user?.email || t("common.me"),
            sender_email: user?.email || "",
            subject: build_reply_subject(
              subject,
              resolve_reply_prefix(t("mail.reply_subject_prefix")),
            ),
            body: reply_text.trim(),
            timestamp: new Date().toISOString(),
            is_read: true,
            is_starred: false,
            is_deleted: false,
            is_external: false,
            to_recipients: [{ name: sender_name, email: sender_email }],
          };

          on_reply_sent(new_message);

          setTimeout(() => {
            set_reply_text("");
            on_close();
          }, 500);
        },
        on_cancel: () => {
          is_sending_ref.current = false;
          has_sent_ref.current = false;
          set_send_state("idle");
          forget_send(send_fingerprint);
          set_queued_id(null);
          remove_pending_thread_reply(pending_reply_id);
          on_sending_end?.();
        },
        on_error: (error) => {
          is_sending_ref.current = false;
          has_sent_ref.current = false;
          set_send_state("error");
          forget_send(send_fingerprint);
          set_error_message(error);
          remove_pending_thread_reply(pending_reply_id);
          on_sending_end?.();
        },
      },
      undo_seconds * 1000,
    );

    if (result.success && result.queued_id) {
      set_queued_id(result.queued_id);
      if (undo_seconds > 0) play_iconic_sound("send");
      missing_draft_id_ref.current = null;

      if (sent_missing_id) void forget_draft_options(sent_missing_id);

      if (sent_draft_id) {
        if (draft_id_ref.current === sent_draft_id) {
          draft_id_ref.current = null;
          set_draft_id(null);
          set_draft_version(1);
          last_saved_text.current = "";
        }

        delete_draft(sent_draft_id).catch((caught) =>
          ignore_error("components/email/inline_reply_section", caught),
        );
      }
    } else if (!result.success) {
      is_sending_ref.current = false;
      has_sent_ref.current = false;
      set_send_state("error");
      forget_send(send_fingerprint);
      set_error_message(result.error || t("common.failed_to_send_reply"));
      remove_pending_thread_reply(pending_reply_id);
      on_sending_end?.();
    }
  }, [
    reply_text,
    send_state,
    sender_email,
    sender_name,
    subject,
    body,
    timestamp,
    thread_token,
    email_id,
    undo_seconds,
    get_signature,
    preferences.show_aster_branding,
    active_badge,
    user,
    on_reply_sent,
    on_close,
    on_sending_start,
    on_sending_end,
    send_owner,
    current_draft_fields,
    restore_draft_fields,
    clear_unresolved,
    t,
  ]);

  handle_send_ref.current = handle_send_reply;

  const handle_undo = useCallback(async () => {
    if (!queued_id) return;
    const plan = plan_reply_cancel(await cancel_mail_action(queued_id));

    if (plan.toast_key) show_toast(t(plan.toast_key), "error");

    if (plan.is_sent) {
      set_send_state("sent");
      set_queued_id(null);
      set_countdown(0);

      return;
    }

    if (plan.toast_key) return;

    play_iconic_sound("undo_send");
    set_send_state("idle");
    set_queued_id(null);
    set_countdown(0);
  }, [queued_id, t]);

  const handle_send_now = useCallback(() => {
    if (!queued_id) return;
    send_mail_now(queued_id);
    set_send_state("sending");
  }, [queued_id]);

  const handle_emoji_select = (emoji: string) => {
    set_reply_text(reply_text + emoji);
    set_show_emoji_picker(false);
    textarea_ref.current?.focus();
  };

  const handle_cancel = useCallback(async () => {
    let keeps_text = false;

    if (send_state === "queued" && queued_id) {
      const plan = plan_reply_cancel(await cancel_mail_action(queued_id));

      if (plan.toast_key) show_toast(t(plan.toast_key), "error");

      if (plan.is_sent) {
        set_send_state("sent");
        set_queued_id(null);
      } else if (!plan.toast_key) {
        play_iconic_sound("undo_send");
      }

      keeps_text = plan.keeps_text;
    }
    if (!keeps_text) set_reply_text("");
    on_close();
  }, [send_state, queued_id, on_close, t]);

  const handle_key_down = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (is_composing(e)) return;

      if ((e.metaKey || e.ctrlKey) && e["key"] === "Enter") {
        e.preventDefault();
        handle_send_reply();
      }
    },
    [handle_send_reply],
  );

  const is_disabled = send_state !== "idle";

  return (
    <div ref={ref}>
      <AnimatePresence>
        {is_visible && (
          <motion.div
            animate={{ opacity: 1, height: "auto" }}
            className="mt-6 border border-edge-secondary rounded-lg overflow-hidden bg-surf-card"
            exit={{ opacity: 0, height: 0 }}
            initial={reduce_motion ? false : { opacity: 0, height: 0 }}
            transition={{ duration: reduce_motion ? 0 : 0.2 }}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-edge-secondary">
              <div className="flex items-center gap-3">
                <ProfileAvatar
                  use_domain_logo
                  email={sender_email}
                  name={sender_name}
                  size="sm"
                />
                <div>
                  <p className="text-sm font-medium text-txt-primary">
                    {t("mail.replying_to", { name: sender_name })}
                  </p>
                  <p className="text-xs text-txt-tertiary">{sender_email}</p>
                </div>
              </div>
              <Tooltip tip={t("common.close")}>
                <button
                  aria-label={t("common.close")}
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-txt-muted transition-colors hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] hover:text-txt-primary"
                  type="button"
                  onClick={handle_cancel}
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </Tooltip>
            </div>

            <div className="p-4 space-y-3">
              {is_unconfirmed_draft(carried_fields) && <DraftOriginNotice />}

              {error_message && (
                <StatusAlert tone="error">{error_message}</StatusAlert>
              )}

              {send_state === "queued" && (
                <div className="px-3 py-2 rounded-lg bg-brand">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[var(--accent-fg,#ffffff)]">
                      {`${t("mail.sending_in")} ${countdown}${t("common.seconds")}...`}
                    </p>
                    <div className="flex gap-2">
                      <button
                        className="text-sm font-medium text-[var(--accent-fg,#ffffff)] hover:underline"
                        onClick={handle_undo}
                      >
                        {t("common.undo")}
                      </button>
                      <button
                        className="text-sm font-medium text-[var(--accent-fg,#ffffff)] hover:underline"
                        onClick={handle_send_now}
                      >
                        {t("common.send_now")}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {send_state === "sent" && (
                <StatusAlert tone="success">
                  {t("mail.reply_sent_successfully")}
                </StatusAlert>
              )}

              <textarea
                ref={textarea_ref}
                className="aster_input resize-none p-3 disabled:opacity-50"
                disabled={is_disabled}
                placeholder={t("mail.write_reply")}
                rows={4}
                spellCheck={spellcheck}
                value={reply_text}
                onChange={(e) => set_reply_text(e.target.value)}
                onKeyDown={handle_key_down}
              />

              <div className="flex items-center gap-2">
                <div ref={emoji_anchor_ref} className="relative">
                  <button
                    aria-expanded={show_emoji_picker && !is_disabled}
                    aria-haspopup="dialog"
                    className="p-2 rounded-xl transition-colors enabled:hover:bg-[var(--bg-hover)] disabled:opacity-50"
                    disabled={is_disabled}
                    onClick={() =>
                      !is_disabled && set_show_emoji_picker(!show_emoji_picker)
                    }
                  >
                    😊
                  </button>
                  {show_emoji_picker && !is_disabled && (
                    <div className="absolute bottom-full start-0 z-50 mb-2">
                      <EmojiPicker
                        anchor_ref={emoji_anchor_ref}
                        on_dismiss={() => set_show_emoji_picker(false)}
                        on_select={handle_emoji_select}
                      />
                    </div>
                  )}
                </div>
                <span className="text-xs ms-auto text-txt-tertiary">
                  {reply_text.length}/1000
                </span>
              </div>

              <div className="flex gap-2 pt-1">
                <Button
                  className="flex-1"
                  disabled={!reply_text.trim() || is_disabled}
                  variant={
                    reply_text.trim() && !is_disabled ? "depth" : "secondary"
                  }
                  onClick={handle_send_reply}
                >
                  {t("mail.send")}
                  {send_state === "sending" && <ButtonSpinner />}
                </Button>
                <button
                  className="px-4 py-2.5 border border-edge-secondary rounded-xl font-medium transition-colors text-sm hover_bg text-txt-secondary"
                  onClick={handle_cancel}
                >
                  {t("common.cancel")}
                </button>
              </div>

              <p className="text-xs text-center text-txt-muted">
                {t("common.press_shortcut_to_send")}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
