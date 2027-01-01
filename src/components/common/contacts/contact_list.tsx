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
import type {
  ContactFormData,
  ContactGroup,
  DecryptedContact,
} from "@/types/contacts";
import type { TranslationKey } from "@/lib/i18n";
import type { RefObject } from "react";
import type {
  SortOption,
  FilterOption,
  ViewMode,
} from "@/components/common/hooks/use_contacts_state";

import { StarIcon } from "@/components/icons/theme_icons";
import {
  StarIcon as StarIconSolid,
  MagnifyingGlassIcon,
  SparklesIcon,
  ArrowUpTrayIcon,
  UserPlusIcon,
  ClipboardDocumentIcon,
  ArrowDownTrayIcon,
  TrashIcon,
  PrinterIcon,
  Square2StackIcon,
  UserCircleIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/solid";
import {
  PlusIcon,
  BarsArrowDownIcon,
  BarsArrowUpIcon,
  Bars2Icon,
  Bars3Icon,
  EllipsisHorizontalIcon,
  XMarkIcon,
} from "@heroicons/react/20/solid";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/16/solid";
import { Button, Checkbox, Tooltip } from "@aster/ui";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { ContactListSkeleton } from "@/components/common/contacts/contact_list_skeleton";
import { contact_index_letter } from "@/lib/contact_index_letter";
import { ListEmptyState } from "@/components/common/list_empty_state";
import {
  ContactGroupsPane,
  type ContactsLoadStatus,
} from "@/components/common/contacts/contact_groups_pane";
import { GROUP_VIEW_PARAM } from "@/components/common/contacts/contact_group_members";
import { ContactTrashPane } from "@/components/common/contacts/contact_trash_pane";
import { ContactMergeModal } from "@/components/contacts/contact_merge_modal";
import { ContactBulkCreateModal } from "@/components/contacts/contact_bulk_create_modal";
import { ContactGroupChips } from "@/components/contacts/contact_group_chips";
import { ManageGroupsMenu } from "@/components/contacts/manage_groups_menu";
import { use_contact_groups } from "@/hooks/use_contact_groups";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import {
  count_duplicate_contacts,
  find_duplicate_clusters,
} from "@/lib/contact_duplicates";
import { use_preferences } from "@/contexts/preferences_context";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { ContactAvatar } from "@/components/common/contacts/contact_avatar";
import { cn, format_number } from "@/lib/utils";
import {
  BLANK_LIST_SKELETON_DELAY_MS,
  SKELETON_MIN_VISIBLE_MS,
  use_delayed_flag,
} from "@/hooks/use_delayed_flag";

interface ContactListProps {
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  contacts: DecryptedContact[];
  filtered_contacts: DecryptedContact[];
  selected_contact: DecryptedContact | null;
  set_selected_contact: (contact: DecryptedContact | null) => void;
  selected_ids: Set<string>;
  is_full?: boolean;
  is_loading: boolean;
  error: string | null;
  view_mode: ViewMode;
  set_view_mode: (mode: ViewMode) => void;
  sort_by: SortOption;
  set_sort_by: (sort: SortOption) => void;
  filter_by: FilterOption;
  set_filter_by: (filter: FilterOption) => void;
  filter_label: string;
  sort_label: string;
  focused_index: number;
  copied_field: string | null;
  selection_state: {
    selected_count: number;
    all_selected: boolean;
    some_selected: boolean;
  };
  has_selection: boolean;
  selected_all_favorited: boolean;
  alphabetical_index: Map<string, number>;
  upcoming_birthdays_count: number;
  list_container_ref: RefObject<HTMLDivElement>;
  contact_refs: RefObject<Map<string, HTMLDivElement>>;
  on_add_click: () => void;
  on_import_modal_open: () => void;
  on_toggle_select: (id: string) => void;
  on_toggle_select_all: (ids: string[]) => void;
  on_clear_selection: () => void;
  on_compose_to_selected: () => void;
  on_toggle_favorite_selected: () => void;
  on_copy_emails: () => void;
  on_export_contacts: (
    export_selected: boolean,
    format: "csv" | "vcard",
  ) => void;
  on_delete_selected: () => void;
  on_compose_email: (email: string) => void;
  on_copy: (text: string, field: string) => void;
  on_scroll_to_letter: (letter: string) => void;
  search_query: string;
  trashed_contacts: DecryptedContact[];
  on_print_contacts: () => void;
  on_restore_contact: (contact: DecryptedContact) => void;
  on_delete_forever: (contact: DecryptedContact) => void;
  on_empty_trash: () => void;
  on_contacts_refresh: () => void;
  on_add_selected_to_group: (group: ContactGroup) => void;
  group_filter: string | null;
  on_set_group_filter: (group_id: string | null) => void;
  on_set_group_membership: (group_id: string, should_add: boolean) => void;
  on_set_group_members?: (
    group_id: string,
    contact_ids: string[],
    should_add: boolean,
  ) => Promise<boolean>;
  on_refresh_group_memberships?: () => Promise<boolean> | void;
  selected_contacts: DecryptedContact[];
  on_compose_to_recipients: (recipients: string) => void;
  on_bulk_create: (entries: ContactFormData[]) => Promise<void>;
}

type ContactTab = "contacts" | "frequent" | "other" | "groups" | "trash";

interface GroupDotsProps {
  groups: { id: string; name: string; color?: string | null }[];
  label: string;
}

const GROUP_DOT_FALLBACK = "#94a3b8";

function GroupDots({ groups, label }: GroupDotsProps) {
  if (groups.length === 0) return null;

  const shown = groups.slice(0, 3);
  const names = groups.map((group) => group.name).join(", ");

  return (
    <span
      aria-label={`${label}: ${names}`}
      className="flex items-center gap-0.5 flex-shrink-0"
      title={`${label}: ${names}`}
    >
      {shown.map((group) => (
        <span
          key={group.id}
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: group.color || GROUP_DOT_FALLBACK }}
        />
      ))}
      {groups.length > shown.length && (
        <span className="text-[11px] leading-none text-txt-muted">
          +{groups.length - shown.length}
        </span>
      )}
    </span>
  );
}

function parse_timestamp(value?: string): number {
  if (!value) return 0;
  const parsed = Date.parse(value);

  return Number.isNaN(parsed) ? 0 : parsed;
}

const NAME_SORTS: ReadonlySet<SortOption> = new Set<SortOption>([
  "name_asc",
  "name_desc",
  "last_name_asc",
  "last_name_desc",
]);

const FAVORITES_SECTION = "favorites";

function section_for(contact: DecryptedContact, sort_by: SortOption): string {
  if (contact.is_favorite) return FAVORITES_SECTION;
  const by_last_name =
    sort_by === "last_name_asc" || sort_by === "last_name_desc";
  const parts = by_last_name
    ? [contact.last_name, contact.first_name]
    : [contact.first_name, contact.last_name];

  return contact_index_letter(parts.find((part) => part?.trim())?.trim());
}

function has_display_name(contact: DecryptedContact): boolean {
  return Boolean(
    (contact.first_name || "").trim() || (contact.last_name || "").trim(),
  );
}

const resolve_false = async () => false;
const noop = () => {};

export function ContactList({
  t,
  contacts,
  filtered_contacts,
  focused_index,
  selected_contact,
  set_selected_contact,
  selected_ids,
  selection_state,
  has_selection,
  selected_all_favorited,
  is_full = false,
  is_loading,
  error,
  list_container_ref,
  contact_refs,
  on_add_click,
  on_import_modal_open,
  on_toggle_select,
  on_toggle_select_all,
  on_clear_selection,
  on_toggle_favorite_selected,
  on_copy_emails,
  on_export_contacts,
  on_delete_selected,
  search_query,
  trashed_contacts,
  on_print_contacts,
  on_restore_contact,
  on_delete_forever,
  on_empty_trash,
  on_contacts_refresh,
  on_compose_to_recipients,
  on_compose_to_selected,
  on_bulk_create,
  upcoming_birthdays_count,
  sort_by,
  set_sort_by,
  sort_label,
  view_mode,
  set_view_mode,
  filter_by,
  set_filter_by,
  group_filter,
  on_set_group_filter,
  on_set_group_membership,
  on_set_group_members = resolve_false,
  on_refresh_group_memberships = noop,
  selected_contacts,
}: ContactListProps) {
  const { preferences, update_preference } = use_preferences();
  const auto_save = !!preferences.auto_save_recent_recipients;
  const { groups: all_groups } = use_contact_groups();
  const group_by_id = useMemo(
    () => new Map(all_groups.map((group) => [group.id, group])),
    [all_groups],
  );
  const is_compact = view_mode === "compact";
  const avatar_px = is_compact ? 32 : 40;
  const show_loading_skeleton = use_delayed_flag(
    is_loading && contacts.length === 0,
    BLANK_LIST_SKELETON_DELAY_MS,
    SKELETON_MIN_VISIBLE_MS,
  );
  const [search_params, set_search_params] = useSearchParams();
  const group_view_id = search_params.get(GROUP_VIEW_PARAM);
  const [tab, set_tab] = useState<ContactTab>(() =>
    group_view_id ? "groups" : "contacts",
  );

  useEffect(() => {
    if (group_view_id) set_tab("groups");
  }, [group_view_id]);

  const select_tab = useCallback(
    (next: ContactTab) => {
      if (next !== tab) on_clear_selection();
      set_tab(next);
      if (next === "groups") return;
      set_search_params(
        (previous) => {
          if (!previous.has(GROUP_VIEW_PARAM)) return previous;
          const updated = new URLSearchParams(previous);

          updated.delete(GROUP_VIEW_PARAM);

          return updated;
        },
        { replace: true },
      );
    },
    [set_search_params, tab, on_clear_selection],
  );
  const contacts_status: ContactsLoadStatus = is_loading
    ? "loading"
    : error && contacts.length === 0
      ? "failed"
      : "ready";
  const [is_bulk_create_open, set_is_bulk_create_open] = useState(false);
  const [group_count, set_group_count] = useState(0);
  const [is_group_modal_open, set_is_group_modal_open] = useState(false);
  const handle_group_count_change = useCallback((count: number) => {
    set_group_count(count);
  }, []);
  const [merge_targets, set_merge_targets] = useState<DecryptedContact[]>([]);
  const duplicate_clusters = useMemo(
    () => find_duplicate_clusters(contacts),
    [contacts],
  );
  const duplicate_count = useMemo(
    () => count_duplicate_contacts(duplicate_clusters),
    [duplicate_clusters],
  );

  const frequent_contacts = useMemo(
    () =>
      filtered_contacts
        .filter((contact) => (contact.email_count ?? 0) > 0)
        .sort(
          (a, b) =>
            (b.email_count ?? 0) - (a.email_count ?? 0) ||
            parse_timestamp(b.last_contacted) -
              parse_timestamp(a.last_contacted),
        ),
    [filtered_contacts],
  );

  const other_contacts = useMemo(
    () => filtered_contacts.filter((contact) => !has_display_name(contact)),
    [filtered_contacts],
  );

  const is_list_tab =
    tab === "contacts" || tab === "frequent" || tab === "other";

  const visible_contacts =
    tab === "frequent"
      ? frequent_contacts
      : tab === "other"
        ? other_contacts
        : filtered_contacts;

  const is_selecting = is_list_tab && has_selection;
  const all_visible_selected =
    visible_contacts.length > 0 &&
    visible_contacts.every((contact) => selected_ids.has(contact.id));
  const show_letters =
    tab === "contacts" && !search_query.trim() && NAME_SORTS.has(sort_by);

  const contact_sections = useMemo(() => {
    const sections: { section: string | null; items: DecryptedContact[] }[] =
      [];

    for (const contact of visible_contacts) {
      const section = show_letters ? section_for(contact, sort_by) : null;
      const last = sections[sections.length - 1];

      if (last && last.section === section) last.items.push(contact);
      else sections.push({ section, items: [contact] });
    }

    return sections;
  }, [visible_contacts, show_letters, sort_by]);

  const open_merge_review = useCallback(() => {
    set_merge_targets(duplicate_clusters[0]?.contacts ?? []);
  }, [duplicate_clusters]);

  const sort_options: { key: SortOption; label: string }[] = [
    { key: "name_asc", label: `${t("common.name")} A-Z` },
    { key: "name_desc", label: `${t("common.name")} Z-A` },
    { key: "last_name_asc", label: `${t("common.last_name")} A-Z` },
    { key: "last_name_desc", label: `${t("common.last_name")} Z-A` },
    { key: "company", label: t("common.company") },
    { key: "recent", label: t("common.recently_added") },
  ];

  const tab_items: { key: ContactTab; label: string; count: number }[] = [
    {
      key: "contacts",
      label: t("common.contacts"),
      count: filtered_contacts.length,
    },
    {
      key: "frequent",
      label: t("common.frequent_contacts"),
      count: frequent_contacts.length,
    },
    {
      key: "other",
      label: t("common.other_contacts"),
      count: other_contacts.length,
    },
    { key: "groups", label: t("common.groups"), count: group_count },
    { key: "trash", label: t("mail.trash"), count: trashed_contacts.length },
  ];

  return (
    <div
      className="contact_list_pane @container/contact-list w-full min-w-0 min-h-0 flex flex-col"
      data-full={is_full || undefined}
    >
      <div
        className="contact_list_title_row"
        data-testid="contact_list_title_row"
      >
        <div className="contact_list_title">
          <h1 className="truncate text-[20px] font-semibold leading-7 text-txt-primary">
            {t("common.contacts")}
          </h1>
          <span className="contact_encryption_info contact_list_title_lock">
            <EncryptionInfoDropdown
              description_key="common.only_you_can_read_contacts"
              e2e_verified
              has_pq_protection={true}
              is_external={false}
              size={16}
            />
          </span>
        </div>
        <div className="contact_list_toolbar">
          <DropdownMenu>
            <Tooltip tip={`${t("common.sort")}: ${sort_label}`}>
              <DropdownMenuTrigger asChild>
                <button
                  aria-label={`${t("common.sort")}: ${sort_label}`}
                  className="contact_list_toolbar_button"
                  disabled={!is_list_tab}
                  type="button"
                >
                  {sort_by === "name_desc" || sort_by === "last_name_desc" ? (
                    <BarsArrowUpIcon className="w-[18px] h-[18px]" />
                  ) : (
                    <BarsArrowDownIcon className="w-[18px] h-[18px]" />
                  )}
                  <span className="hidden @min-[560px]/contact-list:inline">
                    {sort_label}
                  </span>
                  <ChevronDownIcon className="hidden @min-[560px]/contact-list:inline-block w-3.5 h-3.5 flex-shrink-0 opacity-60" />
                </button>
              </DropdownMenuTrigger>
            </Tooltip>
            <DropdownMenuContent align="end" className="min-w-52">
              {sort_options.map((option) => (
                <DropdownMenuItem
                  key={option.key}
                  onClick={() => set_sort_by(option.key)}
                >
                  <CheckIcon
                    className={cn(
                      "w-4 h-4",
                      sort_by === option.key ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Tooltip tip={t("settings.density")}>
            <button
              aria-label={
                is_compact
                  ? t("settings.density_comfortable")
                  : t("settings.density_compact")
              }
              className="contact_list_toolbar_button"
              type="button"
              onClick={() => set_view_mode(is_compact ? "list" : "compact")}
            >
              {is_compact ? (
                <Bars3Icon className="w-[18px] h-[18px]" />
              ) : (
                <Bars2Icon className="w-[18px] h-[18px]" />
              )}
            </button>
          </Tooltip>

          <DropdownMenu>
            <Tooltip tip={t("common.manage_contacts")}>
              <DropdownMenuTrigger asChild>
                <button
                  aria-label={t("common.manage_contacts")}
                  className="contact_list_toolbar_button"
                  type="button"
                >
                  <EllipsisHorizontalIcon className="w-[18px] h-[18px]" />
                </button>
              </DropdownMenuTrigger>
            </Tooltip>
            <DropdownMenuContent align="end" className="min-w-56">
              <DropdownMenuItem
                disabled={duplicate_count === 0}
                onClick={open_merge_review}
              >
                <Square2StackIcon className="w-4 h-4" />
                {duplicate_count === 0
                  ? t("common.no_duplicates_found")
                  : t("common.merge_and_fix")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={on_import_modal_open}>
                <ArrowUpTrayIcon className="w-4 h-4" />
                {t("common.import_contacts")}
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger disabled={contacts.length === 0}>
                  <ArrowDownTrayIcon className="w-4 h-4 stroke-current stroke-[1.1]" />
                  {t("common.export_all")}
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem
                    onClick={() => on_export_contacts(false, "vcard")}
                  >
                    {t("common.export_selection_vcf")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => on_export_contacts(false, "csv")}
                  >
                    {t("common.export_selection_csv")}
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem
                disabled={contacts.length === 0}
                onClick={on_print_contacts}
              >
                <PrinterIcon className="w-4 h-4" />
                {t("common.print_contacts")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={auto_save}
                onCheckedChange={(checked) =>
                  update_preference(
                    "auto_save_recent_recipients",
                    checked === true,
                    true,
                  )
                }
              >
                {t("settings.auto_save_recipients_to_contacts")}
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => select_tab("trash")}>
                <TrashIcon className="w-4 h-4" />
                {t("mail.trash")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <span aria-hidden="true" className="contact_list_toolbar_divider" />
          <DropdownMenu>
            <Tooltip tip={t("common.create_contact")}>
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label={t("common.create_contact")}
                  className="h-8 flex-shrink-0 whitespace-nowrap gap-1.5 rounded-[var(--aster-radius-control)] px-3 text-[13px] font-medium"
                  size="sm"
                  variant="depth"
                >
                  <PlusIcon className="w-[18px] h-[18px]" />
                  <span className="hidden @min-[420px]/contact-list:inline">
                    {t("common.create_contact")}
                  </span>
                  <ChevronDownIcon className="hidden @min-[420px]/contact-list:inline-block w-3.5 h-3.5 flex-shrink-0 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
            </Tooltip>
            <DropdownMenuContent align="end" className="min-w-56">
              <DropdownMenuItem
                onClick={() => {
                  select_tab("contacts");
                  on_add_click();
                }}
              >
                <UserPlusIcon className="w-4 h-4" />
                {t("common.create_contact")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => set_is_bulk_create_open(true)}>
                <UserCircleIcon className="w-4 h-4" />
                {t("common.create_multiple_contacts")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => {
                  select_tab("groups");
                  set_is_group_modal_open(true);
                }}
              >
                <PlusIcon className="w-4 h-4" />
                {t("common.add_group")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {is_selecting && (
        <div
          className="contact_list_header"
          aria-label={t("common.selected_count", {
            count: selection_state.selected_count,
          })}
          role="toolbar"
        >
          <span className="contact_select_slot">
            <Checkbox
              aria-label={
                all_visible_selected
                  ? t("common.deselect_all")
                  : t("common.select_all")
              }
              checked={all_visible_selected}
              indeterminate={!all_visible_selected}
              onCheckedChange={() =>
                on_toggle_select_all(
                  visible_contacts.map((contact) => contact.id),
                )
              }
            />
          </span>
          <span aria-live="polite" className="contact_list_header_label">
            {t("common.selected_count", {
              count: selection_state.selected_count,
            })}
          </span>
          <div className="flex flex-shrink-0 items-center gap-0.5">
            <Tooltip
              tip={
                selected_all_favorited
                  ? t("common.remove_from_favorites")
                  : t("common.add_to_favorites")
              }
            >
              <button
                aria-label={
                  selected_all_favorited
                    ? t("common.remove_from_favorites")
                    : t("common.add_to_favorites")
                }
                aria-pressed={selected_all_favorited}
                className="contact_list_icon_button"
                type="button"
                onClick={on_toggle_favorite_selected}
              >
                {selected_all_favorited ? (
                  <StarIconSolid className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                ) : (
                  <StarIcon className="h-4 w-4" />
                )}
              </button>
            </Tooltip>
            <ManageGroupsMenu
              on_set_membership={on_set_group_membership}
              selected_contacts={selected_contacts}
            />
            <Tooltip tip={t("common.send_email")}>
              <button
                aria-label={t("common.send_email")}
                className="contact_list_icon_button disabled:pointer-events-none disabled:opacity-40"
                disabled={
                  !selected_contacts.some((contact) =>
                    contact.emails.some((email) => email),
                  )
                }
                type="button"
                onClick={on_compose_to_selected}
              >
                <EnvelopeIcon className="h-4 w-4" />
              </button>
            </Tooltip>
            <Tooltip tip={t("common.copy")}>
              <button
                aria-label={t("common.copy")}
                className="contact_list_icon_button"
                type="button"
                onClick={on_copy_emails}
              >
                <ClipboardDocumentIcon className="h-4 w-4" />
              </button>
            </Tooltip>
            <DropdownMenu>
              <Tooltip tip={t("common.export_selection")}>
                <DropdownMenuTrigger asChild>
                  <button
                    aria-label={t("common.export_selection")}
                    className="contact_list_icon_button"
                    type="button"
                  >
                    <ArrowDownTrayIcon className="h-4 w-4 stroke-current stroke-[1.1]" />
                  </button>
                </DropdownMenuTrigger>
              </Tooltip>
              <DropdownMenuContent align="end" className="min-w-48">
                <DropdownMenuItem
                  onClick={() => on_export_contacts(true, "vcard")}
                >
                  {t("common.export_selection_vcf")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => on_export_contacts(true, "csv")}
                >
                  {t("common.export_selection_csv")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <span aria-hidden="true" className="contact_list_header_rule" />
            <Tooltip tip={t("common.delete")}>
              <button
                aria-label={t("common.delete")}
                className="trash_btn contact_list_icon_button"
                data-tone="danger"
                type="button"
                onClick={on_delete_selected}
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </Tooltip>
          </div>
          <Tooltip tip={t("common.clear_selection")}>
            <button
              aria-label={t("common.clear_selection")}
              className="contact_list_icon_button"
              type="button"
              onClick={on_clear_selection}
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          </Tooltip>
        </div>
      )}

      <div
        className={cn("flex flex-shrink-0 px-2 pb-2", is_selecting && "hidden")}
      >
        <div className="contact_list_tabs" role="tablist">
          {tab_items.map((item) => (
            <button
              key={item.key}
              aria-selected={tab === item.key}
              className="contact_list_tab"
              role="tab"
              type="button"
              onClick={() => select_tab(item.key)}
            >
              {item.label}
              {item.count > 0 && (
                <span className="contact_list_tab_count">
                  {format_number(item.count)}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {tab === "contacts" && (
        <ContactGroupChips
          filter_by={filter_by}
          group_filter={group_filter}
          on_set_group_filter={on_set_group_filter}
          set_filter_by={set_filter_by}
          upcoming_birthdays_count={upcoming_birthdays_count}
        />
      )}

      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col",
          tab === "trash" ? "" : "hidden",
        )}
      >
        {is_loading && trashed_contacts.length === 0 ? (
          <div aria-busy="true" />
        ) : (
          <ContactTrashPane
            contacts={trashed_contacts}
            on_delete_forever={on_delete_forever}
            on_empty_trash={on_empty_trash}
            on_restore={on_restore_contact}
            search_query={search_query}
            t={t}
          />
        )}
      </div>

      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col",
          tab === "groups" ? "" : "hidden",
        )}
      >
        <ContactGroupsPane
          contacts={contacts}
          contacts_status={contacts_status}
          is_active={tab === "groups"}
          is_modal_open={is_group_modal_open}
          on_compose_to={on_compose_to_recipients}
          on_count_change={handle_group_count_change}
          on_modal_close={() => set_is_group_modal_open(false)}
          on_modal_open={() => set_is_group_modal_open(true)}
          on_open_contact={set_selected_contact}
          on_refresh_memberships={() => {
            void on_refresh_group_memberships();
          }}
          on_retry_contacts={on_contacts_refresh}
          on_set_members={on_set_group_members}
          search_query={search_query}
          selected_contact_id={selected_contact?.id ?? null}
          t={t}
        />
      </div>

      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col",
          is_list_tab ? "" : "hidden",
        )}
      >
        {tab === "contacts" && !has_selection && duplicate_count > 0 && (
          <div className="aster_island aster_island_divided contact_list_notices mx-5 mt-1 mb-2 flex-shrink-0">
            <div className="aster_island_row contact_list_notice">
              <span aria-hidden="true" className="contact_list_notice_icon">
                <Square2StackIcon />
              </span>
              <div className="min-w-0 flex-1">
                <p className="contact_list_notice_title">
                  {t("common.duplicates_found", { count: duplicate_count })}
                </p>
                <p className="contact_list_notice_text">
                  {t("common.duplicates_found_hint")}
                </p>
              </div>
              <button
                aria-label={t("common.review_duplicates")}
                className="aster_pill aster_pill_tonal aster_pill_sm flex-shrink-0"
                type="button"
                onClick={open_merge_review}
              >
                {t("common.review")}
              </button>
            </div>
          </div>
        )}
        {error && (
          <div className="aster_island aster_island_tone_danger mx-4 mt-2 px-3.5 py-2">
            <p className="text-[12px] text-red-600 dark:text-red-400">
              {error}
            </p>
            <button
              className="mt-1 text-[12px] font-medium text-txt-primary underline"
              type="button"
              onClick={on_contacts_refresh}
            >
              {t("common.retry")}
            </button>
          </div>
        )}

        <div
          ref={list_container_ref}
          className="flex-1 overflow-y-auto pt-1 pb-2"
        >
          {is_loading && contacts.length === 0 ? (
            show_loading_skeleton ? (
              <ContactListSkeleton
                avatar_px={avatar_px}
                is_compact={is_compact}
              />
            ) : (
              <div aria-busy="true" />
            )
          ) : error && contacts.length === 0 ? null : tab === "contacts" &&
            contacts.length === 0 ? (
            <ListEmptyState
              actions={[
                {
                  label: t("common.add_contact"),
                  on_click: on_add_click,
                  icon: PlusIcon,
                  primary: true,
                },
              ]}
              description={t("common.add_contacts_hint")}
              icon={UserPlusIcon}
              title={t("common.no_contacts")}
            />
          ) : visible_contacts.length === 0 ? (
            <ListEmptyState
              actions={
                filter_by !== "all"
                  ? [
                      {
                        label: t("mail.filter_empty_clear"),
                        on_click: () => set_filter_by("all"),
                      },
                    ]
                  : []
              }
              description={
                search_query.trim()
                  ? t("settings.try_different_search")
                  : filter_by !== "all"
                    ? t("mail.search_filters_active")
                    : tab === "frequent"
                      ? t("common.frequent_contacts_hint")
                      : tab === "other"
                        ? t("common.other_contacts_hint")
                        : t("settings.try_different_search")
              }
              icon={
                search_query.trim()
                  ? MagnifyingGlassIcon
                  : tab === "frequent"
                    ? SparklesIcon
                    : UserCircleIcon
              }
              title={
                search_query.trim() || filter_by !== "all"
                  ? t("common.no_results")
                  : tab === "frequent"
                    ? t("common.no_frequent_contacts")
                    : tab === "other"
                      ? t("common.no_other_contacts")
                      : t("common.no_results")
              }
            />
          ) : (
            contact_sections.map(({ section, items }) => (
              <section className="contact_section" key={section ?? "all"}>
                {section !== null && (
                  <p className="contact_list_section">
                    {section === FAVORITES_SECTION ? (
                      <>
                        <StarIcon aria-hidden="true" className="h-4 w-4" />
                        <span className="sr-only">{t("common.favorites")}</span>
                      </>
                    ) : (
                      section
                    )}
                  </p>
                )}
                <div className="contact_section_rows aster_island">
                  {items.map((contact) => {
                    const name =
                      `${contact.first_name} ${contact.last_name}`.trim() ||
                      contact.company ||
                      contact.nickname;
                    const primary_email = contact.emails[0];
                    const is_active = selected_contact?.id === contact.id;
                    const is_selected = selected_ids.has(contact.id);
                    const is_focused =
                      focused_index >= 0 &&
                      filtered_contacts[focused_index]?.id === contact.id;
                    const member_groups = (contact.groups || [])
                      .map((group_id) => group_by_id.get(group_id))
                      .filter(
                        (group): group is NonNullable<typeof group> => !!group,
                      );

                    return (
                      <div
                        key={contact.id}
                        ref={(el) => {
                          if (el) contact_refs.current?.set(contact.id, el);
                          else contact_refs.current?.delete(contact.id);
                        }}
                        aria-current={is_active ? "true" : undefined}
                        className={cn(
                          "contact_row aster_island_row aster_island_row_pressable group/contact w-full flex items-center gap-3 text-start cursor-pointer",
                          is_compact ? "py-1" : "py-1.5",
                        )}
                        data-active={is_active}
                        data-focused={is_focused || undefined}
                        data-selected={is_selected}
                        role="button"
                        style={{
                          contentVisibility: "auto",
                          containIntrinsicSize: `auto ${avatar_px + (is_compact ? 10 : 14)}px`,
                        }}
                        tabIndex={0}
                        onClick={() => {
                          if (has_selection) {
                            on_toggle_select(contact.id);
                            return;
                          }
                          set_selected_contact(is_active ? null : contact);
                        }}
                        onKeyDown={(e) => {
                          if (e.target !== e.currentTarget) return;
                          if (e["key"] === "Enter" || e["key"] === " ") {
                            e.preventDefault();
                            if (has_selection) {
                              on_toggle_select(contact.id);
                              return;
                            }
                            set_selected_contact(is_active ? null : contact);
                          }
                        }}
                      >
                        <span
                          aria-checked={is_selected}
                          aria-label={t("common.select_contact")}
                          className="contact_row_select aster_select_focus"
                          style={{ width: avatar_px, height: avatar_px }}
                          role="checkbox"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            on_toggle_select(contact.id);
                          }}
                          onKeyDown={(e) => {
                            if (e["key"] === "Enter" || e["key"] === " ") {
                              e.preventDefault();
                              e.stopPropagation();
                              on_toggle_select(contact.id);
                            }
                          }}
                        >
                          <ContactAvatar
                            avatar_url={contact.avatar_url}
                            className="contact_row_avatar flex-shrink-0"
                            email={primary_email}
                            name={name || contact.phone || ""}
                            size_px={avatar_px}
                          />
                          <span
                            aria-hidden="true"
                            className="contact_row_check"
                          >
                            <Checkbox
                              checked={is_selected}
                              className="pointer-events-none"
                              tabIndex={-1}
                            />
                          </span>
                        </span>
                        <div className="contact_row_identity min-w-0">
                          {name ? (
                            <>
                              <div className="flex items-center gap-1.5 min-w-0">
                                <p className="contact_row_name text-[14px] font-medium truncate text-txt-primary">
                                  {name}
                                </p>
                                <GroupDots
                                  groups={member_groups}
                                  label={t("common.contact_groups")}
                                />
                              </div>
                              {primary_email && !is_compact && (
                                <p className="contact_row_sub text-[12px] truncate text-txt-muted">
                                  {primary_email}
                                </p>
                              )}
                            </>
                          ) : (
                            <div className="flex items-center gap-1.5 min-w-0">
                              <p className="contact_row_name text-[14px] font-medium truncate text-txt-primary">
                                {primary_email ||
                                  contact.phone ||
                                  t("common.unnamed")}
                              </p>
                              <GroupDots
                                groups={member_groups}
                                label={t("common.contact_groups")}
                              />
                            </div>
                          )}
                        </div>
                        <span
                          className="contact_row_cell"
                          data-cell="email"
                          dir="auto"
                        >
                          {name ? primary_email : ""}
                        </span>
                        <span className="contact_row_cell" data-cell="phone">
                          {contact.phone}
                        </span>
                        <span
                          className="contact_row_cell"
                          data-cell="company"
                          dir="auto"
                        >
                          {[contact.job_title, contact.company]
                            .filter(Boolean)
                            .join(", ")}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>

      <ContactBulkCreateModal
        is_open={is_bulk_create_open}
        on_close={() => set_is_bulk_create_open(false)}
        on_create={on_bulk_create}
      />

      {merge_targets.length > 1 && (
        <ContactMergeModal
          contacts={merge_targets}
          on_close={() => set_merge_targets([])}
          on_merged={() => {
            set_merge_targets([]);
            on_contacts_refresh();
          }}
        />
      )}
    </div>
  );
}
