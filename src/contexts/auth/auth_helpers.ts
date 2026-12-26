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

import type { SearchSnapshotClearScope } from "@/services/search_index_store";

import { clear_account_memory_stores } from "./account_memory_stores";

import { request_cache } from "@/services/api/request_cache";
import { clear_mail_stats } from "@/hooks/use_mail_stats";
import { clear_plan_limits_cache } from "@/hooks/use_plan_limits";
import { clear_resubscribe_cache } from "@/hooks/use_resubscribe";
import { clear_attachment_limits_cache } from "@/services/attachment_limits";
import { clear_aliases_cache } from "@/components/settings/hooks/use_aliases";
import { clear_purchase_storage } from "@/components/settings/aliases/domain_purchase_flow/purchase_storage";
import { clear_plan_cache } from "@/services/plan_limits";
import type { SnapshotClearScope } from "@/services/offline_email_cache";

import { clear_mail_cache } from "@/hooks/use_email_list";
import { clear_folders_cache } from "@/hooks/use_folders";
import { reset_external_sources_cache } from "@/hooks/use_external_sources";
import { clear_tags_cache } from "@/hooks/use_tags";
import { clear_preload_cache } from "@/components/email/hooks/preload_cache_store";
import { clear_attachment_preview_cache } from "@/hooks/use_attachment_previews";
import { clear_attachment_preview_cache as revoke_attachment_preview_blobs } from "@/services/attachment_preview_cache";
import { clear_decrypted_mime_attachments } from "@/services/decrypted_mime_attachments";
import { clear_quote_basis } from "@/services/quote_basis_store";
import { clear_attachment_keys } from "@/services/crypto/inbound_attachment_keys";
import { clear_unreadable_attachment_rows } from "@/services/crypto/attachment_crypto";
import {
  clear_ratchet_lookup_cooldowns,
  clear_ratchet_lookup_misses,
} from "@/services/crypto/ratchet_prekey_bundle";
import { clear_all_ratchet_states } from "@/services/crypto/ratchet_state_store";
import { clear_preferred_sender_local } from "@/lib/preferred_sender";
import { clear_display_address_local } from "@/lib/display_address_preference";
import { clear_search_index } from "@/hooks/use_search";
import { clear_never_correct_terms } from "@/services/search/spelling";
import { clear_undo_send_state } from "@/hooks/use_undo_send";
import { clear_sender_aliases_cache } from "@/hooks/use_sender_aliases";
import {
  clear_persisted_draft_deletes,
  clear_drafts_cache,
} from "@/hooks/use_drafts_list";
import { reset_draft_replacements } from "@/services/draft_replacements";
import { clear_scheduled_cache } from "@/hooks/use_scheduled_emails";
import { clear_recovery_email_cache } from "@/services/api/recovery_email";
import { clear_preferences_cache } from "@/services/api/preferences";
import { clear_category_index_memory } from "@/services/category_index";
import { reset_opened_mail_scope } from "@/services/user_opened_mail";
import { clear_own_mail_mutations } from "@/services/own_mail_mutations";
import { reset_unseen_reactions } from "@/services/unseen_reactions";
import { clear_profiles_cache } from "@/services/api/profiles";
import { clear_external_key_cache } from "@/services/api/keys";
import { clear_contact_photo_cache } from "@/services/contact_photo_cache";
import { clear_unsubscribed_senders_cache } from "@/hooks/use_unsubscribed_senders";
import { clear_removed_items } from "@/services/removed_items";
import { clear_my_badge_prefs } from "@/stores/my_badge_prefs_store";
import { clear_ghost_entries } from "@/stores/ghost_alias_store";
import { clear_recipient_hints } from "@/stores/recipient_hint_store";
import { forget_recipient_lock_statuses } from "@/services/recipient_lock_state";
import { clear_label_hints } from "@/stores/label_hints_store";
import { reset_special_offer_status } from "@/stores/special_offer_status";
import {
  has_unlocked_folders,
  lock_all_folders,
} from "@/hooks/use_protected_folder";
import { has_protected_folders } from "@/services/locked_folders";

export const AUTH_VERIFY_TIMEOUT_MS = 12000;

function search_snapshots_to_clear(
  snapshots: SnapshotClearScope,
): SearchSnapshotClearScope {
  if (snapshots !== "none") return snapshots;

  if (has_unlocked_folders()) {
    lock_all_folders();

    return "all";
  }

  return has_protected_folders() ? "all" : "none";
}

export async function clear_account_scoped_caches(
  snapshots: SnapshotClearScope = "none",
  signed_out_account_id?: string,
): Promise<void> {
  const search_snapshots = search_snapshots_to_clear(snapshots);

  clear_mail_stats();
  const mail_cache_cleared = clear_mail_cache(snapshots);
  const calendar_cache_cleared = import("@/services/calendar/sync_engine")
    .then((module) => {
      if (snapshots === "none") return module.reset_calendar_session();
      if (typeof snapshots === "object") {
        return module.clear_calendar_sync_state(snapshots.account_id);
      }

      return module.clear_calendar_sync_state();
    })
    .catch(() => undefined);

  clear_folders_cache();
  clear_tags_cache();
  clear_preload_cache();
  clear_plan_limits_cache();
  clear_resubscribe_cache();
  reset_special_offer_status();
  clear_attachment_limits_cache();
  clear_aliases_cache();
  clear_plan_cache();
  reset_external_sources_cache();

  const search_index_cleared = clear_search_index(search_snapshots, {
    account_changed: true,
  });

  clear_never_correct_terms();
  clear_recovery_email_cache();
  clear_preferred_sender_local();
  clear_display_address_local();
  clear_preferences_cache();
  clear_category_index_memory();
  reset_opened_mail_scope();
  clear_own_mail_mutations();
  reset_unseen_reactions();
  const undo_sends_kept = clear_undo_send_state(signed_out_account_id);
  clear_sender_aliases_cache();
  clear_persisted_draft_deletes();
  clear_drafts_cache();
  reset_draft_replacements();
  clear_scheduled_cache();
  clear_attachment_preview_cache();
  revoke_attachment_preview_blobs();
  clear_decrypted_mime_attachments();
  if (signed_out_account_id || snapshots !== "none") {
    clear_quote_basis(signed_out_account_id);
  }
  clear_attachment_keys();
  clear_unreadable_attachment_rows();
  clear_profiles_cache();
  clear_external_key_cache();
  clear_ratchet_lookup_misses();
  clear_ratchet_lookup_cooldowns();
  clear_contact_photo_cache();
  clear_unsubscribed_senders_cache();
  clear_removed_items();
  clear_my_badge_prefs();
  clear_ghost_entries();
  clear_recipient_hints();
  forget_recipient_lock_statuses();
  clear_label_hints();
  clear_purchase_storage();
  clear_account_memory_stores();
  request_cache.clear();
  await Promise.all([
    mail_cache_cleared,
    calendar_cache_cleared,
    search_index_cleared,
    undo_sends_kept,
    clear_all_ratchet_states(),
  ]);
}

export function safe_log_error(err: unknown): void {
  if (!import.meta.env.DEV) return;
  const payload =
    err instanceof Error ? { name: err.name } : { kind: typeof err };

  console.error("auth error", JSON.stringify(payload));
}

export const with_timeout = async <T>(
  p: Promise<T>,
  ms: number,
): Promise<T | null> => {
  let timer: ReturnType<typeof setTimeout> | null = null;

  try {
    return await Promise.race<T | null>([
      p.catch(() => null),
      new Promise<null>((resolve) => {
        timer = setTimeout(() => resolve(null), ms);
      }),
    ]);
  } finally {
    if (timer !== null) clearTimeout(timer);
  }
};
