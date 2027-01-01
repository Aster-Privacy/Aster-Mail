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
import type { TranslationKey } from "@/lib/i18n/types";

import { use_preferences } from "@/contexts/preferences_context";
import { cache_sidebar_state } from "@/services/api/preferences";
import {
  is_sidebar_item_hidden,
  reset_sidebar_hidden_items,
  sanitize_sidebar_hidden_items,
  set_sidebar_item_hidden,
} from "@/lib/sidebar_layout";
import {
  DEFAULT_SIDEBAR_ORDER,
  ids_under_more,
  is_default_sidebar_order,
  resolve_sidebar_order,
  section_order_for,
  type SidebarOrderId,
} from "@/lib/sidebar_order";

export const SIDEBAR_ITEM_LABEL_KEYS: Record<SidebarOrderId, TranslationKey> = {
  inbox: "mail.inbox",
  sent: "mail.sent",
  scheduled: "mail.scheduled",
  snoozed: "mail.snoozed",
  drafts: "mail.drafts",
  contacts: "common.contacts",
  more: "common.more",
  starred: "mail.starred",
  all: "mail.all_mail",
  archive: "mail.archive",
  spam: "mail.spam",
  trash: "mail.trash",
  subscriptions: "common.subscriptions",
  folders: "common.folders",
  labels: "common.labels",
  aliases: "common.aliases",
};

export function use_sidebar_layout_controls() {
  const { preferences, update_preference, update_preferences } =
    use_preferences();

  const saved_items = preferences.sidebar_item_order;
  const saved_sections = preferences.sidebar_section_order;
  const hidden = preferences.sidebar_hidden_items;
  const order = resolve_sidebar_order(saved_items, saved_sections);

  const order_updates = (next: readonly SidebarOrderId[]) => {
    const known = new Set<string>(DEFAULT_SIDEBAR_ORDER);
    const unknown = sanitize_sidebar_hidden_items(saved_items).filter(
      (id) => !known.has(id),
    );

    return {
      sidebar_item_order: [...next, ...unknown],
      sidebar_section_order: section_order_for(next, saved_sections ?? []),
    };
  };

  return {
    order,
    under_more: ids_under_more(order),
    is_default:
      is_default_sidebar_order(order) &&
      reset_sidebar_hidden_items(hidden).length ===
        sanitize_sidebar_hidden_items(hidden).length,
    show_all_folders: preferences.sidebar_folders_show_all === true,
    set_show_all_folders: (show_all: boolean) => {
      cache_sidebar_state("sidebar_folders_show_all", show_all);
      update_preference("sidebar_folders_show_all", show_all, true);
    },
    show_spam_unread: preferences.sidebar_spam_unread_count === true,
    set_show_spam_unread: (show: boolean) => {
      update_preference("sidebar_spam_unread_count", show, true);
    },
    show_label_unread: preferences.sidebar_label_unread_count === true,
    set_show_label_unread: (show: boolean) => {
      update_preference("sidebar_label_unread_count", show, true);
    },
    is_hidden: (id: SidebarOrderId) => is_sidebar_item_hidden(hidden, id),
    set_hidden: (id: SidebarOrderId, should_hide: boolean) => {
      update_preference(
        "sidebar_hidden_items",
        set_sidebar_item_hidden(hidden, id, should_hide),
        true,
      );
    },
    save_order: (next: readonly SidebarOrderId[]) => {
      update_preferences(order_updates(next), true);
    },
    reset: () => {
      update_preferences(
        {
          ...order_updates(DEFAULT_SIDEBAR_ORDER),
          sidebar_hidden_items: reset_sidebar_hidden_items(hidden),
        },
        true,
      );
    },
  };
}
