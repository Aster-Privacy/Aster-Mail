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
import { useState, useEffect, useRef, useCallback } from "react";

import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import {
  draft_manager,
  type DraftData,
} from "@/services/crypto/encrypted_drafts";
import { api_client } from "@/services/api/client";
import { MAIL_EVENTS } from "@/hooks/mail_events";
import { has_csrf_token } from "@/services/api/csrf";
import {
  type Attachment,
  type DraftStatus,
  type DraftRefData,
  type RecipientsState,
  type EditDraftData,
} from "@/components/compose/compose_shared";
import { attachments_to_draft_data } from "@/components/compose/compose_draft_helpers";
import { create_inline_image_bytes_counter } from "@/lib/inline_image_bytes";
import { device_traces_erased } from "@/lib/device_erase_latch";
import { is_compose_pristine } from "@/components/compose/compose_pristine";
import {
  carried_draft_fields,
  read_draft_send_options,
  to_draft_send_options,
  type CarriedDraftFields,
} from "@/services/draft_send_options";

const AUTOSAVE_DELAY_MS = 1000;
const LOW_NETWORK_AUTOSAVE_DELAY_MS = 5000;
const HEAVY_DRAFT_AUTOSAVE_DELAY_MS = 20_000;
const HEAVY_DRAFT_ATTACHMENT_BYTES = 2 * 1024 * 1024;
const AUTOSAVE_MAX_WAIT_MS = 60_000;
const AUTOSAVE_RETRY_DELAY_MS = 15_000;
const AUTOSAVE_MAX_RETRIES = 4;

export function pick_autosave_delay(
  attachments: Attachment[],
  low_network_mode: boolean,
  inline_image_bytes = 0,
): number {
  const attachment_bytes = attachments.reduce(
    (total, att) => total + att.data.byteLength,
    0,
  );

  if (attachment_bytes + inline_image_bytes >= HEAVY_DRAFT_ATTACHMENT_BYTES) {
    return HEAVY_DRAFT_AUTOSAVE_DELAY_MS;
  }

  return low_network_mode ? LOW_NETWORK_AUTOSAVE_DELAY_MS : AUTOSAVE_DELAY_MS;
}

function build_draft_data(
  data: DraftRefData,
  attachments: DraftData["attachments"],
): DraftData {
  return {
    to_recipients: data.recipients.to,
    cc_recipients: data.recipients.cc,
    bcc_recipients: data.recipients.bcc,
    subject: data.subject,
    message: data.message,
    is_plain_text: data.is_plain_text || undefined,
    from_email: data.from_email,
    attachments,
    ...read_draft_send_options(data),
  };
}

export interface UseComposeDraftsOptions {
  recipients: RecipientsState;
  subject: string;
  message: string;
  is_plain_text?: boolean;
  from_email?: string;
  expires_at?: Date | null;
  expiry_password?: string | null;
  draft_fields?: CarriedDraftFields;
  attachments: Attachment[];
  attachments_ref: React.MutableRefObject<Attachment[]>;
  edit_draft?: EditDraftData | null;
  on_close: () => void;
  on_draft_cleared?: () => void;
  reset_form: () => void;
  is_sending_ref: React.MutableRefObject<boolean>;
  save_timer_ref: React.MutableRefObject<ReturnType<typeof setTimeout> | null>;
  draft_context_id_ref: React.MutableRefObject<string | null>;
  has_pending_attachment_reads?: () => boolean;
  is_attachment_set_loading?: () => boolean;
  flush_input?: () => void;
  take_pending_message?: () => string | null;
  get_auto_inserted_bodies?: () => string[];
}

export interface UseComposeDraftsReturn {
  draft_status: DraftStatus;
  set_draft_status: (val: DraftStatus) => void;
  last_saved_time: Date | null;
  set_last_saved_time: (val: Date | null) => void;
  auto_save_drafts: boolean;
  draft_data_ref: React.MutableRefObject<DraftRefData>;
  just_loaded_draft_ref: React.MutableRefObject<boolean>;
  user_modified_ref: React.MutableRefObject<boolean>;
  handle_delete_draft: () => Promise<void>;
  handle_close: () => void;
  show_discard_confirm: boolean;
  confirm_discard_close: () => void;
  cancel_discard_close: () => void;
}

export function use_compose_drafts({
  recipients,
  subject,
  message,
  is_plain_text = false,
  from_email,
  expires_at,
  expiry_password,
  draft_fields,
  attachments,
  attachments_ref,
  edit_draft,
  on_close,
  on_draft_cleared,
  reset_form,
  is_sending_ref,
  save_timer_ref,
  draft_context_id_ref,
  has_pending_attachment_reads,
  is_attachment_set_loading,
  flush_input,
  take_pending_message,
  get_auto_inserted_bodies,
}: UseComposeDraftsOptions): UseComposeDraftsReturn {
  const { vault } = use_auth();
  const { preferences } = use_preferences();

  const auto_save_drafts = preferences.auto_save_drafts;
  const is_attachment_set_loading_ref = useRef(is_attachment_set_loading);

  is_attachment_set_loading_ref.current = is_attachment_set_loading;
  const { t } = use_i18n();
  const [draft_status, set_draft_status] = useState<DraftStatus>("idle");
  const [last_saved_time, set_last_saved_time] = useState<Date | null>(null);
  const { message_expires_at, message_password } = to_draft_send_options(
    expires_at,
    expiry_password,
  );
  const draft_data_ref = useRef<DraftRefData>({
    recipients,
    subject,
    message,
    is_plain_text,
    from_email,
    message_expires_at,
    message_password,
    ...carried_draft_fields(draft_fields),
  });
  const just_loaded_draft_ref = useRef(false);
  const user_modified_ref = useRef(false);
  const save_failure_notified_ref = useRef(false);
  const unsaved_since_ref = useRef<number | null>(null);
  const t_ref = useRef(t);
  const count_inline_image_bytes_ref = useRef(
    create_inline_image_bytes_counter(),
  );
  const get_auto_inserted_bodies_ref = useRef(get_auto_inserted_bodies);
  const pristine_delete_ref = useRef<Promise<void> | null>(null);

  get_auto_inserted_bodies_ref.current = get_auto_inserted_bodies;

  const draft_has_content = useCallback(
    (data: DraftRefData, attachment_count: number): boolean =>
      !is_compose_pristine({
        recipients: data.recipients,
        subject: data.subject,
        attachment_count,
        message: data.message,
        auto_inserted_bodies: get_auto_inserted_bodies_ref.current?.() ?? [],
      }),
    [],
  );

  const discard_pristine_draft = useCallback((context_id: string) => {
    if (pristine_delete_ref.current) return;

    pristine_delete_ref.current = (async () => {
      try {
        await draft_manager.await_pending_save(context_id);
        const deleted = await draft_manager.delete_draft(context_id);

        if (deleted && draft_context_id_ref.current === context_id) {
          set_draft_status("idle");
          set_last_saved_time(null);
        }
      } catch {
        return;
      } finally {
        draft_manager.revive_context(context_id);
        pristine_delete_ref.current = null;
      }
    })();
  }, []);

  useEffect(() => {
    t_ref.current = t;
  }, [t]);

  useEffect(() => {
    draft_data_ref.current = {
      recipients,
      subject,
      message,
      is_plain_text,
      from_email,
      message_expires_at,
      message_password,
      ...carried_draft_fields(draft_fields),
    };
  }, [
    recipients,
    subject,
    message,
    is_plain_text,
    from_email,
    message_expires_at,
    message_password,
    draft_fields,
  ]);

  useEffect(() => {
    if (!auto_save_drafts || !vault || !draft_context_id_ref.current) return;

    if (just_loaded_draft_ref.current) {
      just_loaded_draft_ref.current = false;

      return;
    }

    const has_content = draft_has_content(
      { recipients, subject, message, is_plain_text, from_email },
      attachments.length,
    );

    if (!has_content) {
      set_draft_status("idle");
      if (save_timer_ref.current) {
        clearTimeout(save_timer_ref.current);
        save_timer_ref.current = null;
      }
      unsaved_since_ref.current = null;

      const pristine_context_id = draft_context_id_ref.current;

      if (
        user_modified_ref.current &&
        draft_manager.get_draft_id(pristine_context_id)
      ) {
        save_timer_ref.current = setTimeout(() => {
          save_timer_ref.current = null;
          if (draft_context_id_ref.current !== pristine_context_id) return;
          if (
            draft_has_content(
              draft_data_ref.current,
              attachments_ref.current.length,
            )
          ) {
            return;
          }
          discard_pristine_draft(pristine_context_id);
        }, AUTOSAVE_DELAY_MS);
      }

      return;
    }

    user_modified_ref.current = true;
    set_draft_status((current) => (current === "saving" ? current : "saving"));

    const now = Date.now();
    const unsaved_since =
      save_timer_ref.current && unsaved_since_ref.current !== null
        ? unsaved_since_ref.current
        : now;

    unsaved_since_ref.current = unsaved_since;

    if (save_timer_ref.current) {
      clearTimeout(save_timer_ref.current);
    }

    const context_id = draft_context_id_ref.current;
    const autosave_delay = pick_autosave_delay(
      attachments,
      preferences.low_network_mode,
      count_inline_image_bytes_ref.current(message),
    );

    const max_wait_left = unsaved_since + AUTOSAVE_MAX_WAIT_MS - now;

    const run_save = async (attempt: number): Promise<void> => {
      save_timer_ref.current = null;
      unsaved_since_ref.current = null;

      if (pristine_delete_ref.current) {
        await pristine_delete_ref.current;
      }

      if (is_sending_ref.current || !context_id) {
        return;
      }

      if (is_attachment_set_loading_ref.current?.()) {
        save_timer_ref.current = setTimeout(() => {
          void run_save(attempt);
        }, autosave_delay);

        return;
      }

      if (!draft_has_content(draft_data_ref.current, attachments.length)) {
        return;
      }

      const data = draft_data_ref.current;
      const att_data =
        attachments.length > 0
          ? attachments_to_draft_data(attachments)
          : undefined;
      const draft_data = build_draft_data(data, att_data);

      let saved = false;
      let held = false;

      try {
        if (!has_csrf_token()) {
          await api_client.refresh_session();
        }

        const result = await draft_manager.save_draft(
          context_id,
          draft_data,
          vault,
        );

        saved = result.success;
        held = result.held === true;
      } catch {
        saved = false;
      }

      if (held) {
        if (draft_context_id_ref.current === context_id) {
          set_draft_status("idle");
        }
        if (!save_failure_notified_ref.current) {
          save_failure_notified_ref.current = true;
          show_toast(t_ref.current("common.draft_held_for_account"), "info");
        }

        return;
      }

      if (saved) {
        save_failure_notified_ref.current = false;
        if (draft_context_id_ref.current === context_id) {
          set_draft_status("saved");
          set_last_saved_time(new Date());
        }

        return;
      }

      const live_context = draft_manager.get_context(context_id);

      if (
        draft_context_id_ref.current !== context_id ||
        !live_context ||
        live_context.is_deleted
      ) {
        set_draft_status("idle");

        return;
      }

      set_draft_status("error");

      if (!save_failure_notified_ref.current) {
        save_failure_notified_ref.current = true;
        show_toast(t_ref.current("common.save_failed"), "error");
      }

      if (attempt < AUTOSAVE_MAX_RETRIES && !save_timer_ref.current) {
        save_timer_ref.current = setTimeout(() => {
          void run_save(attempt + 1);
        }, AUTOSAVE_RETRY_DELAY_MS);
      }
    };

    save_timer_ref.current = setTimeout(
      () => {
        void run_save(0);
      },
      Math.max(0, Math.min(autosave_delay, max_wait_left)),
    );

    return () => {
      if (save_timer_ref.current) {
        clearTimeout(save_timer_ref.current);
      }
    };
  }, [
    recipients,
    subject,
    message,
    is_plain_text,
    from_email,
    message_expires_at,
    message_password,
    draft_fields,
    attachments,
    auto_save_drafts,
    vault,
    preferences.low_network_mode,
  ]);

  const handle_delete_draft = useCallback(async () => {
    if (save_timer_ref.current) {
      clearTimeout(save_timer_ref.current);
      save_timer_ref.current = null;
    }

    if (draft_context_id_ref.current) {
      try {
        await draft_manager.await_pending_save(draft_context_id_ref.current);
        const deleted = await draft_manager.delete_draft(
          draft_context_id_ref.current,
        );

        if (!deleted) {
          show_toast(t("common.failed_to_delete_draft"), "error");

          return;
        }
      } catch {
        show_toast(t("common.failed_to_delete_draft"), "error");

        return;
      }
      draft_manager.clear_context(draft_context_id_ref.current);
      draft_context_id_ref.current = null;
    }

    reset_form();

    if (on_draft_cleared) {
      on_draft_cleared();
    }
    on_close();
  }, [reset_form, on_draft_cleared, on_close, t]);

  const perform_close = useCallback(() => {
    const context_id = draft_context_id_ref.current;

    if (context_id && vault) {
      if (save_timer_ref.current) {
        clearTimeout(save_timer_ref.current);
        save_timer_ref.current = null;
      }

      if (auto_save_drafts) {
        const data = draft_data_ref.current;
        const current_attachments = attachments_ref.current;
        const has_content = draft_has_content(data, current_attachments.length);

        const body_empty = !data.message;
        const skipped_for_low_network =
          preferences.low_network_mode && body_empty;
        const should_save =
          has_content &&
          (edit_draft || user_modified_ref.current) &&
          !skipped_for_low_network;

        if (should_save) {
          const close_att_data =
            current_attachments.length > 0
              ? attachments_to_draft_data(current_attachments)
              : undefined;

          const captured_vault = vault;
          const captured_context_id = context_id;

          draft_manager.await_pending_save(captured_context_id).then(() =>
            draft_manager
              .save_draft(
                captured_context_id,
                build_draft_data(data, close_att_data),
                captured_vault,
              )
              .then((result) => {
                if (result.held) {
                  show_toast(t("common.draft_held_for_account"), "info");
                } else if (!result.success) {
                  show_toast(t("common.failed_to_save"), "error");
                }
                draft_manager.clear_context(captured_context_id);
              })
              .catch(() => {
                show_toast(t("common.failed_to_save"), "error");
                draft_manager.clear_context(captured_context_id);
              }),
          );
        } else if (
          has_content &&
          skipped_for_low_network &&
          (edit_draft || user_modified_ref.current)
        ) {
          const captured_context_id = context_id;

          draft_manager
            .await_pending_save(captured_context_id)
            .then(() => draft_manager.clear_context(captured_context_id));
        } else {
          const captured_context_id = context_id;

          draft_manager.await_pending_save(captured_context_id).then(() => {
            draft_manager
              .delete_draft(captured_context_id)
              .then(() => draft_manager.clear_context(captured_context_id));
          });
        }
      } else {
        draft_manager.clear_context(context_id);
      }

      draft_context_id_ref.current = null;
    }
    on_close();
    if (edit_draft && on_draft_cleared) {
      on_draft_cleared();
    }
  }, [
    on_close,
    edit_draft,
    on_draft_cleared,
    vault,
    auto_save_drafts,
    preferences.low_network_mode,
    t,
  ]);

  const [show_discard_confirm, set_show_discard_confirm] = useState(false);

  const handle_close = useCallback(() => {
    flush_input?.();
    if (has_pending_attachment_reads?.()) {
      show_toast(t("common.loading"), "info");

      return;
    }
    const data = draft_data_ref.current;
    const has_content = draft_has_content(data, attachments_ref.current.length);

    if (!auto_save_drafts && has_content && user_modified_ref.current) {
      set_show_discard_confirm(true);

      return;
    }

    perform_close();
  }, [
    auto_save_drafts,
    perform_close,
    attachments_ref,
    has_pending_attachment_reads,
    flush_input,
    t,
  ]);

  const confirm_discard_close = useCallback(() => {
    set_show_discard_confirm(false);
    perform_close();
  }, [perform_close]);

  const cancel_discard_close = useCallback(
    () => set_show_discard_confirm(false),
    [],
  );

  const flush_pending_draft_ref = useRef<(force?: boolean) => void>(() => {});
  const flush_input_ref = useRef(flush_input);
  const take_pending_message_ref = useRef(take_pending_message);

  flush_input_ref.current = flush_input;
  take_pending_message_ref.current = take_pending_message;

  flush_pending_draft_ref.current = (force = false) => {
    if (!save_timer_ref.current && !force) return;

    const context_id = draft_context_id_ref.current;

    if (!context_id || !vault || !auto_save_drafts) return;

    if (save_timer_ref.current) clearTimeout(save_timer_ref.current);
    save_timer_ref.current = null;

    if (is_sending_ref.current) return;

    const data = draft_data_ref.current;
    const current_attachments = attachments_ref.current;
    const has_content = draft_has_content(data, current_attachments.length);

    const body_empty = !data.message;
    const should_save =
      has_content &&
      (edit_draft || user_modified_ref.current) &&
      !(preferences.low_network_mode && body_empty);

    if (!should_save) return;

    const flush_att_data =
      current_attachments.length > 0
        ? attachments_to_draft_data(current_attachments)
        : undefined;

    draft_manager.save_draft(
      context_id,
      build_draft_data(data, flush_att_data),
      vault,
    );
  };

  useEffect(() => {
    const handle_pagehide = () => {
      if (device_traces_erased()) return;
      flush_input_ref.current?.();
      flush_pending_draft_ref.current();
    };

    const handle_visibilitychange = () => {
      if (device_traces_erased()) return;
      if (document.visibilityState === "hidden") {
        flush_input_ref.current?.();
        flush_pending_draft_ref.current();
      }
    };

    const handle_flush_request = () => {
      flush_input_ref.current?.();
      flush_pending_draft_ref.current(true);
    };

    window.addEventListener("pagehide", handle_pagehide);
    document.addEventListener("visibilitychange", handle_visibilitychange);
    window.addEventListener(MAIL_EVENTS.FLUSH_DRAFTS, handle_flush_request);

    return () => {
      window.removeEventListener("pagehide", handle_pagehide);
      document.removeEventListener("visibilitychange", handle_visibilitychange);
      window.removeEventListener(
        MAIL_EVENTS.FLUSH_DRAFTS,
        handle_flush_request,
      );

      const pending_message = take_pending_message_ref.current?.() ?? null;

      if (
        pending_message !== null &&
        pending_message !== draft_data_ref.current.message
      ) {
        draft_data_ref.current = {
          ...draft_data_ref.current,
          message: pending_message,
        };
        user_modified_ref.current = true;
        flush_pending_draft_ref.current(true);

        return;
      }

      flush_pending_draft_ref.current();
    };
  }, []);

  return {
    draft_status,
    set_draft_status,
    last_saved_time,
    set_last_saved_time,
    auto_save_drafts,
    draft_data_ref,
    just_loaded_draft_ref,
    user_modified_ref,
    handle_delete_draft,
    handle_close,
    show_discard_confirm,
    confirm_discard_close,
    cancel_discard_close,
  };
}
