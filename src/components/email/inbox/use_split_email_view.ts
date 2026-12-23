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

import { useCallback, useMemo } from "react";

import { use_context_menu_actions } from "@/components/email/inbox/inbox_context_menu_handler";
import { use_folders } from "@/hooks/use_folders";
import { order_folders_as_tree } from "@/hooks/use_folders/tree";
import { order_tags_as_tree } from "@/hooks/tag_tree";
import { use_tags } from "@/hooks/use_tags";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { fetch_minimal_emails } from "@/services/fetch_minimal_emails";

export type SplitEmailViewParams = {
  split_email_id: string | null | undefined;
  email_state: { emails: InboxEmail[] };
  filtered_emails: InboxEmail[];
  handle_snooze: (
    email_id: string,
    snooze_until: Date,
  ) => Promise<boolean | void>;
  handle_unsnooze: (email_id: string) => Promise<void>;
  mark_split_leaving?: (email_id: string) => void;
  tags_state: ReturnType<typeof use_tags>["state"];
  folders_state: ReturnType<typeof use_folders>["state"];
  context_menu_actions: ReturnType<typeof use_context_menu_actions>;
};

export function use_split_email_view({
  split_email_id,
  email_state,
  filtered_emails,
  handle_snooze,
  handle_unsnooze,
  mark_split_leaving,
  tags_state,
  folders_state,
  context_menu_actions,
}: SplitEmailViewParams) {
  const { t } = use_i18n();
  const split_email_snoozed_until = useMemo(() => {
    if (!split_email_id) return undefined;

    return email_state.emails.find((e) => e.id === split_email_id)
      ?.snoozed_until;
  }, [split_email_id, email_state.emails]);
  const split_email_grouped_ids_key = useMemo(() => {
    if (!split_email_id) return undefined;

    return email_state.emails
      .find((e) => e.id === split_email_id)
      ?.grouped_email_ids?.join(",");
  }, [split_email_id, email_state.emails]);
  const split_email_grouped_ids = useMemo(
    () =>
      split_email_grouped_ids_key === undefined
        ? undefined
        : split_email_grouped_ids_key.split(",").filter(Boolean),
    [split_email_grouped_ids_key],
  );
  const split_email_label_hints = useMemo(() => {
    if (!split_email_id) return undefined;
    const found =
      filtered_emails.find((e) => e.id === split_email_id) ??
      email_state.emails.find((e) => e.id === split_email_id);

    if (!found) return undefined;
    const hints: {
      token: string;
      name: string;
      color?: string;
      icon?: string;
      show_icon?: boolean;
      kind?: MessageChipKind;
    }[] = [];

    for (const f of found.folders ?? []) {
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
    for (const tag of found.tags ?? []) {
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

    return hints.length > 0 ? hints : undefined;
  }, [split_email_id, filtered_emails, email_state.emails]);
  const handle_list_snooze = useCallback(
    (email: InboxEmail, snooze_until: Date) => {
      mark_split_leaving?.(email.id);

      return handle_snooze(email.id, snooze_until);
    },
    [handle_snooze, mark_split_leaving],
  );
  const handle_list_unsnooze = useCallback(
    (email: InboxEmail) => handle_unsnooze(email.id),
    [handle_unsnooze],
  );
  const list_tags = useMemo(
    () =>
      order_tags_as_tree(tags_state.tags).map(({ tag, depth }) => ({
        tag_token: tag.tag_token,
        name: tag.name,
        color: tag.color || "#6366f1",
        icon: tag.icon,
        depth,
      })),
    [tags_state.tags],
  );
  const viewer_folders = useMemo(
    () =>
      order_folders_as_tree(folders_state.folders).map(
        ({ folder: f, depth }) => ({
          id: f.folder_token,
          name: f.name,
          color: f.color || "#6366f1",
          depth,
        }),
      ),
    [folders_state.folders],
  );
  const resolve_viewer_email =
    useCallback(async (): Promise<InboxEmail | null> => {
      if (!split_email_id) return null;
      const listed = email_state.emails.find((e) => e.id === split_email_id);

      if (listed) return listed;
      const { emails } = await fetch_minimal_emails([split_email_id]);

      return emails[0] ?? null;
    }, [split_email_id, email_state.emails]);
  const handle_viewer_folder_toggle = useCallback(
    (folder_id: string) => {
      void resolve_viewer_email().then((email) => {
        if (email) {
          context_menu_actions.handle_folder_toggle(email, folder_id);
        } else {
          show_toast(t("common.failed_to_move_email"), "error");
        }
      });
    },
    [resolve_viewer_email, context_menu_actions, t],
  );
  const handle_viewer_move_out_of_bin = useCallback(() => {
    void resolve_viewer_email().then((email) => {
      if (email) {
        void context_menu_actions.handle_move_to_inbox(email);
      } else {
        show_toast(t("common.failed_to_move_email"), "error");
      }
    });
  }, [resolve_viewer_email, context_menu_actions, t]);

  return {
    split_email_snoozed_until,
    split_email_grouped_ids,
    split_email_label_hints,
    handle_list_snooze,
    handle_list_unsnooze,
    list_tags,
    viewer_folders,
    handle_viewer_folder_toggle,
    handle_viewer_move_out_of_bin,
  };
}
