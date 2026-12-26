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

import { clear_account_scoped_caches } from "./auth_helpers";

import { lock_all_folders } from "@/hooks/use_protected_folder";
import { clear_handoff_grants } from "@/lib/session_handoff/session_handoff_grant";
import { clear_escrow_miss_cache } from "@/services/crypto/message_escrow";
import { clear_remembered_draft_options } from "@/services/draft_options_record";
import { forget_imported_attachment_probe } from "@/services/imported_probe_memory";
import { clear_translation_cache } from "@/services/translation/translation_cache";
import { clear_detection_cache } from "@/services/translation/language_detect";
import { release_engines } from "@/services/translation/engine_registry";
import { clear_billing_cache } from "@/components/settings/billing/billing_cache";
import { clear_family_cache } from "@/components/settings/billing/family_section/family_cache";
import { ignore_error } from "@/lib/ignore_error";
import { clear_icon_cache } from "@/lib/icon_cache";
import { purge_favicon_cache } from "@/lib/favicon_cache_db";
import { clear_remote_image_cache } from "@/lib/remote_image_cache";
import { delete_account_storage } from "@/services/crypto/storage_key_names";
import { forget_external_account_problems } from "@/stores/external_account_health_store";
import { reset_screener_store } from "@/stores/screener_store";
import { safe_local_remove } from "@/lib/safe_storage";
import { forget_lockdown_values } from "@/services/lockdown_pending";
import { clear_desktop_notifications } from "@/services/notification_service";

function run_clearer(clear: () => void): void {
  try {
    clear();
  } catch (caught) {
    ignore_error("contexts/auth/signed_out_account_caches:clear", caught);
  }
}

export interface SignedOutCacheOptions {
  erase_contact_keys?: boolean;
  keep_search_snapshots?: boolean;
}

export async function clear_signed_out_account_caches(
  account_id?: string | null,
  options: SignedOutCacheOptions = {},
): Promise<boolean> {
  let stored_cleared = clear_handoff_grants(account_id ?? null);

  run_clearer(() => lock_all_folders());
  run_clearer(() => clear_escrow_miss_cache());
  run_clearer(() => clear_remembered_draft_options());
  run_clearer(() => forget_imported_attachment_probe(account_id));
  run_clearer(() => clear_billing_cache());
  run_clearer(() => clear_family_cache());
  run_clearer(() => clear_translation_cache());
  run_clearer(() => clear_detection_cache());
  run_clearer(() => release_engines());
  run_clearer(() => clear_icon_cache());
  run_clearer(() => forget_external_account_problems());
  run_clearer(() => reset_screener_store());
  run_clearer(() => void clear_desktop_notifications());

  if (account_id) {
    safe_local_remove(`aster:lockdown:${account_id}`);
    forget_lockdown_values(account_id);
    await delete_account_storage(account_id, {
      erase_contact_keys: options.erase_contact_keys,
    }).catch((caught) => {
      stored_cleared = false;
      ignore_error(
        "contexts/auth/signed_out_account_caches:account_storage",
        caught,
      );
    });
  }

  await clear_remote_image_cache(account_id).catch((caught) =>
    ignore_error("contexts/auth/signed_out_account_caches:images", caught),
  );

  await purge_favicon_cache().catch((caught) =>
    ignore_error("contexts/auth/signed_out_account_caches:favicons", caught),
  );

  if (options.keep_search_snapshots && account_id) {
    await clear_account_scoped_caches("none", account_id);

    return stored_cleared;
  }

  await clear_account_scoped_caches(
    account_id ? { account_id } : "current_account",
    account_id ?? undefined,
  );

  return stored_cleared;
}
