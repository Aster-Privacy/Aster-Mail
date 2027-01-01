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
import { AnimatePresence } from "framer-motion";

import { MobileContactList } from "./mobile_contact_list";
import { ContactDetailView } from "./mobile_contact_detail_view";
import { ContactFormView } from "./mobile_contact_form_view";
import { use_mobile_contacts_state } from "./use_mobile_contacts_state";

import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { contact_display_name } from "@/utils/contact_identity";

interface MobileContactsPageProps {
  on_compose: (to?: string) => void;
  on_open_drawer: () => void;
}

function MobileContactsPage({
  on_compose,
  on_open_drawer,
}: MobileContactsPageProps) {
  const s = use_mobile_contacts_state(on_compose);

  return (
    <div className="flex h-full flex-col">
      <MobileContactList
        contacts={s.contacts}
        deselect_all={s.deselect_all}
        exit_select_mode={s.exit_select_mode}
        favorites_count={s.favorites_count}
        filter={s.filter}
        filtered_contacts={s.filtered_contacts}
        group_filter={s.group_filter}
        grouped={s.grouped}
        is_loading={s.is_loading}
        is_select_mode={s.is_select_mode}
        is_syncing={s.is_syncing}
        load_failed={s.load_failed}
        on_contact_press={s.handle_contact_press}
        on_long_press_consume={s.consume_long_press}
        on_long_press_end={s.handle_long_press_end}
        on_long_press_start={s.handle_long_press_start}
        on_mass_copy_emails={s.handle_mass_copy_emails}
        on_mass_email={s.handle_mass_email}
        on_mass_favorite={s.handle_mass_favorite}
        on_open_create={s.handle_open_create}
        on_open_drawer={on_open_drawer}
        on_retry_load={s.retry_load_contacts}
        on_show_delete_confirm={() => s.set_show_delete_confirm(true)}
        on_show_sync_confirm={() => s.set_show_sync_confirm(true)}
        search_query={s.search_query}
        select_all={s.select_all}
        selected_ids={s.selected_ids}
        set_filter={s.set_filter}
        set_group_filter={s.set_group_filter}
        set_is_select_mode={s.set_is_select_mode}
        set_search_query={s.set_search_query}
        toggle_select={s.toggle_select}
      />

      <ConfirmModal
        hide_dont_ask
        confirm_disabled={s.is_mass_deleting}
        confirm_text={s.t("common.delete")}
        confirm_variant="destructive"
        description={s.t("common.contacts_in_trash_notice")}
        dont_ask={false}
        on_cancel={s.cancel_delete_confirm}
        on_confirm={() => void s.confirm_delete()}
        on_dont_ask_change={() => {}}
        show={s.show_delete_confirm}
        title={s.t("settings.delete_domain_title", {
          domain: s.pending_delete_contact
            ? contact_display_name(s.pending_delete_contact) ||
              s.t("mail.contact")
            : s.t("common.contact_count", { count: s.selected_ids.size }),
        })}
      />

      <AnimatePresence mode="wait">
        {s.selected_contact && !s.show_create && (
          <ContactDetailView
            key={s.selected_contact.id}
            contact={s.selected_contact}
            on_back={s.close_contact_detail}
            on_compose={s.handle_send_email}
            on_copy={s.handle_copy}
            on_delete={s.request_delete_contact}
            on_edit={s.handle_open_edit}
            on_toggle_favorite={s.handle_toggle_favorite}
            reduce_motion={s.reduce_motion}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {s.show_create && (
          <ContactFormView
            key={s.editing_contact?.id ?? "new"}
            contact={s.editing_contact}
            create_tab={s.create_tab}
            create_tabs={s.create_tabs}
            form_data={s.form_data}
            is_saving={s.is_saving}
            on_back={s.request_close_form}
            on_save={s.handle_save}
            on_set_tab={s.set_create_tab}
            on_update_entries={s.update_entries}
            on_update_form={s.update_form}
            on_update_social={s.update_social}
            reduce_motion={s.reduce_motion}
            t={s.t}
          />
        )}
      </AnimatePresence>

      <ConfirmModal
        hide_dont_ask
        confirm_text={s.t("common.sync_button")}
        confirm_variant="default"
        description={s.t("common.sync_confirm_message")}
        dont_ask={false}
        on_cancel={() => s.set_show_sync_confirm(false)}
        on_confirm={() => {
          s.set_show_sync_confirm(false);
          s.handle_sync_contacts();
        }}
        on_dont_ask_change={() => {}}
        show={s.show_sync_confirm}
        title={s.t("common.sync_confirm_title")}
      />

      <ConfirmModal
        hide_dont_ask
        confirm_text={s.t("mail.discard")}
        confirm_variant="destructive"
        description={s.t("common.unsaved_changes_body")}
        dont_ask={false}
        on_cancel={() => s.set_show_discard_confirm(false)}
        on_confirm={s.close_form}
        on_dont_ask_change={() => {}}
        show={s.show_discard_confirm}
        title={s.t("common.unsaved_changes_title")}
      />
    </div>
  );
}

export default MobileContactsPage;
