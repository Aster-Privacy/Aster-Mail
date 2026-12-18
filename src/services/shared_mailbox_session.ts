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
import type { EncryptedVault } from "@/services/crypto/key_manager_core";

import { hash_email } from "@/services/crypto/key_manager";
import { decrypt_vault } from "@/services/crypto/key_manager_pgp";
import {
  get_vault_from_memory,
  get_passphrase_from_memory,
} from "@/services/crypto/memory_key_store";
import { base64_to_array } from "@/services/crypto/key_manager_core";
import {
  store_session_passphrase,
  get_session_passphrase,
  clear_session_passphrase,
  clear_stored_encrypted_vault,
  store_encrypted_vault,
} from "@/contexts/auth/session_passphrase";
import { get_user_salt, login_user } from "@/services/api/auth";
import {
  list_shared_mailboxes,
  add_shared_mailbox_grant,
  publish_shared_mailbox_key,
  type SharedMailboxInfo,
} from "@/services/api/shared_mailboxes";
import {
  open_grant,
  seal_grant,
  build_mailbox_pgp_key_from_vault,
  get_grant_signing_keys,
  SHARED_MAILBOX_GRANT_VERSION,
  type OpenedGrant,
} from "@/services/crypto/shared_mailbox";
import {
  recover_private_keys_from_history,
  merge_recovered_keys_into_vault,
} from "@/services/crypto/vault_key_recovery";
import { derive_public_keys_from_private } from "@/services/crypto/key_manager_pgp";
import { get_recipient_public_key } from "@/services/api/keys";
import { owner_key_fingerprint } from "@/services/crypto/ratchet_identity_pin";
import {
  SELF_GRANT_SOURCE,
  SHARED_SESSION_UNTRUSTED_EVENT,
  confirmed_granter_fingerprint,
  forget_shared_grant,
  has_failed_shared_grant,
  pending_shared_grant,
  record_pending_shared_grant,
  record_shared_grant_failure,
  record_verified_grant,
  review_shared_grant,
  shared_grant_settled,
  shared_session_trusted,
  should_announce_shared_grant,
  verified_grant_source,
  type PendingSharedGrant,
} from "@/services/shared_grant_confirmation";
import {
  adopt_shared_session,
  begin_shared_sign_in,
  end_shared_sign_in,
  has_shared_session_mark,
  note_shared_sign_in,
  read_shared_session_mark,
  withdraw_shared_session,
  withdrawn_since,
} from "@/services/shared_session_withdrawal";
import { ignore_error } from "@/lib/ignore_error";
import {
  upsert_shared_account,
  remove_stale_shared_accounts,
  get_all_accounts,
  get_current_account,
  reload_accounts_from_storage,
  update_account_tokens,
  ACCOUNTS_CHANGED_EVENT,
  type User,
} from "@/services/account_manager";
import {
  clear_pending_login_enrollment,
  derive_sign_in_proof,
} from "@/services/crypto/login_proof";

const GRANT_EPOCH_KEY_PREFIX = "astermail_shared_grant_epoch_";
const GRANT_SIGNED_KEY_PREFIX = "astermail_shared_grant_signed_";

export type SharedGrantAccess =
  "ready" | "declined" | "unconfirmed" | "unavailable";

async function fetch_granter_key(
  username: string,
  email: string,
): Promise<string> {
  const response = await get_recipient_public_key(username, email);

  if (response.error || !response.data?.public_key) {
    throw new Error(response.error || "granter public key unavailable");
  }

  return response.data.public_key;
}

async function viewer_is_current(viewer_id: string): Promise<boolean> {
  const current = await get_current_account();

  return current?.kind !== "shared" && current?.user?.id === viewer_id;
}

function review_for_viewer(pending: PendingSharedGrant): Promise<boolean> {
  return review_shared_grant(pending, {
    viewer_still_current: () => viewer_is_current(pending.viewer_id),
  });
}

async function personal_viewer_ids(): Promise<string[]> {
  const accounts = await get_all_accounts().catch(() => []);

  return accounts
    .filter((account) => account.kind !== "shared")
    .map((account) => account.user?.id ?? "")
    .filter((id) => id.length > 0);
}

export async function is_shared_session_trusted(
  mailbox_user_id: string,
): Promise<boolean> {
  return shared_session_trusted(mailbox_user_id, await personal_viewer_ids());
}

function announce_pending_grant(pending: PendingSharedGrant): void {
  if (!should_announce_shared_grant(pending)) return;

  void review_for_viewer(pending)
    .then(async (accepted) => {
      if (!accepted) return;

      await sync_shared_mailbox_grants();
      window.dispatchEvent(new CustomEvent(ACCOUNTS_CHANGED_EVENT));
    })
    .catch((caught) =>
      ignore_error(
        "services/shared_mailbox_session:announce_pending_grant",
        caught,
      ),
    );
}

export async function ensure_shared_grant_access(
  mailbox_user_id: string,
): Promise<SharedGrantAccess> {
  const accounts = await get_all_accounts().catch(() => []);
  const target = accounts.find((account) => account.id === mailbox_user_id);

  if (target && target.kind !== "shared") return "ready";

  const current = await get_current_account();
  const viewer_id =
    current && current.kind !== "shared" ? (current.user?.id ?? "") : "";

  if (!viewer_id) {
    return (await is_shared_session_trusted(mailbox_user_id))
      ? "ready"
      : "unavailable";
  }

  const pending = pending_shared_grant(viewer_id, mailbox_user_id);

  if (pending && !(await review_for_viewer(pending))) return "declined";

  if (pending || !shared_grant_settled(viewer_id, mailbox_user_id)) {
    await sync_shared_mailbox_grants().catch((caught) =>
      ignore_error(
        "services/shared_mailbox_session:ensure_shared_grant_access",
        caught,
      ),
    );
    window.dispatchEvent(new CustomEvent(ACCOUNTS_CHANGED_EVENT));
  }

  if (pending_shared_grant(viewer_id, mailbox_user_id)) return "unconfirmed";

  return shared_grant_settled(viewer_id, mailbox_user_id)
    ? "ready"
    : "unavailable";
}

function signed_grant_key(viewer_id: string, mailbox_user_id: string): string {
  return `${GRANT_SIGNED_KEY_PREFIX}${viewer_id}:${mailbox_user_id}`;
}

export interface SharedMailboxLoginResult {
  user: User;
  vault: EncryptedVault;
  login_secret: string;
  encrypted_vault: string;
  vault_nonce: string;
}

export async function sync_shared_mailbox_grants(): Promise<
  SharedMailboxInfo[]
> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();

  if (!vault || !passphrase) return [];

  await reload_accounts_from_storage();
  const current = await get_current_account();

  if (current?.kind === "shared") {
    if (!(await is_shared_session_trusted(current.id))) {
      await clear_shared_mailbox_session(current.id);
      window.dispatchEvent(
        new CustomEvent(SHARED_SESSION_UNTRUSTED_EVENT, {
          detail: { account_id: current.id },
        }),
      );
    }

    return [];
  }

  const response = await list_shared_mailboxes();

  if (!response.data) {
    if (response.code === "NOT_FOUND" || response.code === "FORBIDDEN") {
      await drop_removed_shared_accounts(
        await remove_stale_shared_accounts([]),
        viewer_id_of(current),
      );
    }

    return [];
  }

  const granted: string[] = [];
  let recovery: Promise<string[]> | null = null;
  const recover_lost_keys_once = () => {
    recovery ??= (async () => {
      const recovered = await recover_private_keys_from_history().catch(
        () => [] as string[],
      );

      if (recovered.length) {
        await merge_recovered_keys_into_vault(recovered).catch((caught) =>
          ignore_error(
            "services/shared_mailbox_session:recover_lost_keys_once",
            caught,
          ),
        );
      }

      return recovered;
    })();

    return recovery;
  };

  const viewer_id = viewer_id_of(current);

  for (const mailbox of response.data.mailboxes) {
    if (!mailbox.my_grant || mailbox.status !== "active") continue;

    granted.push(mailbox.mailbox_user_id);

    const granter_email =
      `${mailbox.my_grant.granted_by_username}@${mailbox.my_grant.granted_by_email_domain}`.toLowerCase();
    const is_self_grant =
      viewer_id.length > 0 &&
      (mailbox.my_grant.granted_by === viewer_id ||
        granter_email === current?.user?.email?.toLowerCase());
    const grant_source = is_self_grant ? SELF_GRANT_SOURCE : granter_email;

    const stored_epoch = localStorage.getItem(
      GRANT_EPOCH_KEY_PREFIX + mailbox.mailbox_user_id,
    );
    const cached_secret = await get_session_passphrase(
      mailbox.mailbox_user_id,
    ).catch(() => null);
    const epoch_current =
      stored_epoch === String(mailbox.my_grant.credential_epoch);

    const verified_current =
      viewer_id.length > 0 &&
      !has_failed_shared_grant(mailbox.mailbox_user_id) &&
      verified_grant_source(viewer_id, mailbox.mailbox_user_id) ===
        grant_source;

    if (!cached_secret || !epoch_current || !verified_current) {
      if (!viewer_id) continue;

      const fail_closed = async () => {
        await clear_shared_mailbox_session(mailbox.mailbox_user_id);
        record_shared_grant_failure(viewer_id, mailbox.mailbox_user_id);
      };

      try {
        let granter_public_key: string | null = null;

        if (!epoch_current || !verified_current) {
          await clear_shared_mailbox_session(mailbox.mailbox_user_id);
        }

        if (!is_self_grant) {
          granter_public_key = await fetch_granter_key(
            mailbox.my_grant.granted_by_username,
            granter_email,
          );
          const fingerprint = await owner_key_fingerprint(granter_public_key);

          if (
            confirmed_granter_fingerprint(viewer_id, granter_email) !==
            fingerprint
          ) {
            const pending: PendingSharedGrant = {
              viewer_id,
              mailbox_user_id: mailbox.mailbox_user_id,
              mailbox_email:
                `${mailbox.username}@${mailbox.email_domain}`.toLowerCase(),
              granter_email,
              fingerprint,
              previous_fingerprint: confirmed_granter_fingerprint(
                viewer_id,
                granter_email,
              ),
            };

            await clear_shared_mailbox_session(mailbox.mailbox_user_id);
            record_pending_shared_grant(pending);
            announce_pending_grant(pending);
            continue;
          }
        }

        const build_verification_keys = async (private_keys: string[]) => {
          if (granter_public_key) return [granter_public_key];

          return derive_public_keys_from_private(private_keys);
        };

        let own_private_keys = [
          vault.identity_key,
          ...(vault.previous_keys ?? []),
        ];
        let opened: OpenedGrant | null = null;

        try {
          opened = await open_grant(
            mailbox.my_grant.wrapped_grant,
            own_private_keys,
            passphrase,
            await build_verification_keys(own_private_keys),
          );
        } catch {
          opened = null;
        }

        if (!opened?.verified) {
          const recovered = await recover_lost_keys_once();

          if (recovered.length) {
            own_private_keys = [...own_private_keys, ...recovered];
            opened = await open_grant(
              mailbox.my_grant.wrapped_grant,
              own_private_keys,
              passphrase,
              await build_verification_keys(own_private_keys),
            );
          }
        }

        if (!opened?.verified) {
          await fail_closed();
          continue;
        }

        const payload = opened.payload;
        const mailbox_email =
          `${mailbox.username}@${mailbox.email_domain}`.toLowerCase();
        const placeholder_for_this_mailbox =
          payload.mailbox_user_id === "pending" &&
          payload.email.toLowerCase() === mailbox_email;

        if (
          payload.mailbox_user_id !== mailbox.mailbox_user_id &&
          !placeholder_for_this_mailbox
        ) {
          await fail_closed();
          continue;
        }

        await store_session_passphrase(
          mailbox.mailbox_user_id,
          payload.login_secret,
        );
        localStorage.setItem(
          GRANT_EPOCH_KEY_PREFIX + mailbox.mailbox_user_id,
          String(mailbox.my_grant.credential_epoch),
        );
        record_verified_grant(viewer_id, mailbox.mailbox_user_id, grant_source);

        if (response.data.viewer_is_owner && !mailbox.key_published) {
          await publish_missing_mailbox_key(mailbox, payload.login_secret);
        }

        if (
          response.data.viewer_is_owner &&
          is_self_grant &&
          placeholder_for_this_mailbox &&
          current?.user
        ) {
          try {
            await reseal_own_grant(
              mailbox,
              payload.login_secret,
              current.user,
              vault,
            );
          } catch (error) {
            console.warn(
              "shared mailbox grant re-seal failed",
              mailbox.id,
              error,
            );
          }
        }
      } catch (error) {
        console.warn("shared mailbox grant sync failed", mailbox.id, error);
        await fail_closed().catch((caught) =>
          ignore_error(
            "services/shared_mailbox_session:sync_shared_mailbox_grants",
            caught,
          ),
        );
        continue;
      }
    }

    await upsert_shared_account(
      {
        id: mailbox.mailbox_user_id,
        username: mailbox.username,
        email: `${mailbox.username}@${mailbox.email_domain}`,
      },
      is_self_grant ? null : granter_email,
    );
  }

  await drop_removed_shared_accounts(
    await remove_stale_shared_accounts(granted),
    viewer_id,
  );

  return response.data.mailboxes;
}

function viewer_id_of(current: { user?: { id?: string } } | null): string {
  return current?.user?.id ?? "";
}

async function drop_removed_shared_accounts(
  removed: readonly string[],
  viewer_id: string,
): Promise<void> {
  for (const account_id of removed) {
    if (viewer_id) {
      forget_shared_grant(viewer_id, account_id);
      localStorage.removeItem(signed_grant_key(viewer_id, account_id));
    }
    await clear_shared_mailbox_session(account_id);
  }
}

async function publish_missing_mailbox_key(
  mailbox: SharedMailboxInfo,
  login_secret: string,
): Promise<void> {
  if (!mailbox.my_grant) return;

  try {
    const mailbox_vault = await decrypt_vault(
      mailbox.my_grant.encrypted_vault,
      mailbox.my_grant.vault_nonce,
      login_secret,
      undefined,
      false,
    );
    const pgp_key = await build_mailbox_pgp_key_from_vault(
      mailbox_vault,
      login_secret,
    );

    await publish_shared_mailbox_key(mailbox.id, pgp_key);
  } catch (error) {
    console.warn("shared mailbox key publish failed", mailbox.id, error);
  }
}

async function reseal_own_grant(
  mailbox: SharedMailboxInfo,
  login_secret: string,
  current_user: User,
  vault: EncryptedVault,
): Promise<void> {
  if (!mailbox.my_grant) return;

  const [own_public_key] = await derive_public_keys_from_private([
    vault.identity_key,
  ]);

  if (!own_public_key) {
    throw new Error("own public key unavailable");
  }
  const wrapped_grant = await seal_grant(
    {
      v: SHARED_MAILBOX_GRANT_VERSION,
      mailbox_user_id: mailbox.mailbox_user_id,
      email: `${mailbox.username}@${mailbox.email_domain}`,
      login_secret,
    },
    own_public_key,
    get_grant_signing_keys(),
  );

  await add_shared_mailbox_grant(
    mailbox.id,
    current_user.id,
    wrapped_grant,
    mailbox.my_grant.credential_epoch,
  );
}

export async function cache_shared_mailbox_secret(
  mailbox_user_id: string,
  login_secret: string,
  credential_epoch: number,
): Promise<void> {
  await store_session_passphrase(mailbox_user_id, login_secret);
  localStorage.setItem(
    GRANT_EPOCH_KEY_PREFIX + mailbox_user_id,
    String(credential_epoch),
  );
}

export async function perform_shared_mailbox_login(
  account_id: string,
  email: string,
  username: string,
): Promise<SharedMailboxLoginResult> {
  const mark = read_shared_session_mark(account_id);

  begin_shared_sign_in(account_id, mark);

  try {
    const login_secret = await get_session_passphrase(account_id);

    if (!login_secret) {
      throw new Error("shared mailbox access unavailable");
    }

    const user_hash = await hash_email(email);
    const salt_response = await get_user_salt({ user_hash });

    if (salt_response.error || !salt_response.data) {
      throw new Error(salt_response.error || "shared mailbox unavailable");
    }

    const salt = base64_to_array(salt_response.data.salt);
    const password_hash = await derive_sign_in_proof(
      login_secret,
      salt,
      salt_response.data.kdf_version,
      user_hash,
    );

    const response = await login_user({
      user_hash,
      password_hash,
      remember_me: true,
      is_adding_account: true,
    });

    clear_pending_login_enrollment();

    if (response.error || !response.data) {
      throw new Error(response.error || "shared mailbox sign-in failed");
    }

    if (!response.data.encrypted_vault || !response.data.vault_nonce) {
      throw new Error("shared mailbox vault unavailable");
    }

    if (response.data.user_id !== account_id) {
      throw new Error("shared mailbox sign-in failed");
    }

    const vault = await decrypt_vault(
      response.data.encrypted_vault,
      response.data.vault_nonce,
      login_secret,
    );

    if (withdrawn_since(account_id, mark)) {
      throw new Error("shared mailbox access withdrawn");
    }

    store_encrypted_vault(
      account_id,
      response.data.encrypted_vault,
      response.data.vault_nonce,
    );
    adopt_shared_session(account_id);
    note_shared_sign_in(account_id, mark);

    return {
      user: {
        id: response.data.user_id,
        username: response.data.username || username,
        email: response.data.email || email,
      },
      vault,
      login_secret,
      encrypted_vault: response.data.encrypted_vault,
      vault_nonce: response.data.vault_nonce,
    };
  } finally {
    end_shared_sign_in(account_id, mark);
  }
}

export async function clear_shared_mailbox_session(
  account_id: string,
  options: { signed_in_as_shared?: boolean } = {},
): Promise<void> {
  const accounts = await get_all_accounts().catch(() => null);
  const entry = (accounts ?? []).find((account) => account.id === account_id);

  if (entry && entry.kind !== "shared") return;

  const held_as_shared =
    options.signed_in_as_shared === true ||
    entry?.kind === "shared" ||
    localStorage.getItem(GRANT_EPOCH_KEY_PREFIX + account_id) !== null ||
    (accounts !== null && has_shared_session_mark(account_id));

  if (!held_as_shared && accounts !== null) return;

  await clear_session_passphrase(account_id).catch((caught) =>
    ignore_error(
      "services/shared_mailbox_session:clear_shared_mailbox_session",
      caught,
    ),
  );
  localStorage.removeItem(GRANT_EPOCH_KEY_PREFIX + account_id);
  if (held_as_shared) withdraw_shared_session(account_id);
  clear_stored_encrypted_vault(account_id);
  await update_account_tokens(account_id, null, null).catch((caught) =>
    ignore_error(
      "services/shared_mailbox_session:clear_shared_mailbox_session",
      caught,
    ),
  );
}
