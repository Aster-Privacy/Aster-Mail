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
import type { ExternalKeyInfo } from "@/services/api/keys";
import type { TranslationKey } from "@/lib/i18n/types";
import type { CSSProperties } from "react";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  StarIcon as StarSolidIcon,
  ArrowDownTrayIcon,
  ArrowLeftIcon,
  ArrowsRightLeftIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
  PencilIcon,
  PrinterIcon,
  Square2StackIcon,
  TrashIcon,
  UserGroupIcon,
  ArrowUpTrayIcon,
  ExclamationTriangleIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";
import { EllipsisHorizontalIcon, PlusIcon } from "@heroicons/react/16/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Checkbox, PillButton, Tooltip } from "@aster/ui";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { ContactAvatar } from "@/components/common/contacts/contact_avatar";
import { ContactGroupGlyph } from "@/components/common/contacts/contact_group_glyph";
import { ContactForm } from "@/components/contacts";
import { ContactImportModal } from "@/components/contacts/contact_import_modal";
import { ContactMergeModal } from "@/components/contacts/contact_merge_modal";
import { ContactGroupModal } from "@/components/contacts/contact_group_modal";
import { ContactGroupsPane } from "@/components/contacts/contact_groups_pane";
import { ExpandableName } from "@/components/common/contacts/contact_detail_panel/expandable_name";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { OpenFullIcon } from "@/components/common/open_full_icon";
import { show_toast } from "@/components/toast/simple_toast";
import { use_cached_view, use_remember_view } from "@/lib/view_cache";
import { use_i18n } from "@/lib/i18n/context";
import { use_contact_groups } from "@/hooks/use_contact_groups";
import { app_locale } from "@/utils/date_format";
import { format_contact_date } from "@/utils/date_utils";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import { QuickPanelSkeleton } from "@/components/layout/quick_panel_skeleton";
import { use_panel_inset } from "@/hooks/use_panel_inset";
import { use_auth } from "@/contexts/auth_context";
import {
  count_duplicate_contacts,
  find_duplicate_clusters,
} from "@/lib/contact_duplicates";
import { apply_server_group_membership } from "@/utils/contact_group_membership";
import { with_contact_revision } from "@/lib/contact_history";
import {
  MAIL_EVENTS,
  emit_contacts_changed,
  mail_event_bus,
} from "@/hooks/mail_events";
import { export_contacts_vcard } from "@/utils/contact_export";
import { print_contacts } from "@/utils/contact_print";
import {
  discover_contact_keys_batch,
  format_fingerprint,
  get_key_source_label_key,
  has_pgp_key,
} from "@/services/api/keys";
import {
  add_contact_to_group,
  bulk_delete_contacts,
  create_contact_encrypted,
  decrypt_contacts,
  list_contacts,
  update_contact_encrypted,
} from "@/services/api/contacts";
import { is_contact_trashed } from "@/lib/contact_trash";
import { fold_search_text } from "@/utils/search_fold";
import { contact_index_letter } from "@/lib/contact_index_letter";
import {
  contact_to_form_data,
  reconcile_entry_fields,
  saved_contact,
} from "@/components/common/hooks/contacts_state_helpers";

const RELOAD_INTERVAL_MS = 30000;
const CONTACT_PAGE_LIMIT = 100;
const MAX_CONTACT_PAGES = 1000;
const PAGE_RETRY_DELAYS_MS = [500, 1500, 4000];
const RENDER_PAGE_SIZE = 40;
const RENDER_AHEAD_PX = 600;
const GROUP_BATCH_SIZE = 10;
const ROW_METRICS = {
  "--aster-island-row-min-height": "48px",
  "--aster-island-row-pad-x": "12px",
  "--aster-island-row-pad-y": "8px",
} as CSSProperties;

async function list_contacts_page(cursor: string | undefined) {
  let response = await list_contacts({ limit: CONTACT_PAGE_LIMIT, cursor });

  if (!cursor) return response;
  for (const delay of PAGE_RETRY_DELAYS_MS) {
    if (!response.error && response.data) break;
    await new Promise((resolve) => setTimeout(resolve, delay));
    response = await list_contacts({ limit: CONTACT_PAGE_LIMIT, cursor });
  }

  return response;
}

type PanelTab = "contacts" | "groups";

interface QuickContactsPanelProps {
  is_open: boolean;
  on_close: () => void;
  on_compose: (address: string) => void;
}

function display_name(contact: DecryptedContact) {
  const full = `${contact.first_name || ""} ${contact.last_name || ""}`.trim();

  return (
    full ||
    contact.company ||
    contact.nickname ||
    contact.emails[0] ||
    contact.phone ||
    ""
  );
}

function haystack(contact: DecryptedContact) {
  return fold_search_text(
    [
      display_name(contact),
      contact.nickname,
      contact.company,
      contact.phone,
      ...contact.emails,
    ]
      .filter(Boolean)
      .join(" "),
  );
}

function format_address(contact: DecryptedContact) {
  const address = contact.address;

  if (!address) return "";

  return [
    address.street,
    address.city,
    address.state,
    address.postal_code,
    address.country,
  ]
    .filter(Boolean)
    .join(", ");
}

function ContactKeyLine({
  is_loading,
  key_info,
  t,
}: {
  is_loading: boolean;
  key_info: ExternalKeyInfo | null;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}) {
  if (is_loading) {
    return (
      <span
        aria-busy="true"
        aria-label={t("common.checking_for_keys")}
        className="contact_key_line_loading mt-0.5 block"
        role="status"
      >
        <span className="flex h-4 items-center">
          <Skeleton className="h-2.5 w-40 max-w-full" />
        </span>
        <span className="flex h-4 items-center">
          <Skeleton className="h-2.5 w-24 max-w-full" />
        </span>
      </span>
    );
  }

  if (!key_info) {
    return (
      <span className="mt-0.5 block truncate text-[11px] leading-4 text-txt-muted">
        {t("common.no_published_key")}
      </span>
    );
  }

  const fingerprint = format_fingerprint(key_info.fingerprint);
  const source = t("settings.pgp_key_discovered_via", {
    source: t(get_key_source_label_key(key_info.source)),
  });

  return (
    <span className="mt-0.5 block min-w-0">
      <span
        className="block truncate font-mono text-[11px] leading-4 text-txt-secondary"
        title={fingerprint}
      >
        {fingerprint}
      </span>
      <span
        className="block truncate text-[11px] leading-4 text-txt-muted"
        title={source}
      >
        {source}
      </span>
    </span>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="aster_island_row flex-col items-stretch gap-0.5">
      <p className="text-[12px] leading-4 text-txt-muted">{label}</p>
      <p className="whitespace-pre-wrap break-words text-[13.5px] leading-5 text-txt-primary">
        {value}
      </p>
    </div>
  );
}

function initial_of(contact: DecryptedContact) {
  return contact_index_letter(display_name(contact));
}

interface ContactLetterSection {
  letter: string;
  contacts: DecryptedContact[];
}

function group_by_initial(list: DecryptedContact[]) {
  const sections = new Map<string, ContactLetterSection>();

  for (const contact of list) {
    const letter = initial_of(contact);
    const section = sections.get(letter);

    if (section) {
      section.contacts.push(contact);
    } else {
      sections.set(letter, { letter, contacts: [contact] });
    }
  }

  return Array.from(sections.values());
}

export function QuickContactsPanel({
  is_open,
  on_close,
  on_compose,
}: QuickContactsPanelProps) {
  const { t } = use_i18n();
  const { has_keys } = use_auth();
  const navigate = useNavigate();
  const cached_contacts = use_cached_view<DecryptedContact[]>("quick_contacts");
  const [contacts, set_contacts] = useState<DecryptedContact[]>(
    () => cached_contacts ?? [],
  );
  const [is_loading, set_is_loading] = useState(!cached_contacts);
  const [error, set_error] = useState<string | null>(null);
  const [query, set_query] = useState("");
  const [is_editor_open, set_is_editor_open] = useState(false);
  const [is_saving, set_is_saving] = useState(false);
  const [editor_contact, set_editor_contact] =
    useState<DecryptedContact | null>(null);
  const [is_import_open, set_is_import_open] = useState(false);
  const [detail_id, set_detail_id] = useState<string | null>(null);
  const [detail_keys, set_detail_keys] = useState<
    Record<string, ExternalKeyInfo | null>
  >({});
  const key_cache_ref = useRef(new Map<string, ExternalKeyInfo | null>());
  const {
    groups,
    is_loading: is_groups_loading,
    fetch_groups,
    remove_group,
  } = use_contact_groups();
  const [is_group_modal_open, set_is_group_modal_open] = useState(false);
  const [group_to_edit, set_group_to_edit] = useState<ContactGroup | null>(
    null,
  );
  const [group_to_delete, set_group_to_delete] = useState<ContactGroup | null>(
    null,
  );
  const [is_group_busy, set_is_group_busy] = useState(false);
  const [active_tab, set_active_tab] = useState<PanelTab>("contacts");
  const [group_filter, set_group_filter] = useState<string | null>(null);
  const [selected_ids, set_selected_ids] = useState<Set<string>>(new Set());
  const [is_bulk_menu_open, set_is_bulk_menu_open] = useState(false);
  const [is_group_picker_open, set_is_group_picker_open] = useState(false);
  const [merge_targets, set_merge_targets] = useState<DecryptedContact[]>([]);
  const [is_bulk_busy, set_is_bulk_busy] = useState(false);
  const [is_confirm_delete_open, set_is_confirm_delete_open] = useState(false);
  const search_ref = useRef<HTMLInputElement>(null);
  const panel_ref = useRef<HTMLElement>(null);
  const scroll_ref = useRef<HTMLDivElement>(null);
  const [sentinel, set_sentinel] = useState<HTMLDivElement | null>(null);
  const has_loaded_once = useRef(!!cached_contacts);
  const is_loading_ref = useRef(false);
  const loaded_at_ref = useRef(0);
  const load_seq_ref = useRef(0);

  const load = useCallback(
    async (force = false) => {
      if (is_loading_ref.current && !force) return;
      if (!has_keys) {
        set_is_loading(false);
        set_error(t("common.failed_to_load_contacts"));

        return;
      }
      const seq = ++load_seq_ref.current;
      const is_current = () => seq === load_seq_ref.current;

      if (!has_loaded_once.current) set_is_loading(true);
      is_loading_ref.current = true;
      set_error(null);
      try {
        const collected: DecryptedContact[] = [];
        let cursor: string | undefined;
        let is_complete = true;

        for (let page = 0; page < MAX_CONTACT_PAGES; page += 1) {
          const response = await list_contacts_page(cursor);

          if (!is_current()) return;

          if (response.error || !response.data) {
            if (has_loaded_once.current) {
              loaded_at_ref.current = 0;

              return;
            }
            if (page === 0) {
              set_error(response.error || t("common.failed_to_load_contacts"));

              return;
            }
            is_complete = false;
            break;
          }

          collected.push(
            ...(await decrypt_contacts(response.data.items)).filter(
              (contact) => !is_contact_trashed(contact),
            ),
          );
          cursor = response.data.next_cursor ?? undefined;
          if (!response.data.has_more || !cursor) break;
        }

        if (!is_current()) return;

        set_contacts(collected);
        has_loaded_once.current = true;
        loaded_at_ref.current = is_complete ? Date.now() : 0;
        void apply_server_group_membership(collected).then((hydrated) => {
          if (hydrated !== collected && is_current()) set_contacts(hydrated);
        });
      } catch {
        if (!is_current()) return;
        loaded_at_ref.current = 0;
        if (!has_loaded_once.current) {
          set_error(t("common.failed_to_load_contacts"));
        }
      } finally {
        if (is_current()) {
          is_loading_ref.current = false;
          set_is_loading(false);
        }
      }
    },
    [has_keys, t],
  );

  use_remember_view(
    "quick_contacts",
    contacts,
    has_loaded_once.current && !is_loading && !error,
  );

  useEffect(() => {
    if (!is_open) return;
    if (
      has_loaded_once.current &&
      Date.now() - loaded_at_ref.current < RELOAD_INTERVAL_MS
    ) {
      return;
    }
    load();
  }, [is_open, load]);

  useEffect(
    () =>
      mail_event_bus.subscribe(MAIL_EVENTS.CONTACTS_CHANGED, () => {
        loaded_at_ref.current = 0;
        if (is_open) void load(true);
      }),
    [is_open, load],
  );

  useEffect(() => {
    if (is_open) return;
    set_is_editor_open(false);
    set_is_import_open(false);
    set_editor_contact(null);
    set_is_saving(false);
    set_query("");
    set_detail_id(null);
    set_is_group_modal_open(false);
    set_group_to_edit(null);
    set_group_to_delete(null);
    set_active_tab("contacts");
    set_group_filter(null);
    set_selected_ids(new Set());
    set_is_bulk_menu_open(false);
    set_is_group_picker_open(false);
    set_merge_targets([]);
  }, [is_open]);

  use_panel_inset(is_open, panel_ref);

  const visible = useMemo(() => {
    const needle = fold_search_text(query.trim());
    const in_group = group_filter
      ? contacts.filter((c) => (c.groups ?? []).includes(group_filter))
      : contacts;
    const matched = needle
      ? in_group.filter((c) => haystack(c).includes(needle))
      : in_group;

    return [...matched].sort((a, b) =>
      display_name(a).localeCompare(display_name(b)),
    );
  }, [contacts, group_filter, query]);

  const local_group_counts = useMemo(() => {
    const map = new Map<string, number>();

    for (const contact of contacts) {
      for (const group_id of contact.groups ?? []) {
        map.set(group_id, (map.get(group_id) ?? 0) + 1);
      }
    }

    return map;
  }, [contacts]);

  const group_count_of = useCallback(
    (group: ContactGroup) =>
      contacts.length > 0
        ? (local_group_counts.get(group.id) ?? 0)
        : group.contact_count,
    [contacts.length, local_group_counts],
  );

  const [render_limit, set_render_limit] = useState(RENDER_PAGE_SIZE);

  useEffect(() => {
    set_render_limit(RENDER_PAGE_SIZE);
    if (scroll_ref.current) scroll_ref.current.scrollTop = 0;
  }, [active_tab, group_filter, query, is_open, detail_id]);

  const rendered = useMemo(
    () => visible.slice(0, render_limit),
    [visible, render_limit],
  );

  const has_more_rendered = render_limit < visible.length;

  useEffect(() => {
    const root = scroll_ref.current;

    if (!root || !sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        set_render_limit((limit) => limit + RENDER_PAGE_SIZE);
      },
      { root, rootMargin: `${RENDER_AHEAD_PX}px 0px` },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [sentinel, rendered.length]);

  const detail_contact = useMemo(
    () => contacts.find((c) => c.id === detail_id) ?? null,
    [contacts, detail_id],
  );

  const open_detail = useCallback((contact: DecryptedContact) => {
    set_detail_id(contact.id);
  }, []);

  const close_detail = useCallback(() => {
    set_detail_id(null);
  }, []);

  const handle_escape = useCallback(() => {
    if (detail_contact) {
      close_detail();

      return;
    }

    on_close();
  }, [detail_contact, close_detail, on_close]);

  use_escape_layer(is_open, handle_escape, "quick_contacts_panel", false);

  const detail_emails_key = detail_contact
    ? detail_contact.emails.map((email) => email.toLowerCase()).join("\n")
    : "";

  useEffect(() => {
    const emails = detail_emails_key ? detail_emails_key.split("\n") : [];

    if (emails.length === 0) {
      set_detail_keys({});

      return;
    }

    let cancelled = false;
    const cache = key_cache_ref.current;
    const initial: Record<string, ExternalKeyInfo | null> = {};

    for (const email of emails) {
      if (cache.has(email)) initial[email] = cache.get(email) ?? null;
    }

    set_detail_keys(initial);

    void discover_contact_keys_batch(emails).then(
      (response) => {
        if (cancelled) return;

        const found = new Map<string, ExternalKeyInfo>();

        for (const key_info of response.data ?? []) {
          if (has_pgp_key(key_info)) {
            found.set(key_info.email.toLowerCase(), key_info);
          }
        }

        const next: Record<string, ExternalKeyInfo | null> = {};

        for (const email of emails) {
          const key_info = found.get(email) ?? null;

          if (!response.error) cache.set(email, key_info);
          next[email] = response.error ? (cache.get(email) ?? null) : key_info;
        }

        set_detail_keys(next);
      },
      () => {
        if (cancelled) return;

        const next: Record<string, ExternalKeyInfo | null> = {};

        for (const email of emails) {
          next[email] = cache.get(email) ?? null;
        }

        set_detail_keys(next);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [detail_emails_key]);

  const open_new = useCallback(() => {
    set_editor_contact(null);
    set_is_editor_open(true);
  }, []);

  const open_edit = useCallback((contact: DecryptedContact) => {
    set_editor_contact(contact);
    set_is_editor_open(true);
  }, []);

  const close_editor = useCallback(() => {
    set_is_editor_open(false);
    set_editor_contact(null);
  }, []);

  const save_contact = useCallback(
    async (submitted: ContactFormData) => {
      const previous = editor_contact
        ? contact_to_form_data(editor_contact)
        : undefined;
      const reconciled = reconcile_entry_fields(submitted, previous);
      const data = previous
        ? with_contact_revision(reconciled, previous)
        : reconciled;

      set_is_saving(true);
      try {
        const saved_at = new Date().toISOString();
        let saved: DecryptedContact;

        if (editor_contact) {
          const response = await update_contact_encrypted(
            editor_contact.id,
            data,
            editor_contact,
          );

          if (response.error) {
            show_toast(response.error, "error");

            return;
          }
          saved = saved_contact(
            {
              ...editor_contact,
              ...data,
              is_favorite: data.is_favorite ?? editor_contact.is_favorite,
              updated_at: saved_at,
            },
            response,
          );
        } else {
          const response = await create_contact_encrypted(data);

          if (response.error || !response.data) {
            show_toast(
              response.error || t("common.failed_to_create_contact"),
              "error",
            );

            return;
          }
          saved = {
            ...data,
            id: response.data.id,
            is_favorite: data.is_favorite ?? false,
            created_at: saved_at,
            updated_at: saved_at,
          };
        }

        set_contacts((prev) =>
          editor_contact
            ? prev.map((c) => (c.id === saved.id ? saved : c))
            : [...prev, saved],
        );
        close_editor();
        emit_contacts_changed();
      } catch {
        show_toast(t("common.failed_to_save_contact"), "error");
      } finally {
        set_is_saving(false);
      }
    },
    [close_editor, editor_contact, t],
  );

  const compose_to = useCallback(
    (address: string) => {
      on_compose(address);
    },
    [on_compose],
  );

  const copy_address = useCallback(
    async (address: string) => {
      try {
        await navigator.clipboard.writeText(address);
        show_toast(t("common.email_copied"), "success");
      } catch {
        show_toast(t("common.failed_to_copy"), "error");
      }
    },
    [t],
  );

  const copy_name = useCallback(
    async (name: string) => {
      try {
        await navigator.clipboard.writeText(name);
        show_toast(t("common.copied_to_clipboard"), "success");
      } catch {
        show_toast(t("common.failed_to_copy"), "error");
      }
    },
    [t],
  );

  const open_full = useCallback(() => {
    navigate("/contacts");
    on_close();
  }, [navigate, on_close]);

  useEffect(() => {
    if (!is_open) return;
    void fetch_groups();
  }, [is_open, fetch_groups]);

  const duplicate_clusters = useMemo(
    () => find_duplicate_clusters(contacts),
    [contacts],
  );

  const duplicate_count = useMemo(
    () => count_duplicate_contacts(duplicate_clusters),
    [duplicate_clusters],
  );

  const selected_contacts = useMemo(
    () => contacts.filter((contact) => selected_ids.has(contact.id)),
    [contacts, selected_ids],
  );

  const toggle_selected = useCallback((id: string) => {
    set_selected_ids((prev) => {
      const next = new Set(prev);

      if (next.has(id)) next.delete(id);
      else next.add(id);

      return next;
    });
  }, []);

  const clear_selection = useCallback(() => {
    set_selected_ids(new Set());
    set_is_bulk_menu_open(false);
    set_is_group_picker_open(false);
  }, []);

  const select_all_visible = useCallback(() => {
    set_selected_ids((prev) => {
      const next = new Set(prev);
      const is_all_selected = visible.every((contact) => prev.has(contact.id));

      for (const contact of visible) {
        if (is_all_selected) next.delete(contact.id);
        else next.add(contact.id);
      }

      return next;
    });
  }, [visible]);

  const compose_selection = useCallback(() => {
    const addresses = selected_contacts
      .map((contact) => contact.emails[0])
      .filter(Boolean);

    if (addresses.length === 0) return;
    on_compose(addresses.join(", "));
    clear_selection();
  }, [clear_selection, on_compose, selected_contacts]);

  const group_names_by_id = useMemo(() => {
    const names: Record<string, string> = {};

    for (const group of groups) names[group.id] = group.name;

    return names;
  }, [groups]);

  const export_selection = useCallback(() => {
    if (selected_contacts.length === 0) return;
    export_contacts_vcard(selected_contacts, group_names_by_id);
    show_toast(
      t("common.contacts_exported", { count: selected_contacts.length }),
      "success",
    );
    set_is_bulk_menu_open(false);
  }, [group_names_by_id, selected_contacts, t]);

  const print_selection = useCallback(() => {
    if (selected_contacts.length === 0) return;
    print_contacts(selected_contacts, {
      title: t("common.contacts"),
      email: t("common.email"),
      phone: t("common.phone"),
      company: t("common.company"),
      job_title: t("common.job_title"),
      address: t("common.address"),
      birthday: t("common.birthday"),
      notes: t("common.notes"),
    });
    set_is_bulk_menu_open(false);
  }, [selected_contacts, t]);

  const delete_selection = useCallback(async () => {
    if (selected_contacts.length === 0 || is_bulk_busy) return;

    set_is_bulk_busy(true);
    try {
      const response = await bulk_delete_contacts({
        contact_ids: selected_contacts.map((contact) => contact.id),
      });

      if (response.error) {
        show_toast(response.error, "error");

        return;
      }
      show_toast(
        t("common.contacts_deleted", { count: selected_contacts.length }),
        "success",
      );
      clear_selection();
      set_is_confirm_delete_open(false);
      loaded_at_ref.current = 0;
      await load(true);
    } catch {
      show_toast(t("common.failed_to_delete_contacts"), "error");
    } finally {
      set_is_bulk_busy(false);
    }
  }, [clear_selection, is_bulk_busy, load, selected_contacts, t]);

  const add_selection_to_group = useCallback(
    async (group: ContactGroup) => {
      if (selected_contacts.length === 0 || is_bulk_busy) return;

      set_is_bulk_busy(true);
      try {
        let failed_count = 0;

        for (let i = 0; i < selected_contacts.length; i += GROUP_BATCH_SIZE) {
          const batch = selected_contacts.slice(i, i + GROUP_BATCH_SIZE);
          const results = await Promise.allSettled(
            batch.map((contact) => add_contact_to_group(contact.id, group.id)),
          );

          failed_count += results.filter(
            (result) => result.status === "rejected" || result.value?.error,
          ).length;
        }
        loaded_at_ref.current = 0;
        void load(true);
        void fetch_groups();
        if (failed_count > 0) {
          show_toast(t("common.failed_to_add_to_group"), "error");

          return;
        }
        show_toast(
          t("common.added_to_group", {
            count: selected_contacts.length,
            name: group.name,
          }),
          "success",
        );
        clear_selection();
      } catch {
        show_toast(t("common.failed_to_add_to_group"), "error");
      } finally {
        set_is_bulk_busy(false);
      }
    },
    [clear_selection, fetch_groups, is_bulk_busy, load, selected_contacts, t],
  );

  const handle_group_created = useCallback(() => {
    show_toast(t("common.group_created"), "success");
    void fetch_groups();
  }, [fetch_groups, t]);

  const active_group = useMemo(
    () => groups.find((group) => group.id === group_filter) ?? null,
    [group_filter, groups],
  );

  const open_group = useCallback((group: ContactGroup) => {
    set_group_filter(group.id);
    set_active_tab("contacts");
    set_query("");
  }, []);

  const select_tab = useCallback(
    (tab: PanelTab) => {
      set_active_tab(tab);
      set_query("");
      clear_selection();
      if (tab === "groups") set_group_filter(null);
    },
    [clear_selection],
  );

  const confirm_delete_group = useCallback(async () => {
    if (!group_to_delete || is_group_busy) return;

    set_is_group_busy(true);

    const removed = await remove_group(group_to_delete.id);

    set_is_group_busy(false);

    if (!removed) {
      show_toast(t("common.failed_to_delete_group"), "error");

      return;
    }

    if (group_filter === group_to_delete.id) set_group_filter(null);
    set_group_to_delete(null);
    show_toast(t("common.group_deleted"), "success");
  }, [group_filter, group_to_delete, is_group_busy, remove_group, t]);

  const is_groups_tab = active_tab === "groups";
  const has_contacts = contacts.length > 0;
  const search_placeholder = is_groups_tab
    ? t("common.search_groups")
    : t("common.search_contacts");
  const selection_count = selected_ids.size;
  const all_visible_selected =
    visible.length > 0 &&
    visible.every((contact) => selected_ids.has(contact.id));
  const is_selecting = selection_count > 0;

  return (
    <>
      <aside
        ref={panel_ref}
        aria-label={t("common.contacts")}
        className={`quick_contacts_panel absolute inset-y-0 start-0 end-1.5 flex-col overflow-hidden rounded-lg bg-surf-primary md:end-2.5 md:rounded-xl ${
          is_open ? "flex" : "hidden"
        } z-10`}
      >
        {detail_contact ? (
          <div className="flex h-14 flex-shrink-0 items-center gap-1 ps-2 pe-4">
            <Tooltip position="bottom" tip={t("common.back")}>
              <Button
                aria-label={t("common.back")}
                className="h-8 w-8 flex-shrink-0 text-txt-secondary"
                size="icon"
                variant="ghost"
                onClick={close_detail}
              >
                <ArrowLeftIcon className="h-4 w-4 rtl:-scale-x-100" />
              </Button>
            </Tooltip>
            <h2
              className="min-w-0 flex-1 truncate text-[16px] font-medium text-txt-primary"
              title={display_name(detail_contact)}
            >
              {display_name(detail_contact)}
            </h2>
            <Tooltip position="bottom" tip={t("common.edit_contact")}>
              <Button
                aria-label={t("common.edit_contact")}
                className="h-8 w-8 flex-shrink-0 text-txt-secondary"
                size="icon"
                variant="ghost"
                onClick={() => open_edit(detail_contact)}
              >
                <PencilIcon className="h-4 w-4" />
              </Button>
            </Tooltip>
            <Tooltip position="left" tip={t("common.close")}>
              <Button
                aria-label={t("common.close")}
                className="aster_popup_close"
                size="icon"
                variant="ghost"
                onClick={on_close}
              >
                <XMarkIcon className="h-4 w-4" />
              </Button>
            </Tooltip>
          </div>
        ) : is_selecting ? (
          <div className="flex h-14 flex-shrink-0 items-center gap-1 ps-2 pe-4">
            <Tooltip position="bottom" tip={t("common.clear_selection")}>
              <Button
                aria-label={t("common.clear_selection")}
                className="h-8 w-8 flex-shrink-0 text-txt-secondary"
                size="icon"
                variant="ghost"
                onClick={clear_selection}
              >
                <XMarkIcon className="h-4 w-4" />
              </Button>
            </Tooltip>
            <span className="flex-1 truncate text-[13.5px] font-medium text-txt-primary">
              {t("common.selected_count", { count: selection_count })}
            </span>
            <Tooltip position="bottom" tip={t("common.compose_to_selection")}>
              <Button
                aria-label={t("common.compose_to_selection")}
                className="h-8 w-8 flex-shrink-0 text-txt-secondary"
                size="icon"
                variant="ghost"
                onClick={compose_selection}
              >
                <EnvelopeIcon className="h-4 w-4" />
              </Button>
            </Tooltip>
            <DropdownMenu
              open={is_group_picker_open}
              onOpenChange={set_is_group_picker_open}
            >
              <Tooltip position="bottom" tip={t("common.add_to_group")}>
                <DropdownMenuTrigger asChild>
                  <Button
                    aria-label={t("common.add_to_group")}
                    className="h-8 w-8 flex-shrink-0 text-txt-secondary"
                    size="icon"
                    variant="ghost"
                  >
                    <UserGroupIcon className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
              </Tooltip>
              <DropdownMenuContent align="end" className="max-h-64 w-56">
                {groups.length === 0 ? (
                  <DropdownMenuLabel className="font-normal text-txt-muted">
                    {t("common.no_groups_yet")}
                  </DropdownMenuLabel>
                ) : (
                  groups.map((group) => (
                    <DropdownMenuItem
                      key={group.id}
                      disabled={is_bulk_busy}
                      onSelect={() => add_selection_to_group(group)}
                    >
                      <ContactGroupGlyph
                        color={group.color}
                        icon={group.icon}
                      />
                      <span className="truncate">{group.name}</span>
                    </DropdownMenuItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <Tooltip position="bottom" tip={t("common.delete_contacts")}>
              <Button
                aria-label={t("common.delete_contacts")}
                className="trash_btn h-8 w-8 flex-shrink-0 text-txt-secondary"
                disabled={is_bulk_busy}
                size="icon"
                variant="ghost"
                onClick={() => set_is_confirm_delete_open(true)}
              >
                <TrashIcon className="h-4 w-4" />
              </Button>
            </Tooltip>
            <DropdownMenu
              open={is_bulk_menu_open}
              onOpenChange={set_is_bulk_menu_open}
            >
              <Tooltip position="bottom" tip={t("common.more_actions")}>
                <DropdownMenuTrigger asChild>
                  <Button
                    aria-label={t("common.more_actions")}
                    className="h-8 w-8 flex-shrink-0 text-txt-secondary"
                    size="icon"
                    variant="ghost"
                  >
                    <EllipsisHorizontalIcon className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
              </Tooltip>
              <DropdownMenuContent align="end" className="min-w-56">
                <DropdownMenuItem
                  disabled={selection_count < 2}
                  onSelect={() => set_merge_targets(selected_contacts)}
                >
                  <ArrowsRightLeftIcon className="h-4 w-4 flex-shrink-0" />
                  {t("common.merge_contacts")}
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={export_selection}>
                  <ArrowDownTrayIcon className="h-4 w-4 flex-shrink-0" />
                  {t("common.export_selection_vcf")}
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={print_selection}>
                  <PrinterIcon className="h-4 w-4 flex-shrink-0" />
                  {t("common.print_contacts")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-red-600 dark:text-red-400"
                  disabled={is_bulk_busy}
                  onSelect={() => set_is_confirm_delete_open(true)}
                >
                  <TrashIcon className="h-4 w-4 flex-shrink-0" />
                  {t("common.delete_contacts")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className="flex h-14 flex-shrink-0 items-center gap-1 ps-3 pe-4">
            <div className="quick_contacts_search flex h-8 min-w-0 flex-1 items-center gap-2 rounded-full px-3">
              <MagnifyingGlassIcon className="h-4 w-4 flex-shrink-0 text-txt-muted" />
              <input
                ref={search_ref}
                aria-label={search_placeholder}
                className="min-w-0 flex-1 bg-transparent text-[13.5px] text-txt-primary outline-none placeholder:text-txt-muted"
                placeholder={search_placeholder}
                type="text"
                value={query}
                onChange={(e) => set_query(e.target.value)}
              />
              {query.length > 0 && (
                <Tooltip position="bottom" tip={t("common.clear")}>
                  <button
                    aria-label={t("common.clear")}
                    className="quick_contacts_search_clear flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                    type="button"
                    onClick={() => set_query("")}
                  >
                    <XMarkIcon className="h-3.5 w-3.5" />
                  </button>
                </Tooltip>
              )}
            </div>
            <span className="contact_encryption_info flex h-7 w-7 flex-shrink-0 items-center justify-center">
              <EncryptionInfoDropdown
                description_key="common.only_you_can_read_contacts"
                e2e_verified
                has_pq_protection={true}
                is_external={false}
                size={15}
              />
            </span>
            <Tooltip
              position="bottom"
              tip={
                is_groups_tab ? t("common.new_group") : t("common.add_contact")
              }
            >
              <Button
                aria-label={
                  is_groups_tab
                    ? t("common.new_group")
                    : t("common.add_contact")
                }
                className="h-8 w-8 flex-shrink-0 text-[var(--icon-muted)]"
                size="icon"
                variant="ghost"
                onClick={() => {
                  if (!is_groups_tab) {
                    open_new();

                    return;
                  }
                  set_group_to_edit(null);
                  set_is_group_modal_open(true);
                }}
              >
                <PlusIcon className="h-4 w-4" />
              </Button>
            </Tooltip>
            <Tooltip position="left" tip={t("common.close")}>
              <Button
                aria-label={t("common.close")}
                className="aster_popup_close"
                size="icon"
                variant="ghost"
                onClick={on_close}
              >
                <XMarkIcon className="h-4 w-4" />
              </Button>
            </Tooltip>
          </div>
        )}

        {!detail_contact && (
          <div className="flex h-11 flex-shrink-0 items-center gap-2 px-3">
            <div
              className="inline-flex min-w-0 items-center gap-0.5 rounded-full bg-[color-mix(in_srgb,var(--text-primary)_6%,var(--bg-primary))] p-1"
              role="tablist"
            >
              <button
                aria-selected={!is_groups_tab}
                className="flex h-7 items-center gap-1.5 rounded-full px-3 max-[340px]:gap-1 max-[340px]:px-2 text-[13px] font-medium whitespace-nowrap text-txt-muted transition-colors hover:text-txt-primary aria-selected:bg-[var(--bg-primary)] aria-selected:text-txt-primary aria-selected:shadow-[0_1px_3px_rgba(0,0,0,0.12)] dark:aria-selected:bg-[color-mix(in_srgb,var(--text-primary)_15%,var(--bg-primary))] dark:aria-selected:shadow-none"
                role="tab"
                type="button"
                onClick={() => select_tab("contacts")}
              >
                {t("common.contacts")}
                {has_contacts && (
                  <span className="text-[12px] font-medium text-txt-muted tabular-nums">
                    {contacts.length.toLocaleString(app_locale())}
                  </span>
                )}
              </button>
              <button
                aria-selected={is_groups_tab}
                className="flex h-7 items-center gap-1.5 rounded-full px-3 max-[340px]:gap-1 max-[340px]:px-2 text-[13px] font-medium whitespace-nowrap text-txt-muted transition-colors hover:text-txt-primary aria-selected:bg-[var(--bg-primary)] aria-selected:text-txt-primary aria-selected:shadow-[0_1px_3px_rgba(0,0,0,0.12)] dark:aria-selected:bg-[color-mix(in_srgb,var(--text-primary)_15%,var(--bg-primary))] dark:aria-selected:shadow-none"
                role="tab"
                type="button"
                onClick={() => select_tab("groups")}
              >
                {t("common.groups")}
                {groups.length > 0 && (
                  <span className="text-[12px] font-medium text-txt-muted tabular-nums">
                    {groups.length.toLocaleString(app_locale())}
                  </span>
                )}
              </button>
            </div>
            <span className="flex-1" />
            {!is_groups_tab && has_contacts && (
              <span className="flex items-center">
                <Tooltip
                  position="bottom"
                  tip={
                    all_visible_selected
                      ? t("common.clear_selection")
                      : t("common.select_all")
                  }
                >
                  <button
                    aria-checked={all_visible_selected}
                    aria-label={
                      all_visible_selected
                        ? t("common.clear_selection")
                        : t("common.select_all")
                    }
                    className="quick_contacts_select_all flex h-8 w-8 items-center justify-center rounded-full"
                    role="checkbox"
                    type="button"
                    onClick={
                      all_visible_selected
                        ? clear_selection
                        : select_all_visible
                    }
                  >
                    <Checkbox
                      aria-hidden="true"
                      checked={all_visible_selected}
                      className="pointer-events-none"
                      tabIndex={-1}
                    />
                  </button>
                </Tooltip>
              </span>
            )}
          </div>
        )}

        {!detail_contact && active_group && (
          <div className="quick_contacts_notice mx-3 mb-2 flex flex-shrink-0 items-center gap-2 px-3 py-2 text-[12.5px]">
            <ContactGroupGlyph
              color={active_group.color}
              icon={active_group.icon}
            />
            <span className="min-w-0 flex-1 truncate">{active_group.name}</span>
            <button
              className="quick_contacts_notice_link flex-shrink-0"
              type="button"
              onClick={() => set_group_filter(null)}
            >
              {t("common.clear")}
            </button>
          </div>
        )}

        {!detail_contact &&
          !is_groups_tab &&
          !is_selecting &&
          duplicate_count > 0 && (
            <div className="quick_contacts_notice mx-3 mb-2 flex flex-shrink-0 items-center gap-2 px-3 py-2 text-[12.5px]">
              <span className="min-w-0 flex-1 truncate">
                {t("common.duplicates_found", { count: duplicate_count })}
              </span>
              <button
                className="quick_contacts_notice_link flex-shrink-0"
                type="button"
                onClick={() =>
                  set_merge_targets(duplicate_clusters[0]?.contacts ?? [])
                }
              >
                {t("common.review_duplicates")}
              </button>
            </div>
          )}

        <div
          ref={scroll_ref}
          className="aster_scrollbar_thin flex min-h-0 flex-1 flex-col overflow-y-auto px-3"
        >
          {is_groups_tab && !detail_contact ? (
            <ContactGroupsPane
              count_of={group_count_of}
              groups={groups}
              is_loading={is_groups_loading}
              on_create={() => {
                set_group_to_edit(null);
                set_is_group_modal_open(true);
              }}
              on_delete={set_group_to_delete}
              on_edit={(group) => {
                set_group_to_edit(group);
                set_is_group_modal_open(true);
              }}
              on_open={open_group}
              query={query}
            />
          ) : detail_contact ? (
            <div className="pb-2">
              <div className="flex flex-col items-center px-3 pt-4 text-center">
                <ContactAvatar
                  avatar_url={detail_contact.avatar_url}
                  email={detail_contact.emails[0]}
                  name={display_name(detail_contact)}
                  show_stored_photo
                  size_px={64}
                />
                <div className="mt-3 flex min-w-0 max-w-full items-center gap-1.5">
                  <p className="min-w-0 text-[15px] font-medium text-txt-primary">
                    <ExpandableName
                      key={detail_contact.id}
                      copy_label={t("common.copy_value")}
                      name={display_name(detail_contact)}
                      on_copy={() =>
                        void copy_name(display_name(detail_contact))
                      }
                    />
                  </p>
                  {detail_contact.is_favorite && (
                    <StarSolidIcon
                      className="h-3.5 w-3.5 flex-shrink-0"
                      style={{ color: "var(--star-color, #f5b301)" }}
                    />
                  )}
                </div>
                {detail_contact.pronouns && (
                  <p className="mt-0.5 max-w-full break-words text-[12.5px] text-txt-muted">
                    {detail_contact.pronouns}
                  </p>
                )}
                {(detail_contact.job_title || detail_contact.company) && (
                  <p className="mt-0.5 max-w-full break-words text-[12.5px] text-txt-muted">
                    {[detail_contact.job_title, detail_contact.company]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                )}
                {detail_contact.emails[0] && (
                  <div className="mt-4 flex items-center gap-1.5">
                    <PillButton
                      leading={<EnvelopeIcon />}
                      size="sm"
                      variant="filled"
                      onClick={() => compose_to(detail_contact.emails[0])}
                    >
                      {t("common.compose_new_email")}
                    </PillButton>
                  </div>
                )}
              </div>
              {detail_contact.emails.length > 0 && (
                <div className="mt-5">
                  <div className="contact_encryption_info flex items-center gap-1.5 px-1 pb-2">
                    <span className="aster_island_section_title">
                      {t("settings.encryption")}
                    </span>
                    <EncryptionInfoDropdown
                      description_key="common.contact_encryption_info"
                      e2e_verified
                      has_pq_protection={true}
                      is_external={false}
                      size={13}
                    />
                  </div>
                  <div
                    className="aster_island aster_island_divided"
                    style={ROW_METRICS}
                  >
                    {detail_contact.emails.map((address) => (
                      <button
                        key={address}
                        aria-label={t("common.copy_address")}
                        className="quick_contacts_row aster_island_row aster_island_row_pressable group gap-2.5"
                        title={t("common.copy_address")}
                        type="button"
                        onClick={() => copy_address(address)}
                      >
                        <ContactAvatar
                          className="flex-shrink-0"
                          email={address}
                          size_px={28}
                        />
                        <span className="min-w-0 flex-1">
                          <span
                            className="block truncate text-[13.5px] text-txt-primary"
                            title={address}
                          >
                            {address}
                          </span>
                          <ContactKeyLine
                            is_loading={!(address.toLowerCase() in detail_keys)}
                            key_info={
                              detail_keys[address.toLowerCase()] ?? null
                            }
                            t={t}
                          />
                        </span>
                        <Square2StackIcon className="h-4 w-4 flex-shrink-0 text-txt-muted opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {Boolean(
                detail_contact.phone ||
                detail_contact.company ||
                detail_contact.job_title ||
                detail_contact.birthday ||
                format_address(detail_contact) ||
                detail_contact.notes,
              ) && (
                <div
                  className="aster_island aster_island_divided mt-3"
                  style={ROW_METRICS}
                >
                  {detail_contact.phone && (
                    <DetailField
                      label={t("common.phone")}
                      value={detail_contact.phone}
                    />
                  )}
                  {detail_contact.company && (
                    <DetailField
                      label={t("common.company")}
                      value={detail_contact.company}
                    />
                  )}
                  {detail_contact.job_title && (
                    <DetailField
                      label={t("common.job_title")}
                      value={detail_contact.job_title}
                    />
                  )}
                  {detail_contact.birthday && (
                    <DetailField
                      label={t("common.birthday")}
                      value={format_contact_date(detail_contact.birthday)}
                    />
                  )}
                  {format_address(detail_contact) && (
                    <DetailField
                      label={t("common.address")}
                      value={format_address(detail_contact)}
                    />
                  )}
                  {detail_contact.notes && (
                    <DetailField
                      label={t("common.notes")}
                      value={detail_contact.notes}
                    />
                  )}
                </div>
              )}
            </div>
          ) : is_loading ? (
            is_open ? (
              <QuickPanelSkeleton is_round />
            ) : null
          ) : error ? (
            <div className="contact_empty_state">
              <span className="contact_empty_state_glyph">
                <ExclamationTriangleIcon strokeWidth={1.25} />
              </span>
              <p className="contact_empty_state_title">{error}</p>
              <PillButton
                className="contact_empty_state_action"
                size="sm"
                variant="tonal"
                onClick={() => void load()}
              >
                {t("common.retry")}
              </PillButton>
            </div>
          ) : !has_contacts ? (
            <div className="contact_empty_state">
              <span className="contact_empty_state_glyph">
                <UsersIcon strokeWidth={1.25} />
              </span>
              <p className="contact_empty_state_title">
                {t("common.no_contacts_yet")}
              </p>
              <p className="contact_empty_state_text">
                {t("common.add_contacts_hint")}
              </p>
              <PillButton
                className="contact_empty_state_action"
                leading={<PlusIcon />}
                size="sm"
                variant="filled"
                onClick={open_new}
              >
                {t("common.add_contact")}
              </PillButton>
            </div>
          ) : visible.length === 0 ? (
            <div className="contact_empty_state">
              <span className="contact_empty_state_glyph">
                <MagnifyingGlassIcon strokeWidth={1.25} />
              </span>
              <p className="contact_empty_state_title">
                {t("common.no_results")}
              </p>
              <p className="contact_empty_state_text">
                {t("common.no_contacts_match", { query: query.trim() })}
              </p>
            </div>
          ) : (
            <div className="flex flex-col pb-3">
              {group_by_initial(rendered).map((section) => (
                <section key={section.contacts[0].id}>
                  <p className="aster_island_section_title px-1 pt-3 pb-2">
                    {section.letter}
                  </p>
                  <div
                    className="aster_island aster_island_divided"
                    style={ROW_METRICS}
                  >
                    {section.contacts.map((contact) => (
                      <div
                        key={contact.id}
                        data-ripple-row
                        className="quick_contacts_row aster_island_row aster_island_row_pressable group relative gap-2.5 pe-1.5 ps-2.5"
                        data-selected={selected_ids.has(contact.id)}
                      >
                        <button
                          aria-label={
                            selected_ids.has(contact.id)
                              ? t("common.deselect_contact")
                              : t("common.select_contact")
                          }
                          aria-pressed={selected_ids.has(contact.id)}
                          className="quick_contacts_avatar_button relative z-[1] flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-full"
                          type="button"
                          onClick={() => toggle_selected(contact.id)}
                        >
                          {selected_ids.has(contact.id) ? (
                            <span className="quick_contacts_select_slot flex h-[30px] w-[30px] items-center justify-center">
                              <Checkbox
                                checked
                                aria-hidden="true"
                                className="pointer-events-none"
                                tabIndex={-1}
                              />
                            </span>
                          ) : (
                            <>
                              <ContactAvatar
                                avatar_url={contact.avatar_url}
                                email={contact.emails[0]}
                                name={display_name(contact)}
                                show_stored_photo
                                size_px={30}
                              />
                              <span
                                aria-hidden
                                className="quick_contacts_avatar_hint absolute inset-0 flex items-center justify-center rounded-full"
                              >
                                <Checkbox
                                  aria-hidden="true"
                                  checked={false}
                                  className="pointer-events-none"
                                  tabIndex={-1}
                                />
                              </span>
                            </>
                          )}
                        </button>
                        <button
                          data-row-primary
                          className="quick_contacts_row_open aster_row_stretch flex min-w-0 flex-1 items-center gap-2.5 text-start"
                          type="button"
                          onClick={() =>
                            is_selecting
                              ? toggle_selected(contact.id)
                              : open_detail(contact)
                          }
                        >
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1">
                              <span className="truncate text-[13.5px] text-txt-primary">
                                {display_name(contact)}
                              </span>
                              {contact.is_favorite && (
                                <StarSolidIcon
                                  className="h-3 w-3 flex-shrink-0"
                                  style={{
                                    color: "var(--star-color, #f5b301)",
                                  }}
                                />
                              )}
                            </span>
                            {contact.emails[0] &&
                              contact.emails[0] !== display_name(contact) && (
                                <span className="block truncate text-[12px] text-txt-muted">
                                  {contact.emails[0]}
                                </span>
                              )}
                          </span>
                        </button>
                        <span className="relative z-[1] flex flex-shrink-0 items-center opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
                          {contact.emails[0] && (
                            <>
                              <Tooltip
                                position="top"
                                tip={t("common.copy_address")}
                              >
                                <button
                                  aria-label={t("common.copy_address")}
                                  className="quick_contacts_action flex h-7 w-7 items-center justify-center rounded-full"
                                  type="button"
                                  onClick={() =>
                                    copy_address(contact.emails[0])
                                  }
                                >
                                  <Square2StackIcon className="h-4 w-4" />
                                </button>
                              </Tooltip>
                              <Tooltip
                                position="top"
                                tip={t("common.compose_new_email")}
                              >
                                <button
                                  aria-label={t("common.compose_new_email")}
                                  className="quick_contacts_action flex h-7 w-7 items-center justify-center rounded-full"
                                  type="button"
                                  onClick={() => compose_to(contact.emails[0])}
                                >
                                  <EnvelopeIcon className="h-4 w-4" />
                                </button>
                              </Tooltip>
                            </>
                          )}
                          <Tooltip
                            position="top"
                            tip={t("common.edit_contact")}
                          >
                            <button
                              aria-label={t("common.edit_contact")}
                              className="quick_contacts_action flex h-7 w-7 items-center justify-center rounded-full"
                              type="button"
                              onClick={() => open_edit(contact)}
                            >
                              <PencilIcon className="h-4 w-4" />
                            </button>
                          </Tooltip>
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
              {has_more_rendered && (
                <div ref={set_sentinel} aria-hidden className="h-8" />
              )}
            </div>
          )}
        </div>

        <div className="flex flex-shrink-0 items-center gap-2 px-3 pt-2 pb-3">
          <button
            className="aster_pill aster_pill_tonal aster_pill_sm min-w-0 flex-1 px-3"
            type="button"
            onClick={() => set_is_import_open(true)}
          >
            <ArrowUpTrayIcon className="flex-shrink-0" />
            <span className="truncate leading-5">
              {t("common.import_contacts_short")}
            </span>
          </button>
          <button
            className="aster_pill aster_pill_tonal aster_pill_sm min-w-0 flex-1 px-3"
            type="button"
            onClick={open_full}
          >
            <OpenFullIcon className="flex-shrink-0" />
            <span className="truncate leading-5">
              {t("common.open_contacts")}
            </span>
          </button>
        </div>
      </aside>

      <ConfirmationModal
        cancel_text={t("common.cancel")}
        confirm_text={t("common.delete_contacts")}
        is_loading={is_bulk_busy}
        is_open={is_confirm_delete_open}
        message={t("common.delete_contacts_confirmation", {
          count: selection_count,
        })}
        on_cancel={() => set_is_confirm_delete_open(false)}
        on_confirm={delete_selection}
        title={t("common.delete_contacts")}
        variant="danger"
      />

      {merge_targets.length > 1 && (
        <ContactMergeModal
          contacts={merge_targets}
          on_close={() => set_merge_targets([])}
          on_merged={() => {
            set_merge_targets([]);
            clear_selection();
            loaded_at_ref.current = 0;
            void load(true);
          }}
        />
      )}

      {is_import_open && (
        <ContactImportModal
          on_close={() => set_is_import_open(false)}
          on_import_complete={(count) => {
            set_is_import_open(false);
            if (count > 0) void load(true);
          }}
        />
      )}

      <ContactGroupModal
        existing_count={groups.length}
        group={group_to_edit}
        is_open={is_group_modal_open}
        on_close={() => {
          set_is_group_modal_open(false);
          set_group_to_edit(null);
        }}
        on_created={handle_group_created}
        on_saved={() => {
          set_is_group_modal_open(false);
          set_group_to_edit(null);
          void fetch_groups();
        }}
      />

      <ConfirmationModal
        cancel_text={t("common.cancel")}
        confirm_text={t("common.delete_group")}
        is_loading={is_group_busy}
        is_open={group_to_delete !== null}
        message={t("common.delete_group_confirmation", {
          name: group_to_delete?.name ?? "",
        })}
        on_cancel={() => set_group_to_delete(null)}
        on_confirm={confirm_delete_group}
        title={t("common.delete_group")}
        variant="danger"
      />

      <ContactForm
        contact={editor_contact}
        is_loading={is_saving}
        is_open={is_editor_open}
        on_close={close_editor}
        on_submit={save_contact}
      />
    </>
  );
}
