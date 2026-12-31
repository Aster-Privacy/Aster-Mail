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
import {
  capture_sent_state,
  restore_sent_state,
  sent_move_scope,
} from "@/services/sent_moves";
import type { DecryptedThreadMessage } from "@/types/thread";
import type {
  ExternalContentReport,
  ImageLoadMode,
} from "@/lib/html_sanitizer";
import type { PreloadedSanitizedContent } from "@/components/email/hooks/preload_cache";

import {
  Fragment,
  useState,
  useCallback,
  useMemo,
  useEffect,
  useLayoutEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
} from "react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { Island, IslandDivider } from "@aster/ui";

import { Skeleton } from "@/components/ui/skeleton";
import { is_unsolicited_conversation } from "@/lib/alias_sender_match";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";
import { use_email_dark_mode } from "@/components/email/use_email_dark_mode";
import {
  resolve_open_scroll_top,
  use_thread_scroll_anchor,
} from "@/components/email/use_thread_scroll_anchor";
import {
  advance_message_keys,
  type MessageKeyState,
} from "@/components/email/thread_message_keys";
import {
  bulk_update_metadata_by_ids,
  update_item_metadata,
} from "@/services/crypto/mail_metadata";
import { get_read_intent } from "@/services/read_intent";
import {
  emit_mail_item_updated,
  emit_mail_soft_refresh,
  mail_event_bus,
  MAIL_EVENTS,
  type MailItemUpdatedEventDetail,
} from "@/hooks/mail_events";
import { get_cached_folders } from "@/hooks/use_folders";
import { order_folders_as_tree } from "@/hooks/use_folders/tree";
import { bulk_add_folder, bulk_remove_folder } from "@/services/api/mail";
import { show_action_toast } from "@/components/toast/action_toast";
import {
  adjust_stats_starred,
  adjust_stats_unread,
} from "@/hooks/use_mail_stats";
import { read_clears_conversation } from "@/hooks/unread_read_delta";
import { mark_conversation_read } from "@/hooks/mark_conversation_read";
import { resolve_open_reply_target } from "@/components/email/open_reply_target";
import { ThreadInlineReply } from "@/components/email/thread_inline_reply";
import { ThreadMessageBlock } from "@/components/email/thread_message_block";
import { preload_email_fonts } from "@/lib/email_font_sources";
import {
  VISIBLE_TAIL_COUNT,
  MAX_UNFOLDED_COUNT,
  MAX_AUTO_EXPANDED_UNREAD,
  opened_message_is_collapsed,
} from "@/components/email/hooks/use_opened_message_anchor";
import { same_address_ignoring_dots } from "@/utils/address_dots";
import { has_sender_identity_doubt } from "@/lib/utils";
import {
  granted_content_types,
  type RemoteContentGrants,
} from "@/lib/remote_content_grants";
import { resolve_reply_references } from "@/lib/reply_references";
import { earlier_thread_message_ids } from "@/lib/cid_resolver";
import {
  begin_read_change,
  is_read_ticket_current,
} from "@/services/read_intent";

const LOCAL_FLAG_OVERRIDE_TTL_MS = 30_000;

type LocalFlagOverrides = Map<string, { value: boolean; at: number }>;

function note_local_flag(
  overrides: LocalFlagOverrides,
  id: string,
  value: boolean,
): void {
  overrides.set(id, { value, at: Date.now() });
}

function resolve_local_flag(
  overrides: LocalFlagOverrides,
  id: string,
): boolean | undefined {
  const entry = overrides.get(id);

  if (!entry) return undefined;

  if (Date.now() - entry.at > LOCAL_FLAG_OVERRIDE_TTL_MS) {
    overrides.delete(id);

    return undefined;
  }

  return entry.value;
}

function find_scroll_pane(el: HTMLElement): HTMLElement | null {
  let container = el.parentElement;

  while (container) {
    const { overflowY } = getComputedStyle(container);

    if (overflowY === "auto" || overflowY === "scroll") return container;
    container = container.parentElement;
  }

  return null;
}

function hold_scroll_position(
  container: HTMLElement,
  top: number,
): HTMLElement | null {
  const content = container.firstElementChild as HTMLElement | null;

  if (content && top > 0) {
    content.style.minHeight = `${top + container.clientHeight}px`;
  }
  if (container.scrollTop !== top) container.scrollTop = top;

  return content;
}

interface ThreadMessagesListProps {
  messages: DecryptedThreadMessage[];
  current_user_email: string;
  default_expanded_id?: string | null;
  subject: string;
  on_toggle_message_read?: (message_id: string, next_read: boolean) => void;
  on_mark_all_read?: () => void;
  main_email_id?: string;
  thread_token?: string | null;
  on_reply?: (message: DecryptedThreadMessage) => void;
  on_reply_all?: (message: DecryptedThreadMessage) => void;
  on_forward?: (message: DecryptedThreadMessage) => void;
  on_archive?: (message: DecryptedThreadMessage) => void;
  on_trash?: (message: DecryptedThreadMessage) => void;
  on_print?: (message: DecryptedThreadMessage) => void;
  on_view_source?: (message: DecryptedThreadMessage) => void;
  on_report_phishing?: (message: DecryptedThreadMessage) => void;
  on_block_sender?: (message: DecryptedThreadMessage) => void;
  on_spam?: (message: DecryptedThreadMessage) => void;
  on_not_spam?: (message: DecryptedThreadMessage) => void;
  bin_source?: "trash" | "spam";
  hide_counter?: boolean;
  hide_expand_collapse?: boolean;
  thread_message_count?: number;
  conversation_size?: number;
  external_content_mode?: ImageLoadMode;
  on_external_content_detected?: (report: ExternalContentReport) => void;
  force_all_dark_mode?: boolean;
  inline_reply_msg?: DecryptedThreadMessage | null;
  inline_reply_thread_token?: string;
  inline_reply_is_external?: boolean;
  on_close_inline_reply?: () => void;
  inline_mode?: "reply" | "reply_all" | "forward";
  on_set_inline_mode?: (mode: "reply" | "reply_all" | "forward") => void;
  on_draft_saved?: (draft: {
    id: string;
    version: number;
    reply_to_id?: string;
    content: import("@/services/api/multi_drafts").DraftContent;
  }) => void;
  existing_draft?: {
    id: string;
    version: number;
    reply_to_id?: string;
    draft_type?: import("@/services/api/multi_drafts").DraftType;
    content: import("@/services/api/multi_drafts").DraftContent;
  } | null;
  preloaded_sanitized?: Map<string, PreloadedSanitizedContent>;
  pending_earlier_count?: number;
  size_bytes?: number;
  on_unsubscribe?: () => Promise<"success" | "manual">;
  on_manual_unsubscribed?: () => void;
  unsubscribe_url?: string;
  unsubscribe_sender?: string;
  remote_content_grants?: RemoteContentGrants;
  on_load_external_content?: (message_id: string, types: string[]) => void;
  footer?: React.ReactNode;
  on_expand_state_change?: (state: ThreadExpandState) => void;
}

export interface ThreadExpandState {
  all_expanded: boolean;
  all_collapsed: boolean;
  has_unread: boolean;
}

export interface ThreadMessagesListRef {
  expand_all: () => void;
  collapse_all: () => void;
  mark_all_read: () => void;
  all_expanded: boolean;
  all_collapsed: boolean;
  has_unread: boolean;
  toggle_all_dark_mode: () => void;
  all_dark_mode: boolean;
}

export const ThreadMessagesList = forwardRef<
  ThreadMessagesListRef,
  ThreadMessagesListProps
>(function ThreadMessagesList(
  {
    messages,
    current_user_email,
    default_expanded_id,
    subject: _subject,
    on_toggle_message_read,
    on_mark_all_read,
    main_email_id,
    thread_token,
    on_reply,
    on_reply_all,
    on_forward,
    on_archive,
    on_trash,
    on_print,
    on_view_source,
    on_report_phishing,
    on_block_sender,
    on_spam,
    on_not_spam,
    bin_source,
    hide_counter = false,
    hide_expand_collapse: _hide_expand_collapse = false,
    thread_message_count,
    conversation_size,
    external_content_mode,
    on_external_content_detected,
    force_all_dark_mode = false,
    inline_reply_msg,
    inline_reply_thread_token,
    inline_reply_is_external,
    on_close_inline_reply,
    inline_mode,
    on_set_inline_mode,
    on_draft_saved,
    existing_draft,
    preloaded_sanitized,
    pending_earlier_count = 0,
    size_bytes,
    on_unsubscribe,
    on_manual_unsubscribed,
    unsubscribe_url,
    unsubscribe_sender,
    remote_content_grants,
    on_load_external_content,
    footer,
    on_expand_state_change,
  },
  ref,
): React.ReactElement {
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const regular_messages = useMemo(() => messages, [messages]);
  const related_ids_by_message = useMemo(
    () =>
      new Map(
        messages.map((msg) => [
          msg.id,
          earlier_thread_message_ids(messages, msg.id),
        ]),
      ),
    [messages],
  );
  const message_key_state_ref = useRef<MessageKeyState>({
    messages: [],
    keys: new Map(),
  });
  const message_keys = useMemo(() => {
    message_key_state_ref.current = advance_message_keys(
      message_key_state_ref.current,
      regular_messages,
    );

    return message_key_state_ref.current.keys;
  }, [regular_messages]);

  const display_messages = useMemo(
    () =>
      preferences.conversation_order === "desc"
        ? [...regular_messages].reverse()
        : regular_messages,
    [regular_messages, preferences.conversation_order],
  );

  const {
    is_dark_mode_message,
    is_dark_mode_opted_out,
    toggle_dark_mode,
    set_all_dark_mode,
  } = use_email_dark_mode(force_all_dark_mode);
  const [available_folders, set_available_folders] = useState(() =>
    get_cached_folders(),
  );
  const [applied_folders, set_applied_folders] = useState<
    Map<string, string[]>
  >(new Map());
  const moving_to_folder_ref = useRef(false);

  useEffect(() => {
    void preload_email_fonts();
  }, []);

  useEffect(() => {
    const sync_folders = () => {
      set_available_folders(get_cached_folders());
    };

    sync_folders();

    return mail_event_bus.subscribe(MAIL_EVENTS.FOLDERS_CHANGED, sync_folders);
  }, []);

  const folder_options = useMemo(
    () =>
      order_folders_as_tree(available_folders)
        .filter(({ folder }) => !folder.is_password_protected)
        .map(({ folder, depth }) => ({
          id: folder.folder_token,
          name: folder.name,
          color: folder.color ?? "",
          depth,
        })),
    [available_folders],
  );

  const handle_move_to_folder = useCallback(
    async (msg: DecryptedThreadMessage, folder_token: string) => {
      const folder = get_cached_folders().find(
        (candidate) => candidate.folder_token === folder_token,
      );
      const folder_name = folder?.name ?? t("common.folder_fallback");
      const previous_tokens = applied_folders.get(msg.id) ?? [];
      const was_applied = previous_tokens.includes(folder_token);

      if (moving_to_folder_ref.current) return;

      moving_to_folder_ref.current = true;

      let result: Awaited<ReturnType<typeof bulk_add_folder>>;

      const bin_flag =
        bin_source === "trash"
          ? "is_trashed"
          : bin_source === "spam"
            ? "is_spam"
            : null;
      const leaves_bin = !was_applied && bin_flag !== null;
      const sent_state = capture_sent_state([msg.id]);
      const sent_scope =
        msg.item_type === "sent" && !leaves_bin ? sent_move_scope() : {};

      try {
        if (leaves_bin) {
          const cleared = await bulk_update_metadata_by_ids([msg.id], {
            [bin_flag]: false,
          });

          if (cleared.failed_ids.length > 0) {
            throw new Error("clear bin flag failed");
          }
        }

        result = was_applied
          ? await bulk_remove_folder([msg.id], folder_token)
          : sent_scope.moved_from_sent
            ? await bulk_add_folder([msg.id], folder_token, sent_scope)
            : await bulk_add_folder([msg.id], folder_token);
      } catch {
        result = { error: t("common.failed_to_move_email") };
      } finally {
        moving_to_folder_ref.current = false;
      }

      if (result.error) {
        show_action_toast({
          message: t("common.failed_to_move_email"),
          action_type: "folder",
          email_ids: [msg.id],
          conversation_ids: [],
        });

        return;
      }

      set_applied_folders((prev) => {
        const next = new Map(prev);
        const current = next.get(msg.id) ?? [];

        next.set(
          msg.id,
          was_applied
            ? current.filter((token) => token !== folder_token)
            : [folder_token],
        );

        return next;
      });

      if (sent_scope.moved_from_sent) emit_mail_soft_refresh();

      show_action_toast({
        message: was_applied
          ? t("common.removed_from_folder", { folder: folder_name })
          : t("common.moved_to_folder", { folder: folder_name }),
        action_type: "folder",
        email_ids: [msg.id],
        conversation_ids: [],
        on_undo: async () => {
          const restore_folder = (token: string) =>
            restore_sent_state(sent_state, [msg.id], (ids, restore) =>
              restore.moved_from_sent === undefined
                ? bulk_add_folder(ids, token)
                : bulk_add_folder(ids, token, restore),
            );
          const undo_results = was_applied
            ? await restore_folder(folder_token)
            : [await bulk_remove_folder([msg.id], folder_token)];

          if (undo_results.some((undone) => undone.error)) {
            throw new Error("undo folder failed");
          }

          if (!was_applied) {
            for (const token of previous_tokens) {
              await restore_folder(token);
            }
          }
          if (sent_scope.moved_from_sent) emit_mail_soft_refresh();

          if (leaves_bin) {
            await bulk_update_metadata_by_ids([msg.id], { [bin_flag]: true });
          }

          set_applied_folders((prev) => {
            const next = new Map(prev);

            next.set(msg.id, previous_tokens);

            return next;
          });
          emit_mail_soft_refresh();
        },
      });
      emit_mail_soft_refresh();
    },
    [applied_folders, bin_source, t],
  );
  const [hidden_group_revealed, set_hidden_group_revealed] = useState(false);
  const manually_opened = useRef(new Set<string>());
  const [expanded_ids, set_expanded_ids] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    const init_msgs = messages;

    if (init_msgs.length > 0) {
      initial.add(init_msgs[init_msgs.length - 1].id);
    }

    if (
      default_expanded_id &&
      init_msgs.some((m) => m.id === default_expanded_id)
    ) {
      initial.add(default_expanded_id);
    }

    for (let index = init_msgs.length - 1; index >= 0; index--) {
      if (initial.size >= MAX_AUTO_EXPANDED_UNREAD) break;
      const msg = init_msgs[index];
      if (!msg.is_read) initial.add(msg.id);
    }

    return initial;
  });

  const [starred_ids, set_starred_ids] = useState<Set<string>>(() => {
    const initial = new Set<string>();

    messages.forEach((msg) => {
      if (msg.is_starred) {
        initial.add(msg.id);
      }
    });

    return initial;
  });

  const local_read_overrides = useRef<LocalFlagOverrides>(new Map());
  const synced_read = useRef<Map<string, boolean>>(new Map());

  const resolve_read = (msg: DecryptedThreadMessage): boolean =>
    resolve_local_flag(local_read_overrides.current, msg.id) ??
    synced_read.current.get(msg.id) ??
    get_read_intent(msg.id) ??
    msg.is_read;

  const [read_ids, set_read_ids] = useState<Set<string>>(() => {
    const initial = new Set<string>();

    messages.forEach((msg) => {
      if (resolve_read(msg)) {
        initial.add(msg.id);
      }
    });

    return initial;
  });

  const read_ids_ref = useRef<Set<string>>(read_ids);
  const messages_ref = useRef(messages);

  messages_ref.current = messages;
  const local_star_overrides = useRef<LocalFlagOverrides>(new Map());
  const auto_read_ids = useRef<Set<string>>(new Set());
  const pending_read_updates = useRef<
    Map<string, ReturnType<typeof setTimeout>>
  >(new Map());

  useEffect(() => {
    read_ids_ref.current = read_ids;
  }, [read_ids]);

  useEffect(() => {
    return () => {
      pending_read_updates.current.forEach((timeout) => clearTimeout(timeout));
      pending_read_updates.current.clear();
    };
  }, []);

  useEffect(() => {
    const new_starred = new Set<string>();

    messages.forEach((msg) => {
      const starred =
        resolve_local_flag(local_star_overrides.current, msg.id) ??
        msg.is_starred;

      if (starred) {
        new_starred.add(msg.id);
      }
    });
    set_starred_ids(new_starred);
  }, [messages]);

  useEffect(() => {
    const new_read = new Set<string>();
    const listed = new Set(messages.map((msg) => msg.id));

    for (const [id, value] of synced_read.current) {
      const msg = messages.find((m) => m.id === id);

      if (!listed.has(id) || msg?.is_read === value) {
        synced_read.current.delete(id);
      }
    }

    messages.forEach((msg) => {
      if (resolve_read(msg)) {
        new_read.add(msg.id);
      }
    });
    set_read_ids(new_read);
  }, [messages]);

  useEffect(() => {
    const handle_item_updated = (event: Event) => {
      const detail = (event as CustomEvent<MailItemUpdatedEventDetail>).detail;

      if (!detail || detail.is_read === undefined) return;
      if (!messages_ref.current.some((m) => m.id === detail.id)) return;

      const next_read = detail.is_read;

      synced_read.current.set(detail.id, next_read);
      local_read_overrides.current.delete(detail.id);
      set_read_ids((prev) => {
        if (prev.has(detail.id) === next_read) return prev;
        const next = new Set(prev);

        if (next_read) {
          next.add(detail.id);
        } else {
          next.delete(detail.id);
        }

        return next;
      });
    };

    window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, handle_item_updated);

    return () => {
      window.removeEventListener(
        MAIL_EVENTS.MAIL_ITEM_UPDATED,
        handle_item_updated,
      );
    };
  }, []);

  const message_ids_key = useMemo(
    () => regular_messages.map((m) => m.id).join(","),
    [regular_messages],
  );

  const prev_message_ids_key = useRef(message_ids_key);
  const is_loading_earlier = pending_earlier_count > 0;
  const prev_loading_earlier = useRef(is_loading_earlier);

  useLayoutEffect(() => {
    const ids_changed = prev_message_ids_key.current !== message_ids_key;
    const loading_changed =
      prev_loading_earlier.current !== is_loading_earlier;

    prev_loading_earlier.current = is_loading_earlier;

    if (!ids_changed && !loading_changed) return;

    const prev_ids = new Set(
      prev_message_ids_key.current.split(",").filter(Boolean),
    );

    prev_message_ids_key.current = message_ids_key;

    const current_ids = new Set(regular_messages.map((m) => m.id));

    if (
      ids_changed &&
      main_email_id &&
      prev_ids.size === 1 &&
      prev_ids.has(main_email_id) &&
      opened_message_is_collapsed(
        display_messages.map((m) => m.id),
        main_email_id,
      )
    ) {
      set_hidden_group_revealed(true);
    }

    const pinned = new Set(manually_opened.current);

    set_expanded_ids((prev) => {
      const next = new Set<string>();
      const last = regular_messages[regular_messages.length - 1];

      if (last && !is_loading_earlier) next.add(last.id);
      if (
        default_expanded_id &&
        current_ids.has(default_expanded_id) &&
        (prev.has(default_expanded_id) || !prev_ids.has(default_expanded_id))
      ) {
        next.add(default_expanded_id);
      }

      for (let index = regular_messages.length - 1; index >= 0; index--) {
        if (next.size >= MAX_AUTO_EXPANDED_UNREAD) break;
        const msg = regular_messages[index];
        if (prev.has(msg.id) || (!prev_ids.has(msg.id) && !msg.is_read)) {
          next.add(msg.id);
        }
      }

      for (const id of pinned) {
        if (prev.has(id) && current_ids.has(id)) next.add(id);
      }

      return next;
    });

    auto_read_ids.current = new Set(
      [...auto_read_ids.current].filter((id) => current_ids.has(id)),
    );
  }, [
    message_ids_key,
    is_loading_earlier,
    regular_messages,
    display_messages,
    main_email_id,
    default_expanded_id,
  ]);

  const mark_as_read = useCallback(
    (msg: DecryptedThreadMessage, pending_ids?: Set<string>) => {
      if (read_ids.has(msg.id)) return;

      note_local_flag(local_read_overrides.current, msg.id, true);
      set_read_ids((prev) => {
        const next = new Set(prev);

        next.add(msg.id);

        return next;
      });

      const is_received = msg.item_type === "received";
      const sibling_unread = regular_messages.some(
        (m) =>
          m.id !== msg.id &&
          m.item_type === "received" &&
          !m.is_read &&
          !read_ids.has(m.id) &&
          !pending_ids?.has(m.id),
      );
      const conversation_options = {
        thread_token,
        thread_message_count,
        conversation_grouping: preferences.conversation_grouping,
        acted_id: msg.id,
        sibling_unread,
      };
      const owned = get_read_intent(msg.id) !== true;
      const clears_conversation =
        owned && is_received && read_clears_conversation(conversation_options);

      if (owned) {
        emit_mail_item_updated({ id: msg.id, is_read: true });
      }

      if (clears_conversation) {
        adjust_stats_unread(-1);
      }

      const read_ticket = begin_read_change([msg.id]);

      update_item_metadata(
        msg.id,
        {
          encrypted_metadata: msg.encrypted_metadata,
          metadata_nonce: msg.metadata_nonce,
        },
        { is_read: true },
      ).then((result) => {
        if (!is_read_ticket_current(msg.id, read_ticket)) return;
        if (!result.success) {
          local_read_overrides.current.delete(msg.id);
          set_read_ids((prev) => {
            const next = new Set(prev);

            next.delete(msg.id);

            return next;
          });
          if (owned) {
            emit_mail_item_updated({ id: msg.id, is_read: false });
          }
          if (clears_conversation) {
            adjust_stats_unread(1);
          }
        } else {
          if (!owned) return;
          emit_mail_item_updated({
            id: msg.id,
            is_read: true,
            encrypted_metadata: result.encrypted?.encrypted_metadata,
            metadata_nonce: result.encrypted?.metadata_nonce,
          });
          if (is_received) {
            mark_conversation_read(conversation_options);
          }
        }
      });
    },
    [
      read_ids,
      starred_ids,
      regular_messages,
      thread_token,
      thread_message_count,
      preferences.conversation_grouping,
    ],
  );

  useEffect(() => {
    if (preferences.mark_as_read_delay === "never") return;

    regular_messages.forEach((msg) => {
      const is_unread = !msg.is_read && !read_ids.has(msg.id);

      if (
        msg.id !== main_email_id &&
        expanded_ids.has(msg.id) &&
        is_unread &&
        !auto_read_ids.current.has(msg.id)
      ) {
        auto_read_ids.current.add(msg.id);
        mark_as_read(msg);
      }
    });
  }, [expanded_ids, message_ids_key]);

  const toggle = useCallback(
    (msg: DecryptedThreadMessage) => {
      const is_last =
        regular_messages.length > 0 &&
        msg.id === regular_messages[regular_messages.length - 1].id;

      if (is_last && expanded_ids.has(msg.id)) return;

      const is_expanding = !expanded_ids.has(msg.id);

      if (is_expanding) manually_opened.current.add(msg.id);
      else manually_opened.current.delete(msg.id);

      set_expanded_ids((prev) => {
        const next = new Set(prev);

        if (next.has(msg.id)) {
          next.delete(msg.id);
          auto_read_ids.current.delete(msg.id);
        } else {
          next.add(msg.id);
        }

        return next;
      });

      if (is_expanding && !read_ids.has(msg.id)) {
        auto_read_ids.current.add(msg.id);
        mark_as_read(msg);
      }
    },
    [expanded_ids, read_ids, mark_as_read, regular_messages],
  );

  const toggle_star = useCallback(
    (msg: DecryptedThreadMessage) => {
      const new_starred = !starred_ids.has(msg.id);

      note_local_flag(local_star_overrides.current, msg.id, new_starred);
      set_starred_ids((prev) => {
        const next = new Set(prev);

        if (new_starred) {
          next.add(msg.id);
        } else {
          next.delete(msg.id);
        }

        return next;
      });

      adjust_stats_starred(new_starred ? 1 : -1);

      update_item_metadata(
        msg.id,
        {
          encrypted_metadata: msg.encrypted_metadata,
          metadata_nonce: msg.metadata_nonce,
        },
        { is_starred: new_starred },
      ).then((result) => {
        if (!result.success) {
          local_star_overrides.current.delete(msg.id);
          set_starred_ids((prev) => {
            const next = new Set(prev);

            if (new_starred) {
              next.delete(msg.id);
            } else {
              next.add(msg.id);
            }

            return next;
          });
          adjust_stats_starred(new_starred ? -1 : 1);
        } else {
          emit_mail_item_updated({
            id: msg.id,
            is_starred: new_starred,
            encrypted_metadata: result.encrypted?.encrypted_metadata,
            metadata_nonce: result.encrypted?.metadata_nonce,
          });
        }
      });
    },
    [starred_ids, read_ids],
  );

  const toggle_read = useCallback(
    (msg: DecryptedThreadMessage) => {
      const is_currently_read = read_ids_ref.current.has(msg.id);
      const new_read = !is_currently_read;

      if (!new_read) {
        auto_read_ids.current.add(msg.id);
      } else {
        auto_read_ids.current.delete(msg.id);
      }

      note_local_flag(local_read_overrides.current, msg.id, new_read);
      set_read_ids((prev) => {
        const next = new Set(prev);

        if (new_read) {
          next.add(msg.id);
        } else {
          next.delete(msg.id);
        }

        return next;
      });

      const last_message = regular_messages[regular_messages.length - 1];

      if (!new_read && msg.id !== last_message?.id) {
        set_expanded_ids((prev) => {
          if (!prev.has(msg.id)) return prev;
          const next = new Set(prev);

          next.delete(msg.id);

          return next;
        });
      }

      if (on_toggle_message_read) {
        on_toggle_message_read(msg.id, new_read);

        return;
      }

      const existing_timeout = pending_read_updates.current.get(msg.id);

      if (existing_timeout) {
        clearTimeout(existing_timeout);
      }

      const final_read_state = new_read;
      const timeout = setTimeout(() => {
        pending_read_updates.current.delete(msg.id);
        const read_ticket = begin_read_change([msg.id]);

        update_item_metadata(
          msg.id,
          {
            encrypted_metadata: msg.encrypted_metadata,
            metadata_nonce: msg.metadata_nonce,
          },
          { is_read: final_read_state },
        ).then((result) => {
          if (!is_read_ticket_current(msg.id, read_ticket)) return;
          if (!result.success) {
            local_read_overrides.current.delete(msg.id);
            set_read_ids((prev) => {
              const next = new Set(prev);

              if (final_read_state) {
                next.delete(msg.id);
              } else {
                next.add(msg.id);
              }

              return next;
            });
          } else {
            emit_mail_item_updated({
              id: msg.id,
              is_read: final_read_state,
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            });
          }
        });
      }, 300);

      pending_read_updates.current.set(msg.id, timeout);
    },
    [starred_ids, on_toggle_message_read, regular_messages],
  );

  const held_content_ref = useRef<HTMLElement | null>(null);

  const release_scroll_space = useCallback(() => {
    if (!held_content_ref.current) return;
    held_content_ref.current.style.minHeight = "";
    held_content_ref.current = null;
  }, []);

  useLayoutEffect(() => release_scroll_space, [release_scroll_space]);

  const scroll_target_ref = useRef<HTMLDivElement | null>(null);
  const list_root_ref = useRef<HTMLDivElement>(null);

  const place_at = useCallback((pane: HTMLElement, top: number) => {
    held_content_ref.current = hold_scroll_position(pane, top);
  }, []);

  const { anchor_to_message, anchor_to_edge, release_anchor } =
    use_thread_scroll_anchor({
      root_ref: list_root_ref,
      target_ref: scroll_target_ref,
      find_pane: find_scroll_pane,
      place_at,
    });

  const expand_all = useCallback(() => {
    release_anchor();
    set_hidden_group_revealed(true);
    manually_opened.current = new Set(regular_messages.map((m) => m.id));
    set_expanded_ids(new Set(regular_messages.map((m) => m.id)));
  }, [regular_messages, release_anchor]);

  const collapse_all = useCallback(() => {
    release_anchor();
    release_scroll_space();
    manually_opened.current.clear();
    set_hidden_group_revealed(false);
    if (regular_messages.length > 0) {
      set_expanded_ids(
        new Set([regular_messages[regular_messages.length - 1].id]),
      );
    } else {
      set_expanded_ids(new Set());
    }
  }, [regular_messages, release_scroll_space, release_anchor]);

  const scroll_target_id = useMemo(() => {
    const last = regular_messages[regular_messages.length - 1];
    if (default_expanded_id && expanded_ids.has(default_expanded_id)) {
      return default_expanded_id;
    }
    return last?.id ?? null;
  }, [regular_messages, default_expanded_id, expanded_ids]);

  const has_scrolled = useRef(false);
  const initial_scroll_top = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (has_scrolled.current) return;

    const el = scroll_target_ref.current;

    if (!el) return;

    const container = find_scroll_pane(el);

    if (!container) return;

    has_scrolled.current = true;

    place_at(container, resolve_open_scroll_top(container, el));
    initial_scroll_top.current = container.scrollTop;
    anchor_to_message(container, el);
  }, [scroll_target_id]);

  const main_island_ref = useRef<HTMLDivElement | null>(null);
  const lone_main_offset_ref = useRef<number | null>(null);

  useLayoutEffect(() => {
    const previous_offset = lone_main_offset_ref.current;
    const anchor = main_island_ref.current;
    const root = list_root_ref.current;

    lone_main_offset_ref.current = null;
    if (!anchor || !root) return;

    const offset =
      anchor.getBoundingClientRect().top - root.getBoundingClientRect().top;

    if (display_messages.length === 1) {
      lone_main_offset_ref.current = offset;

      return;
    }

    if (previous_offset === null) return;

    const shift = offset - previous_offset;

    if (shift < 1) return;

    const container = find_scroll_pane(root);

    if (container && container.scrollTop === initial_scroll_top.current) {
      held_content_ref.current = hold_scroll_position(
        container,
        container.scrollTop + shift,
      );
      initial_scroll_top.current = container.scrollTop;
      if (scroll_target_ref.current) {
        anchor_to_message(container, scroll_target_ref.current);
      }
    }
  }, [message_ids_key, display_messages.length]);

  const send_anchor_ref = useRef<HTMLDivElement>(null);
  const last_sending_id = useMemo(() => {
    const last = regular_messages[regular_messages.length - 1];

    return last?.is_sending ? last.id : null;
  }, [regular_messages]);

  useEffect(() => {
    if (!last_sending_id) return;

    requestAnimationFrame(() => {
      const el = send_anchor_ref.current;

      if (!el) return;

      release_scroll_space();

      const container = find_scroll_pane(el);

      if (container) {
        anchor_to_edge(
          container,
          preferences.conversation_order === "desc" ? "top" : "bottom",
        );
      }
    });
  }, [last_sending_id]);

  const handle_mark_all_read = useCallback(() => {
    const unread_messages = regular_messages.filter(
      (m) => !m.is_read && !read_ids.has(m.id),
    );

    if (unread_messages.length === 0) return;

    const pending_ids = new Set(unread_messages.map((m) => m.id));

    unread_messages.forEach((msg) => {
      mark_as_read(msg, pending_ids);
    });

    on_mark_all_read?.();
  }, [regular_messages, read_ids, mark_as_read, on_mark_all_read]);

  const unread_count = useMemo(() => {
    return regular_messages.filter((m) => !m.is_read && !read_ids.has(m.id))
      .length;
  }, [regular_messages, read_ids]);

  const hidden_count = useMemo(() => {
    if (
      hidden_group_revealed ||
      display_messages.length <= MAX_UNFOLDED_COUNT
    ) {
      return 0;
    }

    return display_messages.length - 1 - VISIBLE_TAIL_COUNT;
  }, [display_messages.length, hidden_group_revealed]);

  const all_expanded = useMemo(() => {
    return (
      hidden_count === 0 &&
      regular_messages.every((m) => expanded_ids.has(m.id))
    );
  }, [regular_messages, expanded_ids, hidden_count]);

  const all_collapsed = useMemo(() => {
    return regular_messages.every((m) => !expanded_ids.has(m.id));
  }, [regular_messages, expanded_ids]);

  const all_dark_mode = useMemo(() => {
    return (
      regular_messages.length > 0 &&
      regular_messages.every((m) => is_dark_mode_message(m.id))
    );
  }, [regular_messages, is_dark_mode_message]);

  const toggle_all_dark_mode = useCallback(() => {
    const next_value = !all_dark_mode;

    set_all_dark_mode(
      regular_messages.map((m) => m.id),
      next_value,
    );
  }, [all_dark_mode, regular_messages, set_all_dark_mode]);

  const has_unread = unread_count > 0;

  useEffect(() => {
    on_expand_state_change?.({ all_expanded, all_collapsed, has_unread });
  }, [on_expand_state_change, all_expanded, all_collapsed, has_unread]);

  useImperativeHandle(
    ref,
    () => ({
      expand_all,
      collapse_all,
      mark_all_read: handle_mark_all_read,
      toggle_all_dark_mode,
      get all_expanded() {
        return all_expanded;
      },
      get all_collapsed() {
        return all_collapsed;
      },
      get has_unread() {
        return unread_count > 0;
      },
      get all_dark_mode() {
        return all_dark_mode;
      },
    }),
    [
      expand_all,
      collapse_all,
      handle_mark_all_read,
      toggle_all_dark_mode,
      all_expanded,
      all_collapsed,
      unread_count,
      all_dark_mode,
    ],
  );

  const open_reply_ref = useRef<DecryptedThreadMessage | null>(null);
  const shown_reply_id_ref = useRef<string | null>(null);

  if (
    !inline_reply_msg ||
    !open_reply_ref.current ||
    message_keys.get(inline_reply_msg.id) !== open_reply_ref.current.id
  ) {
    open_reply_ref.current = inline_reply_msg ?? null;
  }

  const opened_reply = open_reply_ref.current;
  const open_reply =
    opened_reply && on_close_inline_reply
      ? resolve_open_reply_target(
          opened_reply,
          regular_messages,
          message_keys,
          shown_reply_id_ref.current === opened_reply.id,
        )
      : null;

  if (open_reply && !open_reply.is_removed) {
    shown_reply_id_ref.current = opened_reply!.id;
  }

  const open_reply_anchor_id = open_reply?.anchor.id;

  useEffect(() => {
    if (!open_reply_anchor_id) return;

    manually_opened.current.add(open_reply_anchor_id);
    set_expanded_ids((prev) =>
      prev.has(open_reply_anchor_id)
        ? prev
        : new Set(prev).add(open_reply_anchor_id),
    );
  }, [open_reply_anchor_id]);

  const hidden_ids = useMemo(() => {
    if (hidden_count === 0) return null;

    const ids = new Set<string>();

    for (let i = 1; i <= hidden_count; i++) {
      ids.add(display_messages[i].id);
    }

    if (open_reply_anchor_id) ids.delete(open_reply_anchor_id);

    return ids;
  }, [display_messages, hidden_count, open_reply_anchor_id]);
  const first_hidden_id = display_messages.find((msg) =>
    hidden_ids?.has(msg.id),
  )?.id;

  useEffect(() => {
    if (!hidden_ids) return;
    if ([...hidden_ids].some((id) => expanded_ids.has(id))) {
      set_hidden_group_revealed(true);
    }
  }, [hidden_ids, expanded_ids]);

  const is_unsolicited = is_unsolicited_conversation(
    regular_messages,
    conversation_size,
    preferences.conversation_grouping,
  );
  const render_message = (msg: DecryptedThreadMessage, display_idx: number) => {
    const is_last =
      msg.id === regular_messages[regular_messages.length - 1]?.id;

    return (
      <ThreadMessageBlock
        key={message_keys.get(msg.id) ?? msg.id}
        disable_auto_dark_mode={is_dark_mode_opted_out(msg.id)}
        external_content_mode={external_content_mode}
        folders={folder_options}
        force_dark_mode={is_dark_mode_message(msg.id)}
        is_expanded={expanded_ids.has(msg.id)}
        is_last_in_thread={
          regular_messages.length > 1 &&
          msg.id === regular_messages[regular_messages.length - 1].id
        }
        is_last_displayed={display_idx === display_messages.length - 1}
        is_own_message={
          (msg.item_type === "sent" || msg.is_external === false) &&
          !has_sender_identity_doubt(msg) &&
          same_address_ignoring_dots(msg.sender_email, current_user_email)
        }
        is_read={read_ids.has(msg.id)}
        is_reply={
          preferences.conversation_order === "desc"
            ? display_idx < display_messages.length - 1
            : display_idx > 0
        }
        is_single_message={regular_messages.length === 1}
        is_unsolicited={is_unsolicited}
        is_starred={starred_ids.has(msg.id)}
        island_ref={
          msg.id === scroll_target_id || msg.id === main_email_id
            ? (el: HTMLDivElement | null) => {
                if (msg.id === scroll_target_id) scroll_target_ref.current = el;
                if (msg.id === main_email_id) main_island_ref.current = el;
              }
            : undefined
        }
        loaded_content_types={granted_content_types(
          remote_content_grants,
          msg.id,
        )}
        message={msg}
        message_folder_tokens={applied_folders.get(msg.id)}
        on_archive={on_archive}
        on_block_sender={on_block_sender}
        on_external_content_detected={on_external_content_detected}
        on_forward={on_forward}
        on_load_external_content={on_load_external_content}
        on_manual_unsubscribed={is_last ? on_manual_unsubscribed : undefined}
        on_move_to_folder={handle_move_to_folder}
        on_not_spam={on_not_spam}
        on_spam={on_spam}
        on_print={on_print}
        on_reply={on_reply}
        on_reply_all={on_reply_all}
        on_report_phishing={on_report_phishing}
        on_star_toggle={() => toggle_star(msg)}
        on_toggle={() => toggle(msg)}
        on_toggle_dark_mode={(value) => toggle_dark_mode(msg.id, value)}
        on_toggle_read={() => toggle_read(msg)}
        on_trash={on_trash}
        on_unsubscribe={is_last ? on_unsubscribe : undefined}
        on_view_source={on_view_source}
        preloaded_sanitized={preloaded_sanitized?.get(msg.id)}
        related_message_ids={related_ids_by_message.get(msg.id)}
        show_inline_reply={open_reply?.anchor.id === msg.id}
        size_bytes={size_bytes}
        unsubscribe_sender={is_last ? unsubscribe_sender : undefined}
        unsubscribe_url={is_last ? unsubscribe_url : undefined}
      />
    );
  };

  const rows: { key: string; node: React.ReactNode }[] = [];

  display_messages.forEach((msg, idx) => {
    if (hidden_ids?.has(msg.id)) {
      if (msg.id === first_hidden_id) {
        rows.push({
          key: "hidden_group",
          node: (
            <button
              aria-expanded={false}
              aria-label={t("mail.more_messages_count", {
                count: hidden_ids.size,
              })}
              className="flex w-full cursor-pointer select-none items-center gap-1.5 px-4 py-3 text-[13px] font-medium text-txt-secondary transition-colors hover:bg-[var(--aster-island-hover)] hover:text-txt-primary focus:outline-none focus-visible:bg-[var(--aster-island-hover)]"
              type="button"
              onClick={() => set_hidden_group_revealed(true)}
            >
              {t("mail.more_messages_count", { count: hidden_ids.size })}
              <ChevronDownIcon className="h-4 w-4" />
            </button>
          ),
        });
      }

      return;
    }

    rows.push({
      key: message_keys.get(msg.id) ?? msg.id,
      node: render_message(msg, idx),
    });

    if (open_reply?.anchor.id === msg.id) {
      rows.push({
        key: "inline_reply",
        node: (
          <ThreadInlineReply
            key={opened_reply!.id}
            existing_draft={existing_draft}
            inline_mode={inline_mode ?? "reply"}
            is_external={inline_reply_is_external}
            message={open_reply.source}
            omit_quote={open_reply.is_removed}
            on_close={on_close_inline_reply!}
            on_draft_saved={on_draft_saved}
            on_set_inline_mode={on_set_inline_mode}
            original_rfc_message_id={resolve_reply_references(
              open_reply.reply_target,
              regular_messages,
            )}
            reply_target_id={open_reply.reply_target.id}
            thread_token={inline_reply_thread_token}
          />
        ),
      });
    }
  });

  const lone_pending_sibling =
    regular_messages.length === 1 &&
    pending_earlier_count === 1 &&
    (thread_message_count ?? 1) <= 1;

  const is_own_received_copy =
    lone_pending_sibling &&
    regular_messages[0].item_type === "received" &&
    !!current_user_email &&
    regular_messages[0].sender_email.toLowerCase() ===
      current_user_email.toLowerCase();

  if (pending_earlier_count > 0 && !is_own_received_copy) {
    const is_desc = preferences.conversation_order === "desc";
    const kinds: ("message" | "group")[] =
      regular_messages.length > 1
        ? ["message"]
        : pending_earlier_count + 1 > MAX_UNFOLDED_COUNT
          ? is_desc
            ? ["group", "message", "message"]
            : ["message", "group", "message"]
          : Array.from({ length: pending_earlier_count }, () => "message");
    const placeholders = kinds.map((kind, idx) => ({
      key: `pending_${idx}`,
      node: (
        <div
          aria-hidden="true"
          className={kind === "group" ? "h-[42px]" : "h-[68px]"}
        >
          {kind === "message" && (
            <div className="flex h-full items-center gap-3 px-4">
              <Skeleton className="size-8 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-3.5 w-32 max-w-full" />
                <Skeleton className="h-3 w-3/5" />
              </div>
            </div>
          )}
        </div>
      ),
    }));

    if (is_desc || lone_pending_sibling) rows.push(...placeholders);
    else rows.unshift(...placeholders);
  }

  if (footer) {
    rows.push({ key: "footer", node: footer });
  }

  return (
    <div ref={list_root_ref} className="flex flex-col gap-2">
      {(thread_message_count ?? regular_messages.length) > 1 &&
        !hide_counter && (
          <div className="flex items-center justify-end px-1">
            <span className="text-[11px] text-txt-muted">
              {thread_message_count ?? regular_messages.length}{" "}
              {t("mail.messages_label")}
            </span>
          </div>
        )}
      <Island className="thread_island overflow-hidden">
        {rows.map((row, idx) => (
          <Fragment key={row.key}>
            {idx > 0 && <IslandDivider />}
            {row.node}
          </Fragment>
        ))}
      </Island>
      <div ref={send_anchor_ref} />
    </div>
  );
});
