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
import type { MessageChipKind } from "@/components/email/message_chip_tip";
import type { InboxEmail } from "@/types/email";
import type { DraftType } from "@/services/api/multi_drafts";
import type { DraftListItem } from "@/hooks/use_drafts_list";
import type { DraftClickData, ScheduledClickData } from "./inbox_types";

import { useNavigate } from "react-router-dom";
import { useMemo, useCallback, useEffect, useRef } from "react";

import { set_recipient_hint } from "@/stores/recipient_hint_store";
import { set_label_hints } from "@/stores/label_hints_store";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { resolve_message_position } from "@/components/inbox/header/page_range";
import { use_pending_next } from "@/components/email/inbox/use_pending_next";
import { compose_options_from_draft } from "@/services/draft_send_options";

import { retry_open_draft } from "./draft_retry";

interface ScheduledEmail {
  id: string;
  to_recipients: string[];
  cc_recipients: string[];
  bcc_recipients: string[];
  subject: string;
  full_body: string;
  scheduled_at: string;
  status?: string;
  failure_reason?: string;
  content_verified?: boolean;
  owner_account_id?: string | null;
}

interface UseInboxNavigationOptions {
  current_view: string;
  emails: InboxEmail[];
  scheduled_emails: ScheduledEmail[];
  pinned_emails: InboxEmail[];
  primary_emails: InboxEmail[];
  active_email_id?: string | null;
  split_email_id?: string | null;
  on_draft_click?: (data: DraftClickData) => void;
  on_scheduled_click?: (data: ScheduledClickData) => void;
  on_email_click?: (id: string) => void;
  on_navigate_to?: (id: string) => void;
  on_email_list_change?: (
    ids: string[],
    snooze_info?: Record<string, string | undefined>,
    grouped_ids_map?: Record<string, string[] | undefined>,
    subject_map?: Record<string, string>,
    label_hints_map?: Record<
      string,
      | {
          token: string;
          name: string;
          color?: string;
          icon?: string;
          show_icon?: boolean;
          kind?: MessageChipKind;
        }[]
      | undefined
    >,
  ) => void;
  current_page?: number;
  page_size?: number;
  list_total?: number;
  has_more_after?: boolean;
  request_more?: () => void;
}

export function use_inbox_navigation({
  current_view,
  emails,
  scheduled_emails,
  pinned_emails,
  primary_emails,
  active_email_id,
  split_email_id,
  on_draft_click,
  on_scheduled_click,
  on_email_click,
  on_navigate_to,
  on_email_list_change,
  current_page = 0,
  page_size = 0,
  list_total = 0,
  has_more_after = false,
  request_more,
}: UseInboxNavigationOptions) {
  const navigate = useNavigate();
  const { t } = use_i18n();

  const visible_ids = useMemo(
    () => [...pinned_emails, ...primary_emails].map((e) => e.id),
    [pinned_emails, primary_emails],
  );

  useEffect(() => {
    if (on_email_list_change) {
      const all_visible = [...pinned_emails, ...primary_emails];
      const snooze_info: Record<string, string | undefined> = {};
      const grouped_ids_map: Record<string, string[] | undefined> = {};
      const subject_map: Record<string, string> = {};
      const label_hints_map: Record<
        string,
        | {
            token: string;
            name: string;
            color?: string;
            icon?: string;
            show_icon?: boolean;
            kind?: MessageChipKind;
          }[]
        | undefined
      > = {};

      all_visible.forEach((e) => {
        if (e.snoozed_until) {
          snooze_info[e.id] = e.snoozed_until;
        }
        if (e.grouped_email_ids && e.grouped_email_ids.length > 1) {
          grouped_ids_map[e.id] = e.grouped_email_ids;
        }
        if (e.subject) {
          subject_map[e.id] = e.subject;
        }
        const hints: {
          token: string;
          name: string;
          color?: string;
          icon?: string;
          show_icon?: boolean;
          kind?: MessageChipKind;
        }[] = [];

        for (const f of e.folders ?? []) {
          if (f.name)
            hints.push({
              token: f.folder_token,
              name: f.name,
              color: f.color,
              icon: f.icon,
              show_icon: true,
              kind: "folder",
            });
        }
        for (const tag of e.tags ?? []) {
          if (tag.name)
            hints.push({
              token: tag.id,
              name: tag.name,
              color: tag.color,
              icon: tag.icon,
              show_icon: true,
              kind: "label",
            });
        }
        if (hints.length > 0) {
          label_hints_map[e.id] = hints;
        }
        set_label_hints(e.id, hints);
      });
      on_email_list_change(
        all_visible.map((e) => e.id),
        snooze_info,
        grouped_ids_map,
        subject_map,
        label_hints_map,
      );
    }
  }, [pinned_emails, primary_emails, on_email_list_change]);

  const effective_email_id = active_email_id || split_email_id;
  const local_email_index = useMemo(() => {
    if (!effective_email_id || visible_ids.length === 0) return -1;

    return visible_ids.indexOf(effective_email_id);
  }, [effective_email_id, visible_ids]);
  const message_position = resolve_message_position({
    row_index: local_email_index,
    row_count: visible_ids.length,
    current_page,
    page_size,
    total: list_total,
  });
  const local_can_go_prev = local_email_index > 0;
  const local_has_next_row =
    local_email_index !== -1 && local_email_index < visible_ids.length - 1;
  const local_can_go_next =
    local_has_next_row ||
    (local_email_index !== -1 && has_more_after && Boolean(request_more));
  const defer_next = use_pending_next(visible_ids, current_view);

  const handle_local_navigate_prev = useCallback(() => {
    if (local_can_go_prev) {
      const prev_id = visible_ids[local_email_index - 1];

      if (on_navigate_to) {
        on_navigate_to(prev_id);
      } else if (on_email_click) {
        on_email_click(prev_id);
      }
    }
  }, [
    local_can_go_prev,
    local_email_index,
    visible_ids,
    on_navigate_to,
    on_email_click,
  ]);

  const open_row = useCallback(
    (id: string) => {
      if (on_navigate_to) {
        on_navigate_to(id);
      } else if (on_email_click) {
        on_email_click(id);
      }
    },
    [on_navigate_to, on_email_click],
  );

  const handle_local_navigate_next = useCallback(() => {
    if (local_has_next_row) {
      open_row(visible_ids[local_email_index + 1]);
    } else if (local_can_go_next && effective_email_id && request_more) {
      defer_next(effective_email_id, open_row);
      request_more();
    }
  }, [
    local_has_next_row,
    local_can_go_next,
    local_email_index,
    visible_ids,
    effective_email_id,
    request_more,
    open_row,
    defer_next,
  ]);

  const click_data_ref = useRef({
    emails,
    scheduled_emails,
    visible_ids,
    current_view,
  });

  click_data_ref.current = {
    emails,
    scheduled_emails,
    visible_ids,
    current_view,
  };

  const handle_email_click = useCallback(
    (id: string): void => {
      const { emails: click_emails } = click_data_ref.current;
      const email = click_emails.find((e) => e.id === id);

      if (email?.item_type === "draft" && on_draft_click) {
        const draft = email as DraftListItem;

        if (draft.is_undecryptable) {
          void retry_open_draft(draft.id).then((retried) => {
            if (retried) {
              on_draft_click(retried);

              return;
            }

            show_toast(t("common.unable_to_decrypt"), "error");
          });

          return;
        }

        on_draft_click({
          id: email.id,
          version: draft.version || 1,
          draft_type: (draft.draft_type as DraftType) || "new",
          reply_to_id: draft.reply_to_id,
          forward_from_id: draft.forward_from_id,
          to_recipients: draft.to_recipients || [],
          cc_recipients: draft.cc_recipients || [],
          bcc_recipients: draft.bcc_recipients || [],
          subject: draft.draft_subject ?? "",
          message: draft.full_message || "",
          from_email: draft.from_email,
          updated_at: draft.updated_at || new Date().toISOString(),
          attachments: draft.draft_attachments,
          is_plain_text: draft.is_plain_text,
          ...compose_options_from_draft(draft),
        });

        return;
      }
      if (email?.item_type === "scheduled") {
        if (on_scheduled_click) {
          const scheduled = click_data_ref.current.scheduled_emails.find(
            (e) => e.id === id,
          );

          if (scheduled) {
            on_scheduled_click({
              id: scheduled.id,
              to_recipients: scheduled.to_recipients,
              cc_recipients: scheduled.cc_recipients,
              bcc_recipients: scheduled.bcc_recipients,
              subject: scheduled.subject,
              body: scheduled.full_body,
              scheduled_at: scheduled.scheduled_at,
              status: scheduled.status,
              failure_reason: scheduled.failure_reason,
              content_verified: scheduled.content_verified,
              owner_account_id: scheduled.owner_account_id,
            });
          }
        }

        return;
      }
      if (on_email_click) {
        const hinted = click_emails.find((e) => e.id === id);

        set_recipient_hint(id, hinted?.recipient_addresses || []);
        on_email_click(id);
      } else {
        const clicked = click_emails.find((e) => e.id === id);

        set_recipient_hint(id, clicked?.recipient_addresses || []);

        sessionStorage.setItem(
          "astermail_email_nav",
          JSON.stringify({
            view: click_data_ref.current.current_view,
            email_ids: click_data_ref.current.visible_ids,
            grouped_email_ids: clicked?.grouped_email_ids,
          }),
        );
        navigate(`/email/${id}`, {
          state: { from_view: click_data_ref.current.current_view },
        });
      }
    },
    [navigate, on_draft_click, on_scheduled_click, on_email_click, t],
  );

  return {
    visible_ids,
    effective_email_id,
    local_email_index,
    message_position,
    local_can_go_prev,
    local_can_go_next,
    handle_local_navigate_prev,
    handle_local_navigate_next,
    handle_email_click,
  };
}
