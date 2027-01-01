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
import type { DecryptedContact, ContactFormData } from "@/types/contacts";

import { useState, useCallback, useEffect, useRef, useMemo } from "react";

import { readable_error } from "@/lib/readable_error";
import { show_toast } from "@/components/toast/simple_toast";
import { copy_text_or_throw } from "@/utils/copy_text";
import { type ContactExportFormat } from "@/utils/contact_export";
import { contact_to_form_data } from "@/components/common/hooks/use_contacts_state";
import {
  list_contacts,
  create_contact_encrypted,
  update_contact_encrypted,
  delete_contact as api_delete_contact,
  decrypt_contacts,
} from "@/services/api/contacts";
import { emit_contacts_changed } from "@/hooks/mail_events";
import { is_typing } from "@/hooks/use_keyboard_shortcuts";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { contact_matches_query } from "@/utils/contact_search";
import { relation_kind_key } from "@/utils/contact_relations";
import { export_contacts_with_groups } from "@/utils/contact_group_export";
import { use_shift_key_ref } from "@/lib/use_shift_range_select";
import { is_contact_trashed } from "@/lib/contact_trash";
import {
  reconcile_entry_fields,
  saved_contact,
} from "@/components/common/hooks/contacts_state_helpers";

const BATCH_SIZE = 10;
const MASS_EMAIL_LIMIT = 10;

export function use_contacts_modal({
  is_open,
  on_close,
  on_compose_to,
}: {
  is_open: boolean;
  on_close: () => void;
  on_compose_to?: (email: string) => void;
}) {
  const { t } = use_i18n();
  const { has_keys } = use_auth();
  const [contacts, set_contacts] = useState<DecryptedContact[]>([]);
  const [search_query, set_search_query] = useState("");
  const [is_form_open, set_is_form_open] = useState(false);
  const [editing_contact, set_editing_contact] =
    useState<DecryptedContact | null>(null);
  const [selected_contact, set_selected_contact] =
    useState<DecryptedContact | null>(null);
  const [contact_to_delete, set_contact_to_delete] =
    useState<DecryptedContact | null>(null);
  const [is_submitting, set_is_submitting] = useState(false);
  const [is_loading, set_is_loading] = useState(true);
  const [error, set_error] = useState<string | null>(null);
  const [copied_field] = useState<string | null>(null);
  const [selected_ids, set_selected_ids] = useState<Set<string>>(new Set());
  const [is_bulk_deleting, set_is_bulk_deleting] = useState(false);
  const child_dialog_open_ref = useRef(false);
  const [sort_by, set_sort_by] = useState<
    "name_asc" | "name_desc" | "company" | "recent"
  >("name_asc");
  const [filter_by, set_filter_by] = useState<
    "all" | "favorites" | "has_email" | "has_phone" | "has_company"
  >("all");
  const copy_timeout_ref = useRef<NodeJS.Timeout | null>(null);
  const search_input_ref = useRef<HTMLInputElement>(null);

  const filtered_contacts = useMemo(() => {
    let result = [...contacts];

    if (filter_by !== "all") {
      result = result.filter((contact) => {
        switch (filter_by) {
          case "favorites":
            return contact.is_favorite;
          case "has_email":
            return contact.emails.length > 0 && contact.emails[0];
          case "has_phone":
            return !!contact.phone;
          case "has_company":
            return !!contact.company;
          default:
            return true;
        }
      });
    }

    if (search_query.trim()) {
      result = result.filter((contact) =>
        contact_matches_query(contact, search_query, (kind) =>
          t(relation_kind_key(kind)),
        ),
      );
    }

    result.sort((a, b) => {
      if (sort_by !== "recent") {
        if (a.is_favorite !== b.is_favorite) return a.is_favorite ? -1 : 1;
      }

      switch (sort_by) {
        case "name_asc": {
          const name_a = `${a.first_name} ${a.last_name}`.toLowerCase();
          const name_b = `${b.first_name} ${b.last_name}`.toLowerCase();

          return name_a.localeCompare(name_b);
        }
        case "name_desc": {
          const name_a = `${a.first_name} ${a.last_name}`.toLowerCase();
          const name_b = `${b.first_name} ${b.last_name}`.toLowerCase();

          return name_b.localeCompare(name_a);
        }
        case "company": {
          const comp_a = (a.company || "").toLowerCase();
          const comp_b = (b.company || "").toLowerCase();

          if (!comp_a && comp_b) return 1;
          if (comp_a && !comp_b) return -1;

          return comp_a.localeCompare(comp_b);
        }
        case "recent": {
          const date_a = new Date(a.created_at).getTime();
          const date_b = new Date(b.created_at).getTime();

          return date_b - date_a;
        }
        default:
          return 0;
      }
    });

    return result;
  }, [contacts, search_query, sort_by, filter_by, t]);

  const selection_state = useMemo(() => {
    const filtered_ids = new Set(filtered_contacts.map((c) => c.id));
    const selected_in_view = [...selected_ids].filter((id) =>
      filtered_ids.has(id),
    );
    const selected_count = selected_in_view.length;
    const all_selected =
      filtered_contacts.length > 0 &&
      selected_count === filtered_contacts.length;
    const some_selected =
      selected_count > 0 && selected_count < filtered_contacts.length;

    return { selected_count, all_selected, some_selected };
  }, [filtered_contacts, selected_ids]);

  const has_selection =
    selection_state.all_selected || selection_state.some_selected;

  const fetch_contacts = useCallback(async () => {
    if (!has_keys || !is_open) {
      set_is_loading(false);

      return;
    }

    try {
      set_error(null);
      set_is_loading(true);
      const response = await list_contacts({ limit: 100 });

      if (response.error || !response.data) {
        set_error(response.error || t("common.failed_to_fetch_contacts"));
        set_is_loading(false);

        return;
      }
      const decrypted = await decrypt_contacts(response.data.items);

      set_contacts(decrypted.filter((contact) => !is_contact_trashed(contact)));
    } catch {
      set_error(t("common.failed_to_fetch_contacts"));
    } finally {
      set_is_loading(false);
    }
  }, [has_keys, is_open, t]);

  useEffect(() => {
    if (is_open) {
      fetch_contacts();
      set_selected_contact(null);
      set_search_query("");
      set_selected_ids(new Set());
      setTimeout(() => search_input_ref.current?.focus(), 100);
    }
  }, [is_open, fetch_contacts]);

  useEffect(() => {
    return () => {
      if (copy_timeout_ref.current) {
        clearTimeout(copy_timeout_ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!is_open) return;
    const track_child_dialog = (e: KeyboardEvent) => {
      if (e["key"] !== "Escape") return;
      child_dialog_open_ref.current =
        is_form_open || !!contact_to_delete || is_bulk_deleting;
    };
    const handle_keydown = (e: KeyboardEvent) => {
      if (e["key"] === "Escape" && !child_dialog_open_ref.current) {
        if (selected_contact) {
          set_selected_contact(null);
        } else {
          on_close();
        }
      }
      if (
        (e.metaKey || e.ctrlKey) &&
        e["key"] === "n" &&
        !is_form_open &&
        !is_typing()
      ) {
        e.preventDefault();
        handle_add_click();
      }
    };

    window.addEventListener("keydown", track_child_dialog, true);
    window.addEventListener("keydown", handle_keydown);

    return () => {
      window.removeEventListener("keydown", track_child_dialog, true);
      window.removeEventListener("keydown", handle_keydown);
    };
  }, [
    is_open,
    is_form_open,
    contact_to_delete,
    is_bulk_deleting,
    selected_contact,
    on_close,
  ]);

  const handle_add_click = useCallback(() => {
    set_editing_contact(null);
    set_is_form_open(true);
  }, []);

  const handle_edit = useCallback((contact: DecryptedContact) => {
    set_editing_contact(contact);
    set_is_form_open(true);
  }, []);

  const handle_delete_request = useCallback((contact: DecryptedContact) => {
    set_contact_to_delete(contact);
  }, []);

  const handle_confirm_delete = useCallback(async () => {
    if (!contact_to_delete) return;

    try {
      const response = await api_delete_contact(contact_to_delete.id);

      if (response.error) {
        set_error(response.error);
        show_toast(t("common.failed_to_delete_contact"), "error");

        return;
      }
      set_contacts((prev) => prev.filter((c) => c.id !== contact_to_delete.id));
      set_selected_ids((prev) => {
        const new_set = new Set(prev);

        new_set.delete(contact_to_delete.id);

        return new_set;
      });
      if (selected_contact?.id === contact_to_delete.id) {
        set_selected_contact(null);
      }
      emit_contacts_changed();
    } catch (err) {
      set_error(readable_error(err, t("common.failed_to_delete_contact")));
    } finally {
      set_contact_to_delete(null);
    }
  }, [contact_to_delete, selected_contact, t]);

  const handle_form_submit = useCallback(
    async (submitted: ContactFormData) => {
      const data = reconcile_entry_fields(
        submitted,
        editing_contact ? contact_to_form_data(editing_contact) : undefined,
      );

      set_is_submitting(true);
      set_error(null);

      try {
        if (editing_contact) {
          const response = await update_contact_encrypted(
            editing_contact.id,
            data,
            editing_contact,
          );

          if (response.error) {
            set_error(response.error);
            show_toast(t("common.failed_to_save_contact"), "error");
            set_is_submitting(false);

            return;
          }
          const updated_contact = saved_contact(
            {
              ...editing_contact,
              ...data,
              is_favorite: data.is_favorite ?? editing_contact.is_favorite,
              updated_at: new Date().toISOString(),
            },
            response,
          );

          set_contacts((prev) =>
            prev.map((c) =>
              c.id === editing_contact.id ? updated_contact : c,
            ),
          );
          if (selected_contact?.id === editing_contact.id) {
            set_selected_contact(updated_contact);
          }
        } else {
          const response = await create_contact_encrypted(data);

          if (response.error || !response.data) {
            set_error(response.error || t("common.failed_to_create_contact"));
            show_toast(t("common.failed_to_create_contact"), "error");
            set_is_submitting(false);

            return;
          }
          const new_contact: DecryptedContact = {
            id: response.data.id,
            first_name: data.first_name,
            last_name: data.last_name,
            emails: data.emails,
            phone: data.phone,
            company: data.company,
            job_title: data.job_title,
            address: data.address,
            birthday: data.birthday,
            social_links: data.social_links,
            relationship: data.relationship,
            notes: data.notes,
            avatar_url: data.avatar_url,
            is_favorite: data.is_favorite ?? false,
            groups: data.groups,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };

          set_contacts((prev) => [...prev, new_contact]);
          emit_contacts_changed();
        }

        set_is_form_open(false);
        set_editing_contact(null);
      } catch (err) {
        set_error(readable_error(err, t("common.failed_to_save_contact")));
      } finally {
        set_is_submitting(false);
      }
    },
    [editing_contact, selected_contact, t],
  );

  const handle_form_close = useCallback(() => {
    set_is_form_open(false);
    set_editing_contact(null);
  }, []);

  const handle_compose_email = useCallback(
    (email: string) => {
      on_compose_to?.(email);
      on_close();
    },
    [on_compose_to, on_close],
  );

  const handle_copy = useCallback(
    async (text: string) => {
      try {
        await copy_text_or_throw(text);
        show_toast(t("common.copied"), "success");
      } catch {
        show_toast(t("common.failed_to_copy"), "error");
      }
    },
    [t],
  );

  const shift_ref = use_shift_key_ref();
  const last_selected_id_ref = useRef<string | null>(null);
  const filtered_contacts_ref = useRef(filtered_contacts);

  filtered_contacts_ref.current = filtered_contacts;

  const handle_toggle_select = useCallback(
    (id: string) => {
      const shift = shift_ref.current;
      const last_id = last_selected_id_ref.current;
      const items = filtered_contacts_ref.current;

      set_selected_ids((prev) => {
        const new_set = new Set(prev);

        if (shift && last_id !== null && last_id !== id) {
          const last_index = items.findIndex((c) => c.id === last_id);
          const current_index = items.findIndex((c) => c.id === id);

          if (last_index !== -1 && current_index !== -1) {
            const start = Math.min(last_index, current_index);
            const end = Math.max(last_index, current_index);
            const should_select = prev.has(last_id);

            for (let i = start; i <= end; i++) {
              if (should_select) {
                new_set.add(items[i].id);
              } else {
                new_set.delete(items[i].id);
              }
            }

            last_selected_id_ref.current = id;

            return new_set;
          }
        }

        if (new_set.has(id)) {
          new_set.delete(id);
        } else {
          new_set.add(id);
        }

        last_selected_id_ref.current = id;

        return new_set;
      });
    },
    [shift_ref],
  );

  const handle_toggle_select_all = useCallback(() => {
    const filtered_ids = filtered_contacts.map((c) => c.id);
    const all_filtered_selected = filtered_ids.every((id) =>
      selected_ids.has(id),
    );

    if (all_filtered_selected) {
      set_selected_ids((prev) => {
        const new_set = new Set(prev);

        for (const id of filtered_ids) {
          new_set.delete(id);
        }

        return new_set;
      });
    } else {
      set_selected_ids((prev) => {
        const new_set = new Set(prev);

        for (const id of filtered_ids) {
          new_set.add(id);
        }

        return new_set;
      });
    }
  }, [filtered_contacts, selected_ids]);

  const handle_delete_selected = useCallback(() => {
    if (selected_ids.size === 0) return;
    set_is_bulk_deleting(true);
  }, [selected_ids]);

  const handle_confirm_bulk_delete = useCallback(async () => {
    if (selected_ids.size === 0) return;

    try {
      const ids_to_delete = Array.from(selected_ids);
      const deleted_ids = new Set<string>();

      for (let i = 0; i < ids_to_delete.length; i += BATCH_SIZE) {
        const batch = ids_to_delete.slice(i, i + BATCH_SIZE);
        const results = await Promise.allSettled(
          batch.map((id) => api_delete_contact(id)),
        );

        results.forEach((result, index) => {
          if (result.status === "fulfilled" && !result.value?.error) {
            deleted_ids.add(batch[index]);
          }
        });
      }
      set_contacts((prev) => prev.filter((c) => !deleted_ids.has(c.id)));
      set_selected_ids(new Set());
      if (selected_contact && deleted_ids.has(selected_contact.id)) {
        set_selected_contact(null);
      }
      emit_contacts_changed();
      if (deleted_ids.size < ids_to_delete.length) {
        set_error(t("common.failed_to_delete_contacts"));
      }
    } catch (err) {
      set_error(readable_error(err, t("common.failed_to_delete_contacts")));
    } finally {
      set_is_bulk_deleting(false);
    }
  }, [selected_ids, selected_contact, t]);

  const handle_compose_to_selected = useCallback(() => {
    const selected_contacts = contacts.filter((c) => selected_ids.has(c.id));
    const all_emails = selected_contacts
      .flatMap((c) => c.emails)
      .filter((e) => e);
    const emails = all_emails.slice(0, MASS_EMAIL_LIMIT);

    if (emails.length > 0) {
      if (all_emails.length > emails.length) {
        show_toast(
          t("common.mass_email_limited", { count: MASS_EMAIL_LIMIT }),
          "info",
        );
      }
      on_compose_to?.(emails.join(", "));
      on_close();
    }
  }, [contacts, selected_ids, on_compose_to, on_close, t]);

  const handle_toggle_favorite_selected = useCallback(async () => {
    if (selected_ids.size === 0) return;

    const selected_contacts = contacts.filter((c) => selected_ids.has(c.id));
    const all_favorited = selected_contacts.every((c) => c.is_favorite);
    const new_favorite_state = !all_favorited;

    try {
      const contacts_to_update = selected_contacts.filter(
        (contact) => contact.is_favorite !== new_favorite_state,
      );

      const updated_ids = new Set<string>();
      const saved = new Map<string, DecryptedContact>();

      for (let i = 0; i < contacts_to_update.length; i += BATCH_SIZE) {
        const batch = contacts_to_update.slice(i, i + BATCH_SIZE);
        const results = await Promise.allSettled(
          batch.map((contact) =>
            update_contact_encrypted(
              contact.id,
              {
                ...contact_to_form_data(contact),
                is_favorite: new_favorite_state,
              },
              contact,
            ),
          ),
        );

        results.forEach((result, index) => {
          if (result.status === "fulfilled" && !result.value?.error) {
            updated_ids.add(batch[index].id);
            saved.set(
              batch[index].id,
              saved_contact(
                { ...batch[index], is_favorite: new_favorite_state },
                result.value,
              ),
            );
          }
        });
      }

      set_contacts((prev) => prev.map((c) => saved.get(c.id) ?? c));
      if (updated_ids.size < contacts_to_update.length) {
        set_error(t("common.failed_to_update_favorites"));
      }
    } catch (err) {
      set_error(readable_error(err, t("common.failed_to_update_favorites")));
    }
  }, [contacts, selected_ids, t]);

  const handle_export_contacts = useCallback(
    (
      export_selected: boolean,
      format: ContactExportFormat = "csv",
      ids?: Set<string>,
    ) => {
      const scope = ids ?? selected_ids;
      const contacts_to_export = export_selected
        ? contacts.filter((c) => scope.has(c.id))
        : contacts;

      if (contacts_to_export.length === 0) return;

      void export_contacts_with_groups(contacts_to_export, format).catch(() => {
        show_toast(t("common.failed_to_fetch_contacts"), "error");
      });
    },
    [contacts, selected_ids, t],
  );

  const handle_copy_emails = useCallback(() => {
    const selected_contacts = contacts.filter((c) => selected_ids.has(c.id));
    const emails = selected_contacts.flatMap((c) => c.emails).filter((e) => e);

    if (emails.length > 0) {
      copy_text_or_throw(emails.join(", "))
        .then(() => {
          show_toast(t("common.copied"), "success");
        })
        .catch(() => show_toast(t("common.failed_to_copy"), "error"));
    }
  }, [contacts, selected_ids, t]);

  const selected_all_favorited = useMemo(() => {
    if (selected_ids.size === 0) return false;
    const selected_contacts = contacts.filter((c) => selected_ids.has(c.id));

    return selected_contacts.every((c) => c.is_favorite);
  }, [contacts, selected_ids, t]);

  const filter_label = useMemo(() => {
    switch (filter_by) {
      case "favorites":
        return t("common.favorites");
      case "has_email":
        return t("common.has_email");
      case "has_phone":
        return t("common.has_phone");
      case "has_company":
        return t("common.has_company");
      default:
        return t("mail.all");
    }
  }, [filter_by, t]);

  const sort_label = useMemo(() => {
    switch (sort_by) {
      case "name_asc":
        return t("common.name") + " A-Z";
      case "name_desc":
        return t("common.name") + " Z-A";
      case "company":
        return t("common.company");
      case "recent":
        return t("common.recently_added");
      default:
        return t("common.sort");
    }
  }, [sort_by, t]);

  const full_name = selected_contact
    ? `${selected_contact.first_name} ${selected_contact.last_name}`.trim()
    : "";

  return {
    t,
    has_keys,
    contacts,
    search_query,
    set_search_query,
    is_form_open,
    editing_contact,
    selected_contact,
    set_selected_contact,
    contact_to_delete,
    set_contact_to_delete,
    is_submitting,
    is_loading,
    error,
    copied_field,
    selected_ids,
    set_selected_ids,
    is_bulk_deleting,
    set_is_bulk_deleting,
    sort_by,
    set_sort_by,
    filter_by,
    set_filter_by,
    search_input_ref,
    filtered_contacts,
    selection_state,
    has_selection,
    handle_add_click,
    handle_edit,
    handle_delete_request,
    handle_confirm_delete,
    handle_form_submit,
    handle_form_close,
    handle_compose_email,
    handle_copy,
    handle_toggle_select,
    handle_toggle_select_all,
    handle_delete_selected,
    handle_confirm_bulk_delete,
    handle_compose_to_selected,
    handle_toggle_favorite_selected,
    handle_export_contacts,
    handle_copy_emails,
    selected_all_favorited,
    filter_label,
    sort_label,
    full_name,
  };
}
