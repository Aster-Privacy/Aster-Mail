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
import { api_client } from "../api/client";
import { get_identity_key_status } from "../api/key_rotation";

import { array_to_base64, base64_to_array } from "./base64";
import { decrypt_vault } from "./key_manager";
import {
  get_passphrase_from_memory,
  is_vault_owned_by,
} from "./memory_key_store";
import { load_openpgp } from "./openpgp_loader";

export interface HeldIdentity {
  identity_key_sha256: string;
  vault_sha256: string;
}

const PROBE_TEXT = "held";

export function local_vault_marker(user_id: string): string {
  try {
    return localStorage.getItem(`astermail_vault_nonce_${user_id}`) ?? "";
  } catch {
    return "";
  }
}

async function private_key_opens(
  identity_key: string,
  published_key: string,
  passphrase: string,
): Promise<boolean> {
  const openpgp = await load_openpgp();

  try {
    const public_key = await openpgp.readKey({ armoredKey: published_key });
    let private_key = await openpgp.readPrivateKey({
      armoredKey: identity_key,
    });

    if (public_key.getFingerprint() !== private_key.getFingerprint()) {
      return false;
    }

    const held = new Set(
      private_key.getSubkeys().map((subkey) => subkey.getFingerprint()),
    );

    if (
      !public_key
        .getSubkeys()
        .every((subkey) => held.has(subkey.getFingerprint()))
    ) {
      return false;
    }

    if (!private_key.isDecrypted()) {
      private_key = await openpgp.decryptKey({
        privateKey: private_key,
        passphrase,
      });
    }

    const sealed = await openpgp.encrypt({
      message: await openpgp.createMessage({ text: PROBE_TEXT }),
      encryptionKeys: public_key,
    });
    const opened = await openpgp.decrypt({
      message: await openpgp.readMessage({ armoredMessage: sealed as string }),
      decryptionKeys: private_key,
    });

    return opened.data === PROBE_TEXT;
  } catch {
    return false;
  }
}

export async function prove_held_identity(
  user_id: string,
): Promise<HeldIdentity | null> {
  const passphrase = get_passphrase_from_memory();

  if (!passphrase || !is_vault_owned_by(user_id)) {
    throw new Error("vault is locked");
  }

  const server = await api_client.get<{
    encrypted_vault?: string;
    vault_nonce?: string;
    vault_sha256?: string;
  }>("/crypto/v1/keys/vault", { skip_cache: true, skip_dedup: true });
  const { encrypted_vault, vault_nonce, vault_sha256 } = server.data ?? {};

  if (server.error || !encrypted_vault || !vault_nonce) {
    throw new Error("vault is unavailable");
  }

  if (!vault_sha256) return null;

  const status = await get_identity_key_status();

  if (status.error) throw new Error("identity key is unavailable");

  const encoded = status.data?.current_public_key;

  if (!encoded) return null;

  const published = base64_to_array(encoded);
  const vault = await decrypt_vault(encrypted_vault, vault_nonce, passphrase);
  const opens = await private_key_opens(
    vault.identity_key,
    new TextDecoder().decode(published),
    passphrase,
  );

  if (!opens) return null;

  const digest = await crypto.subtle.digest("SHA-256", published);

  return {
    identity_key_sha256: array_to_base64(new Uint8Array(digest)),
    vault_sha256,
  };
}
