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
import type { EncryptedVault } from "@/services/crypto/key_manager";
import type { StoredAccount, User } from "@/services/account_manager";

import { api_client } from "@/services/api/client";
import { perform_shared_mailbox_login } from "@/services/shared_mailbox_session";
import { safe_log_error } from "./auth_helpers";

export type SharedMailboxSignIn = (
  user: User,
  vault: EncryptedVault,
  passphrase: string,
  encrypted_vault?: string,
  vault_nonce?: string,
) => Promise<void>;

export function needs_shared_mailbox_sign_in(
  is_shared: boolean,
  tokens_loaded: boolean,
  has_stored_vault: boolean,
  pin_locked: boolean,
): boolean {
  return is_shared && !pin_locked && (!tokens_loaded || !has_stored_vault);
}

export async function sign_in_to_shared_mailbox(
  account: StoredAccount,
  sign_in_with: SharedMailboxSignIn,
): Promise<boolean> {
  api_client.clear_dev_token();

  try {
    const result = await perform_shared_mailbox_login(
      account.id,
      account.user.email,
      account.user.username,
    );

    if (result.user.id !== account.user.id) {
      api_client.clear_auth_data();

      return false;
    }

    await sign_in_with(
      {
        ...result.user,
        display_name: account.user.display_name,
        profile_color: account.user.profile_color,
      },
      result.vault,
      result.login_secret,
      result.encrypted_vault,
      result.vault_nonce,
    );

    return true;
  } catch (caught) {
    safe_log_error(caught);
    api_client.clear_auth_data();
    api_client.discard_account_token_writes(account.id);
    await api_client.clear_session_cookies().catch(() => false);

    return false;
  }
}
