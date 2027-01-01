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
import { is_tablet_layout } from "@/lib/tablet_layout";
import type { EditDraftData } from "@/components/compose/compose_manager";
import type { SettingsSection } from "@/components/settings/settings_content";
import type { FolderModalData } from "@/components/layout/sidebar/sidebar_folders";
import type { InboxEmailFolder } from "@/types/email";
import type {
  TagModalAction,
  TagModalData,
} from "@/components/layout/sidebar/sidebar_tags";
import type { ReactNode } from "react";
import type { SidebarBlockId, SidebarSegment } from "@/lib/sidebar_order";

import {
  Fragment,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
  useMemo,
  memo,
  startTransition,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  MobileMenuButtonView,
  SidebarAsideView,
  SidebarCloseButton,
  SidebarRailOpenButton,
  SidebarScrollAreaView,
  SidebarTopBarView,
} from "@aster/ui";

import { use_sidebar_navigate } from "@/components/layout/sidebar/sidebar_navigation";
import { ShareModal } from "@/components/modals/share_modal";
import { CreateFolderModal } from "@/components/folders/create_folder_modal";
import { FolderManagementModal } from "@/components/folders/folder_management_modal";
import { FolderPasswordModal } from "@/components/folders/folder_password_modal";
import { CreateTagModal } from "@/components/tags/create_tag_modal";
import { TagManagementModal } from "@/components/tags/tag_management_modal";
import { ContactsModal } from "@/components/modals/contacts_modal";
import { use_mail_stats } from "@/hooks/use_mail_stats";
import { use_spam_unread_count } from "@/hooks/use_spam_unread_count";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { use_folders, partition_folders_by_parent } from "@/hooks/use_folders";
import { use_tags } from "@/hooks/use_tags";
import { SidebarNavSection } from "@/components/layout/sidebar/sidebar_nav_section";
import { SidebarFolders } from "@/components/layout/sidebar/sidebar_folders";
import { SidebarTags } from "@/components/layout/sidebar/sidebar_tags";
import { SidebarAliases } from "@/components/layout/sidebar/sidebar_aliases";
import { resolve_sidebar_order, sidebar_segments } from "@/lib/sidebar_order";
import { SidebarAccountSwitcher } from "@/components/layout/sidebar/sidebar_account_switcher";
import { RailTipLayer } from "@/components/layout/sidebar/rail_tip_layer";
import { SidebarFrame } from "@/components/layout/sidebar/sidebar_frame";
import { use_sidebar_aliases } from "@/hooks/use_sidebar_aliases";
import { use_preferences } from "@/contexts/preferences_context";
import { use_sidebar_show_all } from "@/components/layout/sidebar/use_sidebar_show_all";
import { SidebarComposeButton } from "@/components/layout/sidebar/sidebar_compose_button";
import { cache_sidebar_state } from "@/services/api/preferences";
import { preload_compose_window } from "@/components/compose/compose_manager";
import {
  is_lockdown_enabled,
  LOCKDOWN_CHANGED_EVENT,
} from "@/services/lockdown_store";
import {
  dispatch_auto_open_create_alias,
  request_auto_open_create_alias,
} from "@/components/settings/aliases/create_alias_request";
import {
  dispatch_alias_settings_request,
  request_alias_settings,
} from "@/components/settings/aliases/manage_alias_request";

function LockdownBanner({
  on_settings_click,
  is_collapsed,
  user_id,
}: {
  on_settings_click: (section?: SettingsSection) => void;
  is_collapsed: boolean;
  user_id: string;
}) {
  const { t } = use_i18n();
  const [active, set_active] = useState(() => is_lockdown_enabled(user_id));

  useEffect(() => {
    const update = () => set_active(is_lockdown_enabled(user_id));
    const on_storage = (e: StorageEvent) => {
      if (e.key?.startsWith("aster:lockdown:")) update();
    };

    update();
    window.addEventListener("storage", on_storage);
    window.addEventListener(LOCKDOWN_CHANGED_EVENT, update);

    return () => {
      window.removeEventListener("storage", on_storage);
      window.removeEventListener(LOCKDOWN_CHANGED_EVENT, update);
    };
  }, [user_id]);

  if (!active || is_collapsed) return null;

  return (
    <button
      className="ms-3 me-3 md:me-1 mb-2 flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--aster-radius-item)] bg-[color-mix(in_srgb,var(--color-danger)_10%,transparent)] text-[var(--color-danger)] text-xs font-medium hover:bg-[color-mix(in_srgb,var(--color-danger)_15%,transparent)] transition-colors"
      type="button"
      onClick={() => on_settings_click("security")}
    >
      <span>{t("settings.lockdown_badge")}</span>
    </button>
  );
}

interface SidebarProps {
  on_settings_click: (section?: SettingsSection) => void;
  on_modal_open?: () => void;
  on_nav_click?: () => void;
  on_compose: (initial_to?: string) => void;
  on_draft_click_compose?: (draft: EditDraftData) => void;
  edit_draft?: EditDraftData | null;
  is_mobile_open?: boolean;
  on_mobile_toggle?: () => void;
  is_search_active?: boolean;
  on_drop_to_folder?: (
    email_ids: string[],
    folder_token: string,
    folder_name: string,
    previous_folders?: InboxEmailFolder[],
  ) => void;
  on_drop_to_tag?: (
    email_ids: string[],
    tag_token: string,
    tag_name: string,
  ) => void;
}

export const MobileMenuButton = ({ on_click }: { on_click: () => void }) => {
  const { t } = use_i18n();

  return (
    <MobileMenuButtonView label={t("common.open_menu")} on_click={on_click} />
  );
};

const sidebar_base = ({
  on_settings_click,
  on_modal_open,
  on_nav_click,
  on_compose,
  on_draft_click_compose,
  edit_draft,
  is_mobile_open = false,
  on_mobile_toggle,
  is_search_active = false,
  on_drop_to_folder,
  on_drop_to_tag,
}: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const sidebar_navigate = use_sidebar_navigate(navigate, location);
  const contacts_group_param =
    location.pathname === "/contacts"
      ? new URLSearchParams(location.search).get("group")
      : null;
  const { user } = use_auth();
  const { t } = use_i18n();
  const { stats, has_initialized } = use_mail_stats();
  const spam_unread = use_spam_unread_count(stats.spam);
  const {
    state: folders_state,
    unread_counts: folder_unread_counts,
    reorder_folders,
    sort_folders_a_z,
    refresh: refresh_folders,
  } = use_folders();
  const { preferences, update_preference } = use_preferences();
  const show_label_unread = preferences.sidebar_label_unread_count === true;
  const {
    state: tags_state,
    unread_counts: tag_unread_counts,
    refresh: refresh_tags,
    reorder_tags,
    sort_tags_a_z,
  } = use_tags({ track_unread: show_label_unread });
  const {
    sidebar_aliases: aliases,
    sidebar_hidden_aliases: hidden_aliases,
    can_move_alias,
    move_alias,
    set_alias_hidden,
    is_loading: aliases_loading,
    load_failed: aliases_load_failed,
    unread_counts: alias_unread_counts,
    refresh: refresh_aliases,
  } = use_sidebar_aliases();

  const inbox_token = useMemo(
    () =>
      folders_state.folders.find((f) => f.folder_type === "inbox")
        ?.folder_token,
    [folders_state.folders],
  );

  const { pinned: inbox_pinned_folders, rest: sidebar_folders } = useMemo(
    () => partition_folders_by_parent(folders_state.folders, inbox_token),
    [folders_state.folders, inbox_token],
  );

  const [is_mobile, set_is_mobile] = useState(false);
  const [is_tablet, set_is_tablet] = useState(false);
  const [force_expanded, set_force_expanded] = useState(false);

  useEffect(() => {
    const check_breakpoints = () => {
      const width = window.innerWidth;

      set_is_mobile(width < 768);
      set_is_tablet(is_tablet_layout(width));
    };

    check_breakpoints();
    window.addEventListener("resize", check_breakpoints);

    return () => window.removeEventListener("resize", check_breakpoints);
  }, []);

  useEffect(() => {
    if (!is_tablet) {
      set_force_expanded(false);
    }
  }, [is_tablet, preferences.sidebar_minimized]);

  useEffect(() => {
    if (!force_expanded) return;

    const close_temporary_sidebar = (event: Event) => {
      event.preventDefault();
      set_force_expanded(false);
    };

    window.addEventListener(
      "astermail:sidebar-toggle",
      close_temporary_sidebar,
    );

    return () =>
      window.removeEventListener(
        "astermail:sidebar-toggle",
        close_temporary_sidebar,
      );
  }, [force_expanded]);

  const forced_collapse =
    is_tablet || ((preferences.sidebar_minimized ?? false) && !is_mobile);
  const is_collapsed = forced_collapse && !force_expanded;
  const shows_close_button =
    (is_mobile && !!on_mobile_toggle) ||
    (!is_mobile && forced_collapse && !is_collapsed);

  const get_initial_selected_item = () => {
    const path = location.pathname;
    const path_to_item: Record<string, string> = {
      "/": "inbox",
      "/all": "all",
      "/starred": "starred",
      "/sent": "sent",
      "/drafts": "drafts",
      "/scheduled": "scheduled",
      "/snoozed": "snoozed",
      "/archive": "archive",
      "/spam": "spam",
      "/trash": "trash",
      "/contacts": "contacts",
      "/calendar": "calendar",
      "/subscriptions": "subscriptions",
    };

    if (path.startsWith("/email/")) {
      return (location.state as { from_view?: string })?.from_view || "inbox";
    }

    if (path.startsWith("/folder/")) {
      const folder_token = decodeURIComponent(path.replace("/folder/", ""));

      return `folder-${folder_token}`;
    }

    if (path.startsWith("/tag/")) {
      const tag_token = decodeURIComponent(path.replace("/tag/", ""));

      return `tag-${tag_token}`;
    }

    if (path.startsWith("/alias/")) {
      const alias_address = decodeURIComponent(path.replace("/alias/", ""));

      return `alias-${alias_address}`;
    }

    if (path === "/contacts") {
      const group_id = new URLSearchParams(location.search).get("group");

      if (group_id) return `contact-group-${group_id}`;
    }

    return path_to_item[path] || "inbox";
  };

  const [selected_item, set_selected_item] = useState(
    get_initial_selected_item(),
  );
  const effective_selected = is_search_active
    ? null
    : get_initial_selected_item();
  const [indicator_style, set_indicator_style] = useState({});
  const [is_share_open, set_is_share_open] = useState(false);
  const [is_create_folder_open, set_is_create_folder_open] = useState(false);
  const [create_folder_parent_token, set_create_folder_parent_token] = useState<
    string | undefined
  >(undefined);
  const [is_contacts_open, set_is_contacts_open] = useState(false);
  const [folder_modal_action, set_folder_modal_action] = useState<
    "encrypt" | "rename" | "recolor" | "delete" | "move" | null
  >(null);
  const [selected_folder_for_modal, set_selected_folder_for_modal] =
    useState<FolderModalData | null>(null);
  const {
    folders_expanded,
    labels_expanded,
    aliases_expanded,
    set_folders_expanded,
    set_labels_expanded,
    set_aliases_expanded,
  } = use_sidebar_show_all();
  const [is_create_tag_open, set_is_create_tag_open] = useState(false);
  const [tag_modal_action, set_tag_modal_action] =
    useState<TagModalAction | null>(null);
  const [create_tag_parent_token, set_create_tag_parent_token] = useState<
    string | undefined
  >(undefined);
  const [selected_tag_for_modal, set_selected_tag_for_modal] =
    useState<TagModalData | null>(null);
  const [password_modal_folder, set_password_modal_folder] = useState<{
    folder_id: string;
    folder_name: string;
    folder_token: string;
    mode: "setup" | "unlock" | "settings";
  } | null>(null);

  const storage_percentage = useMemo(() => {
    const total = stats.storage_total_bytes;

    if (!Number.isFinite(total) || total <= 0) return 0;
    const used = stats.storage_used_bytes || 0;

    if (!Number.isFinite(used)) return 0;

    return Math.min(100, (used / total) * 100);
  }, [stats.storage_used_bytes, stats.storage_total_bytes]);

  const inbox_ref = useRef<HTMLButtonElement>(null);
  const all_mail_ref = useRef<HTMLButtonElement>(null);
  const starred_ref = useRef<HTMLButtonElement>(null);
  const sent_ref = useRef<HTMLButtonElement>(null);
  const drafts_ref = useRef<HTMLButtonElement>(null);
  const scheduled_ref = useRef<HTMLButtonElement>(null);
  const snoozed_ref = useRef<HTMLButtonElement>(null);
  const archive_ref = useRef<HTMLButtonElement>(null);
  const spam_ref = useRef<HTMLButtonElement>(null);
  const trash_ref = useRef<HTMLButtonElement>(null);
  const contacts_ref = useRef<HTMLButtonElement>(null);
  const subscriptions_ref = useRef<HTMLButtonElement>(null);
  const container_ref = useRef<HTMLDivElement>(null);
  const folder_refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tag_refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const alias_refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const create_alias_timer_ref = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const manage_alias_timer_ref = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  useEffect(
    () => () => {
      if (create_alias_timer_ref.current !== null) {
        clearTimeout(create_alias_timer_ref.current);
      }
      if (manage_alias_timer_ref.current !== null) {
        clearTimeout(manage_alias_timer_ref.current);
      }
    },
    [],
  );

  const handle_folder_lock = useCallback(
    (folder: FolderModalData, password_set: boolean) => {
      if (password_set) {
        set_password_modal_folder({
          folder_id: folder.folder_id,
          folder_name: folder.folder_name,
          folder_token: folder.folder_token,
          mode: "settings",
        });
      } else {
        set_password_modal_folder({
          folder_id: folder.folder_id,
          folder_name: folder.folder_name,
          folder_token: folder.folder_token,
          mode: "setup",
        });
      }
    },
    [],
  );

  const handle_folder_modal = useCallback(
    (
      folder: FolderModalData,
      action: "rename" | "recolor" | "delete" | "move",
    ) => {
      set_selected_folder_for_modal(folder);
      set_folder_modal_action(action);
    },
    [],
  );

  const close_folder_modal = useCallback(() => {
    set_folder_modal_action(null);
    set_selected_folder_for_modal(null);
  }, []);

  const handle_folder_deleted = useCallback(() => {
    if (
      selected_folder_for_modal?.folder_token &&
      location.pathname ===
        `/folder/${encodeURIComponent(selected_folder_for_modal.folder_token)}`
    ) {
      navigate("/");
    }
  }, [selected_folder_for_modal, location.pathname, navigate]);

  const handle_tag_modal = useCallback(
    (tag: TagModalData, action: TagModalAction) => {
      set_selected_tag_for_modal(tag);
      set_tag_modal_action(action);
    },
    [],
  );

  const close_tag_modal = useCallback(() => {
    set_tag_modal_action(null);
    set_selected_tag_for_modal(null);
  }, []);

  const handle_tag_deleted = useCallback(() => {
    if (
      selected_tag_for_modal?.tag_token &&
      location.pathname ===
        `/tag/${encodeURIComponent(selected_tag_for_modal.tag_token)}`
    ) {
      navigate("/");
    }
  }, [selected_tag_for_modal, location.pathname, navigate]);

  useEffect(() => {
    const path = location.pathname;
    const path_to_item: Record<string, string> = {
      "/": "inbox",
      "/all": "all",
      "/starred": "starred",
      "/sent": "sent",
      "/drafts": "drafts",
      "/scheduled": "scheduled",
      "/snoozed": "snoozed",
      "/archive": "archive",
      "/spam": "spam",
      "/trash": "trash",
      "/contacts": "contacts",
      "/calendar": "calendar",
      "/subscriptions": "subscriptions",
    };

    if (path.startsWith("/email/")) {
      const from_view =
        (location.state as { from_view?: string })?.from_view || "inbox";

      set_selected_item(from_view);
    } else if (path.startsWith("/folder/")) {
      const folder_token = decodeURIComponent(path.replace("/folder/", ""));

      set_selected_item(`folder-${folder_token}`);
    } else if (path.startsWith("/tag/")) {
      const tag_token = decodeURIComponent(path.replace("/tag/", ""));

      set_selected_item(`tag-${tag_token}`);
    } else if (path.startsWith("/alias/")) {
      const alias_address = decodeURIComponent(path.replace("/alias/", ""));

      set_selected_item(`alias-${alias_address}`);
    } else if (path === "/contacts" && contacts_group_param) {
      set_selected_item(`contact-group-${contacts_group_param}`);
    } else {
      const item = path_to_item[path] || "inbox";

      set_selected_item(item);
    }
  }, [location.pathname, location.state, contacts_group_param]);

  useEffect(() => {
    const handle_navigate = (e: Event) => {
      const path = (e as CustomEvent<string>).detail;

      if (path) navigate(path);
    };

    window.addEventListener("astermail:navigate", handle_navigate);

    return () =>
      window.removeEventListener("astermail:navigate", handle_navigate);
  }, [navigate]);

  const indicator_style_ref = useRef<{
    top: number;
    height: number;
    opacity: number;
  } | null>(null);

  const recalculate_indicator = useCallback(() => {
    const refs_map: Record<string, React.RefObject<HTMLButtonElement>> = {
      inbox: inbox_ref,
      all: all_mail_ref,
      starred: starred_ref,
      sent: sent_ref,
      drafts: drafts_ref,
      scheduled: scheduled_ref,
      snoozed: snoozed_ref,
      archive: archive_ref,
      spam: spam_ref,
      trash: trash_ref,
      contacts: contacts_ref,
      subscriptions: subscriptions_ref,
    };

    let target_button: HTMLElement | null = null;

    const selected_ref = refs_map[selected_item];

    if (selected_ref?.current) {
      target_button = selected_ref.current;
    } else if (selected_item.startsWith("folder-")) {
      const folder_token = selected_item.replace("folder-", "");

      target_button = folder_refs.current[folder_token] || null;
    } else if (selected_item.startsWith("tag-")) {
      const tag_token = selected_item.replace("tag-", "");

      target_button = tag_refs.current[tag_token] || null;
    } else if (selected_item.startsWith("alias-")) {
      const alias_address = selected_item.replace("alias-", "");

      target_button = alias_refs.current[alias_address] || null;
    }

    if (target_button && container_ref.current) {
      const button_rect = target_button.getBoundingClientRect();
      const container_rect = container_ref.current.getBoundingClientRect();
      const new_top = Math.round(button_rect.top - container_rect.top);
      const new_height = Math.round(button_rect.height);
      const prev = indicator_style_ref.current;

      if (
        !prev ||
        prev.top !== new_top ||
        prev.height !== new_height ||
        prev.opacity !== 1
      ) {
        indicator_style_ref.current = {
          top: new_top,
          height: new_height,
          opacity: 1,
        };
        set_indicator_style({
          transform: `translateY(${new_top}px)`,
          height: new_height,
          opacity: 1,
        });
      }
    } else if (!target_button) {
      const prev = indicator_style_ref.current;

      if (!prev || prev.opacity !== 0) {
        indicator_style_ref.current = {
          top: prev?.top ?? 0,
          height: prev?.height ?? 0,
          opacity: 0,
        };
        set_indicator_style((s) => ({ ...s, opacity: 0 }));
      }
    }
  }, [selected_item, is_collapsed]);

  useLayoutEffect(() => {
    recalculate_indicator();
  }, [
    recalculate_indicator,
    folders_state.folders,
    tags_state.tags,
    aliases,
    preferences.sidebar_more_collapsed,
    preferences.sidebar_folders_collapsed,
    preferences.sidebar_labels_collapsed,
    preferences.sidebar_aliases_collapsed,
    preferences.sidebar_folders_show_all,
    preferences.sidebar_labels_show_all,
    preferences.sidebar_aliases_show_all,
    preferences.sidebar_section_order,
    preferences.sidebar_item_order,
    preferences.sidebar_hidden_items,
  ]);

  useEffect(() => {
    if (!container_ref.current) return;

    let raf_id: number;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(raf_id);
      raf_id = requestAnimationFrame(recalculate_indicator);
    });

    observer.observe(container_ref.current);

    return () => {
      cancelAnimationFrame(raf_id);
      observer.disconnect();
    };
  }, [recalculate_indicator]);

  useEffect(() => {
    if (edit_draft?.id && on_draft_click_compose) {
      on_draft_click_compose(edit_draft);
    }
  }, [edit_draft]);

  const retry_folders = useCallback(() => {
    void refresh_folders();
  }, [refresh_folders]);

  const retry_tags = useCallback(() => {
    void refresh_tags();
  }, [refresh_tags]);

  const retry_aliases = useCallback(() => {
    void refresh_aliases();
  }, [refresh_aliases]);

  const create_sublabel = useCallback((parent_token: string) => {
    set_create_tag_parent_token(parent_token);
    set_is_create_tag_open(true);
  }, []);

  const hide_alias = useCallback(
    (alias_id: string) => {
      void set_alias_hidden(alias_id, true).then((ok) => {
        show_toast(
          ok
            ? t("common.alias_hidden_from_sidebar_toast")
            : t("common.something_went_wrong_try_again"),
          ok ? "success" : "error",
        );
      });
    },
    [set_alias_hidden, t],
  );

  const shift_alias = useCallback(
    (alias_id: string, direction: Parameters<typeof move_alias>[1]) => {
      void move_alias(alias_id, direction).then((ok) => {
        if (!ok) {
          show_toast(t("common.something_went_wrong_try_again"), "error");
        }
      });
    },
    [move_alias, t],
  );

  const create_alias = useCallback(() => {
    request_auto_open_create_alias();
    on_settings_click("aliases");

    if (create_alias_timer_ref.current !== null) {
      clearTimeout(create_alias_timer_ref.current);
    }

    create_alias_timer_ref.current = setTimeout(() => {
      create_alias_timer_ref.current = null;
      dispatch_auto_open_create_alias();
    }, 100);
  }, [on_settings_click]);

  const manage_alias = useCallback(
    (alias_id: string) => {
      request_alias_settings(alias_id);
      on_settings_click("aliases");

      if (manage_alias_timer_ref.current !== null) {
        clearTimeout(manage_alias_timer_ref.current);
      }

      manage_alias_timer_ref.current = setTimeout(() => {
        manage_alias_timer_ref.current = null;
        dispatch_alias_settings_request();
      }, 100);
    },
    [on_settings_click],
  );

  const handle_nav_click = useCallback(
    (callback: () => void) => {
      if (on_nav_click) startTransition(on_nav_click);
      callback();
      if (is_mobile && on_mobile_toggle) {
        on_mobile_toggle();
      }
      if (!is_mobile && !is_tablet) {
        set_force_expanded(false);
      }
    },
    [on_nav_click, is_mobile, is_tablet, on_mobile_toggle],
  );

  const toggle_more_collapsed = useCallback(() => {
    const next = !preferences.sidebar_more_collapsed;

    cache_sidebar_state("sidebar_more_collapsed", next);
    update_preference("sidebar_more_collapsed", next, true);
  }, [preferences.sidebar_more_collapsed, update_preference]);

  const toggle_folders_collapsed = useCallback(() => {
    const next = !preferences.sidebar_folders_collapsed;

    cache_sidebar_state("sidebar_folders_collapsed", next);
    update_preference("sidebar_folders_collapsed", next, true);
  }, [preferences.sidebar_folders_collapsed, update_preference]);

  const toggle_labels_collapsed = useCallback(() => {
    const next = !preferences.sidebar_labels_collapsed;

    cache_sidebar_state("sidebar_labels_collapsed", next);
    update_preference("sidebar_labels_collapsed", next, true);
  }, [preferences.sidebar_labels_collapsed, update_preference]);

  const toggle_aliases_collapsed = useCallback(() => {
    const next = !preferences.sidebar_aliases_collapsed;

    cache_sidebar_state("sidebar_aliases_collapsed", next);
    update_preference("sidebar_aliases_collapsed", next, true);
  }, [preferences.sidebar_aliases_collapsed, update_preference]);

  const reveal_section = useCallback(
    (section_collapsed: boolean | undefined, toggle_section: () => void) => {
      set_force_expanded(true);
      if (section_collapsed) toggle_section();
    },
    [],
  );

  const reveal_folders = useCallback(
    () =>
      reveal_section(
        preferences.sidebar_folders_collapsed,
        toggle_folders_collapsed,
      ),
    [
      reveal_section,
      preferences.sidebar_folders_collapsed,
      toggle_folders_collapsed,
    ],
  );

  const reveal_labels = useCallback(
    () =>
      reveal_section(
        preferences.sidebar_labels_collapsed,
        toggle_labels_collapsed,
      ),
    [
      reveal_section,
      preferences.sidebar_labels_collapsed,
      toggle_labels_collapsed,
    ],
  );

  const reveal_aliases = useCallback(
    () =>
      reveal_section(
        preferences.sidebar_aliases_collapsed,
        toggle_aliases_collapsed,
      ),
    [
      reveal_section,
      preferences.sidebar_aliases_collapsed,
      toggle_aliases_collapsed,
    ],
  );

  const SIDEBAR_MIN_WIDTH = 200;
  const SIDEBAR_MAX_WIDTH = 360;
  const SIDEBAR_DEFAULT_WIDTH = 256;
  const desired_width = preferences.sidebar_width ?? SIDEBAR_DEFAULT_WIDTH;
  const expanded_width = Math.min(
    SIDEBAR_MAX_WIDTH,
    Math.max(SIDEBAR_MIN_WIDTH, desired_width),
  );

  const segments = sidebar_segments(
    resolve_sidebar_order(
      preferences.sidebar_item_order,
      preferences.sidebar_section_order,
    ),
    preferences.sidebar_hidden_items,
  );

  const render_items = (
    segment: Extract<SidebarSegment, { kind: "items" }>,
    is_first: boolean,
  ) => (
    <SidebarNavSection
      all_mail_ref={all_mail_ref}
      archive_ref={archive_ref}
      contacts_ref={contacts_ref}
      drafts_ref={drafts_ref}
      effective_selected={effective_selected}
      handle_nav_click={handle_nav_click}
      inbox_children_slot={
        inbox_pinned_folders.length > 0 ? (
          <SidebarFolders
            folders_expanded
            account_id={user?.id ?? ""}
            effective_selected={effective_selected}
            folder_refs={folder_refs}
            folder_unread_counts={folder_unread_counts}
            all_folders={folders_state.folders}
            folders={inbox_pinned_folders}
            handle_folder_lock={handle_folder_lock}
            handle_folder_modal={handle_folder_modal}
            handle_nav_click={handle_nav_click}
            is_collapsed={is_collapsed}
            is_loading={folders_state.is_loading}
            navigate={sidebar_navigate}
            on_drop_emails={on_drop_to_folder}
            reorder_folders={reorder_folders}
            set_create_folder_parent_token={set_create_folder_parent_token}
            set_folders_expanded={set_folders_expanded}
            set_is_create_folder_open={set_is_create_folder_open}
            set_password_modal_folder={set_password_modal_folder}
            set_selected_item={set_selected_item}
            variant="pinned"
          />
        ) : undefined
      }
      inbox_ref={inbox_ref}
      is_first={is_first}
      is_collapsed={is_collapsed}
      item_ids={segment.items}
      more_ids={segment.more}
      navigate={sidebar_navigate}
      on_toggle_section={toggle_more_collapsed}
      scheduled_ref={scheduled_ref}
      section_collapsed={preferences.sidebar_more_collapsed}
      sent_ref={sent_ref}
      set_selected_item={set_selected_item}
      snoozed_ref={snoozed_ref}
      spam_ref={spam_ref}
      spam_unread={spam_unread}
      starred_ref={starred_ref}
      stats={stats}
      stats_loading={!has_initialized}
      subscriptions_ref={subscriptions_ref}
      trash_ref={trash_ref}
    />
  );

  const section_nodes: Record<SidebarBlockId, ReactNode> = {
    folders: (
      <SidebarFolders
        account_id={user?.id ?? ""}
        effective_selected={effective_selected}
        folder_refs={folder_refs}
        folder_unread_counts={folder_unread_counts}
        all_folders={folders_state.folders}
        folders={sidebar_folders}
        folders_expanded={folders_expanded}
        handle_folder_lock={handle_folder_lock}
        handle_folder_modal={handle_folder_modal}
        handle_nav_click={handle_nav_click}
        is_collapsed={is_collapsed}
        is_loading={folders_state.is_loading}
        load_failed={Boolean(folders_state.error)}
        navigate={sidebar_navigate}
        on_drop_emails={on_drop_to_folder}
        on_retry={retry_folders}
        on_reveal_section={reveal_folders}
        on_toggle_section={toggle_folders_collapsed}
        reorder_folders={reorder_folders}
        section_collapsed={preferences.sidebar_folders_collapsed}
        sort_folders_a_z={sort_folders_a_z}
        set_create_folder_parent_token={set_create_folder_parent_token}
        set_folders_expanded={set_folders_expanded}
        set_is_create_folder_open={set_is_create_folder_open}
        set_password_modal_folder={set_password_modal_folder}
        set_selected_item={set_selected_item}
      />
    ),
    labels: (
      <SidebarTags
        account_id={user?.id ?? ""}
        effective_selected={effective_selected}
        handle_nav_click={handle_nav_click}
        handle_tag_modal={handle_tag_modal}
        is_collapsed={is_collapsed}
        is_loading={tags_state.is_loading}
        labels_expanded={labels_expanded}
        load_failed={Boolean(tags_state.error)}
        navigate={sidebar_navigate}
        on_create_sublabel={create_sublabel}
        on_drop_emails={on_drop_to_tag}
        on_retry={retry_tags}
        on_reveal_section={reveal_labels}
        on_toggle_section={toggle_labels_collapsed}
        reorder_tags={reorder_tags}
        section_collapsed={preferences.sidebar_labels_collapsed}
        set_is_create_tag_open={set_is_create_tag_open}
        set_labels_expanded={set_labels_expanded}
        set_selected_item={set_selected_item}
        sort_tags_a_z={sort_tags_a_z}
        tag_refs={tag_refs}
        tag_unread_counts={show_label_unread ? tag_unread_counts : undefined}
        tags={tags_state.tags}
      />
    ),
    aliases: (
      <SidebarAliases
        alias_refs={alias_refs}
        aliases={aliases}
        aliases_expanded={aliases_expanded}
        can_move_alias={can_move_alias}
        hidden_alias_count={hidden_aliases.length}
        on_hide_alias={hide_alias}
        on_move_alias={shift_alias}
        effective_selected={effective_selected}
        handle_nav_click={handle_nav_click}
        is_collapsed={is_collapsed}
        is_loading={aliases_loading}
        load_failed={aliases_load_failed}
        navigate={sidebar_navigate}
        on_create_alias={create_alias}
        on_manage_alias={manage_alias}
        on_retry={retry_aliases}
        on_reveal_section={reveal_aliases}
        on_settings_click={on_settings_click}
        on_toggle_section={toggle_aliases_collapsed}
        section_collapsed={preferences.sidebar_aliases_collapsed}
        set_aliases_expanded={set_aliases_expanded}
        set_selected_item={set_selected_item}
        unread_counts={alias_unread_counts}
      />
    ),
  };

  const sidebar_content = (
    <div className="contents select-none" data-sidebar-chrome="">
      <SidebarAsideView
        expanded_width={expanded_width}
        is_collapsed={is_collapsed}
        is_mobile={is_mobile}
        label={t("common.main_navigation")}
      >
        <SidebarFrame
          footer={
            <>
              <LockdownBanner
                is_collapsed={is_collapsed}
                on_settings_click={on_settings_click}
                user_id={user?.id ?? ""}
              />
              <SidebarAccountSwitcher
                is_collapsed={is_collapsed}
                on_modal_open={on_modal_open}
                on_settings_click={on_settings_click}
                on_toggle_collapse={
                  is_mobile || is_tablet
                    ? undefined
                    : () => {
                        set_force_expanded(false);
                        update_preference(
                          "sidebar_minimized",
                          !is_collapsed,
                          true,
                        );
                      }
                }
                storage_percentage={storage_percentage}
                storage_total_bytes={
                  has_initialized ? stats.storage_total_bytes : 0
                }
                storage_used_bytes={stats.storage_used_bytes}
              />
            </>
          }
          header={
            <>
              {is_collapsed && is_tablet && (
                <div data-sidebar-head="">
                  <SidebarRailOpenButton
                    label={t("common.open_menu")}
                    on_click={() => set_force_expanded(true)}
                  />
                </div>
              )}
              <SidebarTopBarView
                is_collapsed={is_collapsed}
                is_compact={is_mobile || (forced_collapse && !is_collapsed)}
              >
                {is_mobile && (
                  <img
                    alt="Aster"
                    className="me-auto ms-1 h-[22px] w-auto select-none"
                    draggable={false}
                    src="/text_logo_56.webp"
                  />
                )}
                {is_mobile && on_mobile_toggle && (
                  <SidebarCloseButton
                    label={t("common.close_menu")}
                    on_click={on_mobile_toggle}
                  />
                )}
                {!is_mobile && forced_collapse && !is_collapsed && (
                  <SidebarCloseButton
                    label={t("common.close_menu")}
                    on_click={() => set_force_expanded(false)}
                    type="button"
                  />
                )}
                {shows_close_button && (
                  <div aria-hidden="true" className="h-6" />
                )}
              </SidebarTopBarView>

              <div
                className="contents"
                onFocus={preload_compose_window}
                onPointerEnter={preload_compose_window}
              >
                <SidebarComposeButton
                  is_collapsed={is_collapsed}
                  label={t("mail.compose")}
                  on_click={() => {
                    on_modal_open?.();
                    on_compose();
                  }}
                />
              </div>

              <ShareModal
                is_open={is_share_open}
                on_close={() => set_is_share_open(false)}
                on_compose_to={(email) => on_compose(email)}
              />
              <CreateFolderModal
                initial_parent_token={create_folder_parent_token}
                is_open={is_create_folder_open}
                on_close={() => {
                  set_is_create_folder_open(false);
                  set_create_folder_parent_token(undefined);
                }}
              />
              <ContactsModal
                is_open={is_contacts_open}
                on_close={() => set_is_contacts_open(false)}
                on_compose_to={(email) => {
                  set_is_contacts_open(false);
                  on_compose(email);
                }}
              />
              <FolderManagementModal
                action={folder_modal_action}
                folder_color={
                  selected_folder_for_modal?.folder_color ?? "#3b82f6"
                }
                folder_id={selected_folder_for_modal?.folder_id ?? ""}
                folder_name={selected_folder_for_modal?.folder_name ?? ""}
                hasChildren={selected_folder_for_modal?.hasChildren}
                is_locked={selected_folder_for_modal?.is_locked ?? false}
                is_open={folder_modal_action !== null}
                on_close={close_folder_modal}
                on_deleted={handle_folder_deleted}
              />
              <CreateTagModal
                initial_parent_token={create_tag_parent_token}
                is_open={is_create_tag_open}
                on_close={() => {
                  set_is_create_tag_open(false);
                  set_create_tag_parent_token(undefined);
                }}
              />
              <TagManagementModal
                action={tag_modal_action}
                is_open={tag_modal_action !== null}
                on_close={close_tag_modal}
                on_deleted={handle_tag_deleted}
                tag_color={selected_tag_for_modal?.tag_color ?? "#3b82f6"}
                tag_icon={selected_tag_for_modal?.tag_icon}
                tag_id={selected_tag_for_modal?.tag_id ?? ""}
                tag_name={selected_tag_for_modal?.tag_name ?? ""}
              />
              {password_modal_folder && (
                <FolderPasswordModal
                  folder_id={password_modal_folder.folder_id}
                  folder_name={password_modal_folder.folder_name}
                  is_open={true}
                  mode={password_modal_folder.mode}
                  on_close={() => set_password_modal_folder(null)}
                  on_success={() => {
                    const folder_token = password_modal_folder.folder_token;
                    const mode = password_modal_folder.mode;

                    set_password_modal_folder(null);
                    if (mode === "unlock" || mode === "setup") {
                      set_selected_item(`folder-${folder_token}`);
                      navigate(`/folder/${encodeURIComponent(folder_token)}`);
                    }
                  }}
                />
              )}

              <RailTipLayer />
            </>
          }
          list={
            <SidebarScrollAreaView
              container_ref={container_ref}
              indicator_style={indicator_style}
              is_collapsed={is_collapsed}
              show_indicator={!is_search_active}
            >
              {segments.map((segment, index) => (
                <Fragment key={segment.id}>
                  {segment.kind === "items"
                    ? render_items(segment, index === 0)
                    : section_nodes[segment.id]}
                </Fragment>
              ))}
            </SidebarScrollAreaView>
          }
        />
      </SidebarAsideView>
    </div>
  );

  return (
    <>
      {is_mobile
        ? is_mobile_open && (
            <>
              <div
                className="fixed inset-0 aster_scrim z-40"
                onClick={on_mobile_toggle}
              />
              <div
                className="fixed top-0 start-0 h-full z-50"
                style={{ height: "100dvh" }}
              >
                {sidebar_content}
              </div>
            </>
          )
        : sidebar_content}
    </>
  );
};

export const Sidebar = memo(sidebar_base);
