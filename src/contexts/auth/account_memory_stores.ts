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
import { clear_contact_groups_cache } from "@/hooks/use_contact_groups";
import { clear_sidebar_aliases_cache } from "@/hooks/use_sidebar_aliases";
import { clear_referral_summary_cache } from "@/hooks/use_referral_summary";
import { clear_referral_tab_cache } from "@/components/settings/referral_tab_cache";
import { reset_pending_thread_replies } from "@/hooks/pending_thread_replies";
import { reset_pending_reply_messages } from "@/hooks/pending_reply_messages";
import { reset_mail_rules_store } from "@/stores/mail_rules_store";
import { stop_local_applies } from "@/services/mail_rules_local_apply";
import { clear_twin_address_cache } from "@/components/settings/aliases/use_twin_address";
import { clear_totp_setup_cache } from "@/components/settings/security/totp_setup_cache";
import { clear_cancel_password_cache } from "@/components/settings/billing/cancel_password";
import { clear_all_pending_send_stashes } from "@/components/compose/pending_send_stash";
import { clear_pending_toast_actions } from "@/components/toast/toast_action_router";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import { clear_held_openings } from "@/services/crypto/session_opening_record";
import { clear_signed_handshake_drops } from "@/services/crypto/handshake_version_memory";
import { clear_unsaved_handshake_markers } from "@/services/crypto/handshake_keys/downgrade_marker";
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";
import { clear_address_key_set_cache } from "@/services/crypto/address_identity_entry";
import { clear_address_identity_directory_state } from "@/services/crypto/address_identity_directory";
import { reset_lane_replay_queue } from "@/services/crypto/lane_replay_sync";
import { clear_sender_verification_cache } from "@/services/crypto/sender_verification";
import { reset_own_key_refresh_state } from "@/services/crypto/own_key_refresh";
import { reset_rotation_notices } from "@/services/crypto/rotation_notice";
import {
  reset_published_key_heal_attempts,
  reset_published_signing_key_cache,
} from "@/services/crypto/published_signing_key";
import { reset_ratchet_sync_memory } from "@/services/crypto/ratchet_sync";
import { forget_held_own_list } from "@/services/crypto/own_address_held";
import { clear_own_address_lists } from "@/services/own_address_lists";
import { clear_unconfirmed_dismissals } from "@/services/unconfirmed_notice_dismissals";
import { clear_recipient_classification_cache } from "@/services/recipient_classification";
import { reset_account_key_capabilities_cache } from "@/services/api/account_key";
import { forget_current_user } from "@/services/current_identity";
import { clear_external_account_health } from "@/stores/external_account_health_store";
import { clear_offer_preferences_cache } from "@/hooks/use_offer_preferences";
import { clear_source_notify_cache } from "@/hooks/use_source_notify";
import { clear_product_updates_cache } from "@/services/api/product_updates";
import { clear_saves_sent_copies_cache } from "@/services/api/sent_copies";
import { clear_guard_status_cache } from "@/hooks/use_guard_status";
import { clear_recovery_section_cache } from "@/components/settings/security/recovery_section_cache";
import { clear_behavior_load_cache } from "@/components/settings/behavior_section/behavior_load_cache";
import { reset_image_proxy_grant_state } from "@/lib/image_proxy_grant";
import { clear_domain_orders_cache } from "@/components/settings/aliases/domain_orders_cache";
import { clear_view_cache } from "@/lib/view_cache";
import { ignore_error } from "@/lib/ignore_error";
import { reset_one_time_prekey_watch } from "@/services/crypto/one_time_prekey_watch";

const ACCOUNT_MEMORY_CLEARERS: ReadonlyArray<() => void> = [
  () => clear_contact_groups_cache(),
  () => clear_sidebar_aliases_cache(),
  () => clear_referral_summary_cache(),
  () => clear_referral_tab_cache(),
  () => reset_pending_thread_replies(),
  () => reset_pending_reply_messages(),
  () => reset_mail_rules_store(),
  () => stop_local_applies(),
  () => clear_twin_address_cache(),
  () => clear_totp_setup_cache(),
  () => clear_cancel_password_cache(),
  () => clear_all_pending_send_stashes(),
  () => clear_pending_toast_actions(),
  () => clear_ratchet_verification_status(),
  () => clear_own_address_lists(),
  () => forget_held_own_list(),
  () => clear_unconfirmed_dismissals(),
  () => clear_held_openings(),
  () => clear_signed_handshake_drops(),
  () => clear_unsaved_handshake_markers(),
  () => clear_sender_identity_authentication_cache(),
  () => clear_address_key_set_cache(),
  () => clear_address_identity_directory_state(),
  () => reset_lane_replay_queue(),
  () => clear_sender_verification_cache(),
  () => reset_own_key_refresh_state(),
  () => reset_rotation_notices(),
  () => reset_published_signing_key_cache(),
  () => reset_published_key_heal_attempts(),
  () => reset_ratchet_sync_memory(),
  () => clear_recipient_classification_cache(),
  () => reset_account_key_capabilities_cache(),
  () => forget_current_user(),
  () => clear_external_account_health(),
  () => clear_offer_preferences_cache(),
  () => clear_source_notify_cache(),
  () => clear_product_updates_cache(),
  () => clear_saves_sent_copies_cache(),
  () => clear_guard_status_cache(),
  () => clear_recovery_section_cache(),
  () => clear_behavior_load_cache(),
  () => reset_image_proxy_grant_state(),
  () => clear_domain_orders_cache(),
  () => clear_view_cache(),
  () => reset_one_time_prekey_watch(),
];

export function clear_account_memory_stores(): void {
  for (const clear of ACCOUNT_MEMORY_CLEARERS) {
    try {
      clear();
    } catch (caught) {
      ignore_error(
        "contexts/auth/account_memory_stores:clear_account_memory_stores",
        caught,
      );
    }
  }
}
