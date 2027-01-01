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
import type { DecryptedContact } from "@/types/contacts";

import type { CSSProperties } from "react";

import { useCallback, useEffect, useRef, useState } from "react";

import { ContactForm } from "@/components/contacts";
import { ContactImportModal } from "@/components/contacts/contact_import_modal";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { ComposeModal } from "@/components/compose/compose_modal";
import { use_contacts_state } from "@/components/common/hooks/use_contacts_state";
import { ContactList } from "@/components/common/contacts/contact_list";
import { ContactDetailPanel } from "@/components/common/contacts/contact_detail_panel";
import { use_contact_list_resize } from "@/components/common/contacts/use_contact_list_resize";
import { prewarm_search_index } from "@/hooks/use_search";
import { use_page_search } from "@/hooks/use_page_search";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { contact_display_name } from "@/utils/contact_identity";

export function ContactsContent() {
  const state = use_contacts_state();
  const { user } = use_auth();
  const { preferences } = use_preferences();
  const page_search = use_page_search();
  const { set_search_query, has_unsaved_edits_ref } = state;

  useEffect(() => {
    set_search_query(page_search);
  }, [page_search, set_search_query]);

  const [pending_contact, set_pending_contact] =
    useState<DecryptedContact | null>(null);
  const [is_new_pending, set_is_new_pending] = useState(false);
  const [pending_forever_delete, set_pending_forever_delete] =
    useState<DecryptedContact | null>(null);
  const [is_empty_trash_open, set_is_empty_trash_open] = useState(false);
  const [compose_attachments, set_compose_attachments] = useState<File[]>([]);

  const handle_dirty_change = useCallback(
    (is_dirty: boolean) => {
      has_unsaved_edits_ref.current = is_dirty;
    },
    [has_unsaved_edits_ref],
  );

  const handle_select_contact = (contact: DecryptedContact | null) => {
    if (contact && state.is_creating_new) {
      set_pending_contact(contact);

      return;
    }
    if (
      has_unsaved_edits_ref.current &&
      contact?.id !== state.selected_contact?.id
    ) {
      if (contact) set_pending_contact(contact);

      return;
    }
    state.set_selected_contact(contact);
  };

  const handle_add_click = () => {
    if (has_unsaved_edits_ref.current) {
      set_is_new_pending(true);

      return;
    }
    state.handle_add_click();
  };

  const handle_compose_to_recipients = (recipients: string) => {
    set_compose_attachments([]);
    state.set_compose_recipients(recipients);
    state.set_is_compose_open(true);
  };

  const handle_share_via_email = (file: File) => {
    set_compose_attachments([file]);
    state.set_compose_recipients("");
    state.set_is_compose_open(true);
  };

  useEffect(() => {
    if (user?.email) {
      prewarm_search_index(user.email, preferences.search_encrypted_content);
    }
  }, [user?.email, preferences.search_encrypted_content]);

  const split_ref = useRef<HTMLDivElement>(null);
  const list_resize = use_contact_list_resize(split_ref);
  const show_detail = !!(state.selected_contact || state.is_creating_new);

  return (
    <>
      <div
        ref={split_ref}
        className="contact_split flex h-full min-h-0 min-w-0 w-full"
        style={
          {
            "--contact_list_width": `${list_resize.width}px`,
          } as CSSProperties
        }
      >
        <ContactList
          alphabetical_index={state.alphabetical_index}
          contact_refs={state.contact_refs}
          contacts={state.contacts}
          copied_field={state.copied_field}
          error={state.error}
          filter_by={state.filter_by}
          filter_label={state.filter_label}
          filtered_contacts={state.filtered_contacts}
          focused_index={state.focused_index}
          group_filter={state.group_filter}
          has_selection={state.has_selection}
          is_full={!state.selected_contact && !state.is_creating_new}
          is_loading={state.is_loading}
          list_container_ref={state.list_container_ref}
          on_add_click={handle_add_click}
          on_clear_selection={state.handle_clear_selection}
          on_add_selected_to_group={state.handle_add_selected_to_group}
          on_bulk_create={state.handle_bulk_create}
          on_compose_email={state.handle_compose_email}
          on_compose_to_recipients={handle_compose_to_recipients}
          on_compose_to_selected={state.handle_compose_to_selected}
          on_contacts_refresh={state.fetch_contacts}
          on_copy={state.handle_copy}
          on_copy_emails={state.handle_copy_emails}
          on_delete_forever={set_pending_forever_delete}
          on_delete_selected={state.handle_delete_selected}
          on_empty_trash={() => set_is_empty_trash_open(true)}
          on_export_contacts={state.handle_export_contacts}
          on_import_modal_open={() => state.set_is_import_modal_open(true)}
          on_print_contacts={state.handle_print_contacts}
          on_restore_contact={state.handle_restore_contact}
          on_scroll_to_letter={state.scroll_to_letter}
          on_set_group_filter={state.handle_set_group_filter}
          on_refresh_group_memberships={state.refresh_group_memberships}
          on_set_group_members={state.handle_set_contacts_group_membership}
          on_set_group_membership={state.handle_set_group_membership}
          on_toggle_favorite_selected={state.handle_toggle_favorite_selected}
          on_toggle_select={state.handle_toggle_select}
          on_toggle_select_all={state.handle_toggle_select_all}
          search_query={state.search_query}
          selected_all_favorited={state.selected_all_favorited}
          selected_contact={state.selected_contact}
          selected_contacts={state.selected_contacts}
          selected_ids={state.selected_ids}
          selection_state={state.selection_state}
          set_filter_by={state.set_filter_by}
          set_selected_contact={handle_select_contact}
          set_sort_by={state.set_sort_by}
          set_view_mode={state.set_view_mode}
          sort_by={state.sort_by}
          sort_label={state.sort_label}
          t={state.t}
          trashed_contacts={state.trashed_contacts}
          upcoming_birthdays_count={state.upcoming_birthdays_count}
          view_mode={state.view_mode}
        />

        {show_detail ? (
          <div
            aria-label={state.t("mail.resize_reading_pane")}
            aria-orientation="vertical"
            className="contact_split_handle hidden md:block w-px cursor-col-resize relative z-[1] shrink-0 hover:bg-[var(--accent-color)] focus-visible:bg-[var(--accent-color)] focus-visible:outline-none bg-edge-primary data-[dragging=true]:bg-[var(--accent-color)]"
            role="separator"
            tabIndex={0}
            onDoubleClick={list_resize.handle_reset}
            onKeyDown={list_resize.handle_key_down}
            onPointerDown={list_resize.handle_pointer_down}
          >
            <div className="absolute inset-y-0 -start-1.5 -end-1.5" />
          </div>
        ) : null}

        {show_detail ? (
          <ContactDetailPanel
            is_creating_new={state.is_creating_new}
            is_submitting={state.is_submitting}
            on_cancel_create={state.handle_cancel_create}
            on_compose_email={state.handle_compose_email}
            on_copy={state.handle_copy}
            on_delete_request={state.handle_delete_request}
            on_dirty_change={handle_dirty_change}
            on_dismiss={() => {
              state.set_selected_contact(null);
              state.handle_cancel_create();
            }}
            on_edit={state.handle_edit}
            on_inline_create={state.handle_inline_create}
            on_inline_save={state.handle_inline_save}
            on_share_via_email={handle_share_via_email}
            on_toggle_favorite={state.handle_toggle_favorite_single}
            on_toggle_group={state.handle_toggle_contact_group}
            on_undo_change={state.handle_undo_contact_change}
            selected_contact={state.selected_contact}
            set_show_history={state.set_show_history}
            show_history={state.show_history}
            t={state.t}
          />
        ) : null}
      </div>

      <ContactForm
        contact={state.editing_contact}
        is_loading={state.is_submitting}
        is_open={state.is_form_open}
        on_close={state.handle_form_close}
        on_submit={state.handle_form_submit}
      />

      <ConfirmationModal
        cancel_text={state.t("common.cancel")}
        confirm_text={state.t("common.delete")}
        is_open={!!state.contact_to_delete}
        message={state.t("common.contacts_in_trash_notice")}
        on_cancel={() => state.set_contact_to_delete(null)}
        on_confirm={state.handle_confirm_delete}
        title={state.t("settings.delete_domain_title", {
          domain:
            (state.contact_to_delete &&
              contact_display_name(state.contact_to_delete)) ||
            state.t("common.unnamed"),
        })}
        variant="danger"
      />

      <ConfirmationModal
        cancel_text={state.t("common.cancel")}
        confirm_text={state.t("common.delete")}
        is_open={state.is_bulk_deleting}
        message={state.t("common.contacts_in_trash_notice")}
        on_cancel={() => state.set_is_bulk_deleting(false)}
        on_confirm={state.handle_confirm_bulk_delete}
        title={state.t("settings.delete_domain_title", {
          domain: state.t("common.contact_count", {
            count: state.selected_ids.size,
          }),
        })}
        variant="danger"
      />

      <ConfirmationModal
        cancel_text={state.t("common.cancel")}
        confirm_text={state.t("mail.delete_permanently")}
        is_open={!!pending_forever_delete}
        message={state.t("common.delete_contact_confirm")}
        on_cancel={() => set_pending_forever_delete(null)}
        on_confirm={() => {
          if (pending_forever_delete) {
            void state.handle_delete_forever(pending_forever_delete);
          }
          set_pending_forever_delete(null);
        }}
        title={state.t("settings.delete_domain_title", {
          domain:
            (pending_forever_delete &&
              contact_display_name(pending_forever_delete)) ||
            state.t("common.unnamed"),
        })}
        variant="danger"
      />

      <ConfirmationModal
        cancel_text={state.t("common.cancel")}
        confirm_text={state.t("mail.empty_trash")}
        is_open={is_empty_trash_open}
        message={state.t("mail.empty_trash_confirmation")}
        on_cancel={() => set_is_empty_trash_open(false)}
        on_confirm={() => {
          set_is_empty_trash_open(false);
          void state.handle_empty_trash();
        }}
        title={state.t("mail.empty_trash_question")}
        variant="danger"
      />

      <ConfirmationModal
        cancel_text={state.t("common.cancel")}
        confirm_text={state.t("common.discard")}
        is_open={!!pending_contact || is_new_pending}
        message={state.t(
          state.is_creating_new
            ? "common.discard_new_contact_message"
            : "common.unsaved_changes_body",
        )}
        on_cancel={() => {
          set_pending_contact(null);
          set_is_new_pending(false);
        }}
        on_confirm={() => {
          if (is_new_pending) {
            set_is_new_pending(false);
            state.handle_add_click();

            return;
          }
          state.handle_cancel_create();
          state.set_selected_contact(pending_contact);
          set_pending_contact(null);
        }}
        title={state.t("common.discard_changes_title")}
        variant="danger"
      />

      <ComposeModal
        initial_attachments={compose_attachments}
        initial_to={state.compose_recipients}
        is_open={state.is_compose_open}
        on_close={() => {
          state.set_is_compose_open(false);
          state.set_compose_recipients("");
          set_compose_attachments([]);
        }}
      />

      {state.is_import_modal_open && (
        <ContactImportModal
          on_close={() => state.set_is_import_modal_open(false)}
          on_import_complete={(count) => {
            state.set_is_import_modal_open(false);
            if (count > 0) {
              state.fetch_contacts();
            }
          }}
        />
      )}
    </>
  );
}
