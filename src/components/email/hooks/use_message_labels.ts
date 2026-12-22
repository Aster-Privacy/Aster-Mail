//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { LabelHint } from "@/stores/label_hints_store";
import type { MailItem } from "@/services/api/mail";
import type { DecryptedTag } from "@/hooks/use_tags";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import {
  MAIL_EVENTS,
  emit_mail_item_updated,
  type MailItemUpdatedEventDetail,
} from "@/hooks/mail_events";
import { use_tags } from "@/hooks/use_tags";
import { use_i18n } from "@/lib/i18n/context";
import { bulk_add_tag, bulk_remove_tag } from "@/services/api/tags";
import { get_label_hints } from "@/stores/label_hints_store";

interface UseMessageLabelsInput {
  email_id: string | null | undefined;
  mail_item: MailItem | null | undefined;
  grouped_email_ids?: string[];
  label_hints?: LabelHint[];
}

export interface MessageLabels {
  email_id: string;
  tokens: string[];
  toggle: (tag_token: string, is_adding: boolean) => Promise<void>;
}

interface LiveTokens {
  email_id: string;
  item_key: string;
  tokens: string[];
}

function with_token(
  tokens: string[],
  tag_token: string,
  is_present: boolean,
): string[] {
  const rest = tokens.filter((token) => token !== tag_token);

  return is_present ? [...rest, tag_token] : rest;
}

function to_event_tags(
  tokens: string[],
  get_tag: (tag_token: string) => DecryptedTag | undefined,
): NonNullable<MailItemUpdatedEventDetail["tags"]> {
  return tokens.map((token) => {
    const tag = get_tag(token);

    return {
      id: token,
      name: tag?.name ?? "",
      color: tag?.color,
      icon: tag?.icon,
    };
  });
}

export function use_message_labels({
  email_id,
  mail_item,
  grouped_email_ids,
  label_hints,
}: UseMessageLabelsInput): {
  labels: MessageLabels | undefined;
  tokens: string[];
  is_hint_visible: (hint: LabelHint) => boolean;
} {
  const { t } = use_i18n();
  const { get_tag_by_token } = use_tags();
  const [live, set_live] = useState<LiveTokens | null>(null);
  const item_key = (mail_item?.tag_tokens ?? []).join(",");

  const base_tokens = useMemo(() => {
    const hints = label_hints?.length ? label_hints : get_label_hints(email_id);

    return Array.from(
      new Set([
        ...(mail_item?.tag_tokens ?? []),
        ...hints
          .map((hint) => hint.token)
          .filter((token) => !!get_tag_by_token(token)),
      ]),
    );
  }, [email_id, mail_item?.tag_tokens, label_hints, get_tag_by_token]);

  const tokens =
    live && live.email_id === email_id && live.item_key === item_key
      ? live.tokens
      : base_tokens;

  const latest_ref = useRef({ email_id, item_key, tokens });

  latest_ref.current = { email_id, item_key, tokens };

  const apply_tokens = useCallback((target_id: string, next: string[]) => {
    const latest = latest_ref.current;

    if (latest.email_id !== target_id) return;

    latest_ref.current = { ...latest, tokens: next };
    set_live({
      email_id: target_id,
      item_key: latest.item_key,
      tokens: next,
    });
  }, []);

  useEffect(() => {
    const handle_update = (event: Event) => {
      const detail = (event as CustomEvent<MailItemUpdatedEventDetail>).detail;

      if (!detail?.tags || detail.id !== latest_ref.current.email_id) return;

      apply_tokens(
        detail.id,
        detail.tags.map((tag) => tag.id),
      );
    };

    window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, handle_update);

    return () =>
      window.removeEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, handle_update);
  }, [apply_tokens]);

  const toggle = useCallback(
    async (tag_token: string, is_adding: boolean): Promise<void> => {
      if (!email_id) return;

      const target_ids =
        grouped_email_ids && grouped_email_ids.length > 1
          ? grouped_email_ids
          : [email_id];
      const label =
        get_tag_by_token(tag_token)?.name || t("common.label_fallback");
      let known_tokens = latest_ref.current.tokens;

      const change_tokens = (is_present: boolean): string[] => {
        const current =
          latest_ref.current.email_id === email_id
            ? latest_ref.current.tokens
            : known_tokens;

        known_tokens = with_token(current, tag_token, is_present);
        apply_tokens(email_id, known_tokens);

        return known_tokens;
      };
      const request = (is_present: boolean) =>
        is_present
          ? bulk_add_tag(target_ids, tag_token)
          : bulk_remove_tag(target_ids, tag_token);

      change_tokens(is_adding);

      const response = await request(is_adding).catch(() => ({
        error: "request_failed",
      }));

      if (response.error) {
        change_tokens(!is_adding);
        show_toast(t("common.failed_to_update"), "error");

        return;
      }

      emit_mail_item_updated({
        id: email_id,
        tags: to_event_tags(change_tokens(is_adding), get_tag_by_token),
      });
      show_action_toast({
        message: is_adding
          ? t("common.added_label", { label })
          : t("common.removed_label", { label }),
        action_type: "folder",
        email_ids: target_ids,
        on_undo: async () => {
          const undo_response = await request(!is_adding);

          if (undo_response.error) throw new Error(undo_response.error);

          emit_mail_item_updated({
            id: email_id,
            tags: to_event_tags(change_tokens(!is_adding), get_tag_by_token),
          });
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
    },
    [email_id, grouped_email_ids, get_tag_by_token, apply_tokens, t],
  );

  const can_label =
    !!email_id &&
    !!mail_item &&
    mail_item.item_type !== "draft" &&
    mail_item.item_type !== "scheduled";

  const labels = useMemo(
    () => (can_label && email_id ? { email_id, tokens, toggle } : undefined),
    [can_label, email_id, tokens, toggle],
  );

  const is_hint_visible = useCallback(
    (hint: LabelHint) =>
      tokens.includes(hint.token) || !get_tag_by_token(hint.token),
    [tokens, get_tag_by_token],
  );

  return { labels, tokens, is_hint_visible };
}
