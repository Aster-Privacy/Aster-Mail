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
import { describe, it, expect, vi, afterEach } from "vitest";
import * as openpgp from "openpgp";

import type { EncryptedVault } from "@/services/crypto/key_manager_core";

import {
  generate_identity_keypair,
  generate_signed_prekey,
  encrypt_vault,
  decrypt_vault,
} from "@/services/crypto/key_manager";
import { generate_rotated_credential } from "@/services/crypto/shared_mailbox";
import { has_pending_identity_rotation } from "@/services/key_rotation_service";
import { array_to_base64 } from "@/services/crypto/base64";
import * as pgp_keys from "@/services/crypto/key_manager_pgp";

const relock_control = vi.hoisted(() => ({ refuse: null as string | null }));

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => {
  const actual =
    await import_original<typeof import("@/services/crypto/key_manager_pgp")>();

  return {
    ...actual,
    reprotect_pgp_key: vi.fn(
      async (armored: string, old_secret: string, new_secret: string) => {
        if (armored === relock_control.refuse) throw new Error("relock failed");

        return actual.reprotect_pgp_key(armored, old_secret, new_secret);
      },
    ),
  };
});

const OLD_SECRET = "b2xkLWxvZ2luLXNlY3JldC0zMi1ieXRlcy1vbGQ=";

async function mailbox_vault(): Promise<EncryptedVault> {
  const identity = await generate_identity_keypair(
    "family",
    "family@astermail.org",
    OLD_SECRET,
  );
  const { keypair: prekey } = await generate_signed_prekey(
    "family",
    "family@astermail.org",
    OLD_SECRET,
    identity.secret_key,
  );

  return {
    identity_key: identity.secret_key,
    signed_prekey: prekey.public_key,
    signed_prekey_private: prekey.secret_key,
    recovery_codes: [],
  };
}

async function older_identity(secret: string): Promise<string> {
  const pair = await generate_identity_keypair(
    "family",
    "family@astermail.org",
    secret,
  );

  return pair.secret_key;
}

async function fingerprint(armored: string): Promise<string> {
  return (await openpgp.readKey({ armoredKey: armored })).getFingerprint();
}

async function unlocks(armored: string, passphrase: string): Promise<boolean> {
  try {
    await openpgp.decryptKey({
      privateKey: await openpgp.readPrivateKey({ armoredKey: armored }),
      passphrase,
    });

    return true;
  } catch {
    return false;
  }
}

async function rotate_and_open(vault: EncryptedVault) {
  const rotated = await generate_rotated_credential(vault, OLD_SECRET);
  const opened = await decrypt_vault(
    rotated.encrypted_vault,
    rotated.vault_nonce,
    rotated.login_secret,
  );

  return { opened, login_secret: rotated.login_secret };
}

afterEach(() => {
  relock_control.refuse = null;
  vi.mocked(pgp_keys.reprotect_pgp_key).mockClear();
});

describe("shared mailbox credential rotation", () => {
  it("keeps earlier mailbox keys usable after a credential rotation", async () => {
    const older = await older_identity(OLD_SECRET);
    const vault = { ...(await mailbox_vault()), previous_keys: [older] };
    const { opened, login_secret } = await rotate_and_open(vault);
    const [relocked] = opened.previous_keys ?? [];

    expect(opened.previous_keys).toHaveLength(1);
    expect(await fingerprint(relocked)).toBe(await fingerprint(older));
    expect(await unlocks(relocked, login_secret)).toBe(true);
    expect(await unlocks(relocked, OLD_SECRET)).toBe(false);
  });

  it("keeps the replaced identity texts next to the ones already held", async () => {
    const older = await older_identity(OLD_SECRET);
    const vault = {
      ...(await mailbox_vault()),
      previous_keys: [older],
      legacy_identity_keys: ["earlier identity text"],
    };
    const { opened } = await rotate_and_open(vault);

    expect(opened.legacy_identity_keys).toEqual([
      "earlier identity text",
      vault.identity_key,
      older,
    ]);
    expect(vault.previous_keys).toEqual([older]);
    expect(vault.legacy_identity_keys).toEqual(["earlier identity text"]);
  });

  it("keeps an earlier key that the old secret does not open", async () => {
    const other = await older_identity("another secret for this key");
    const older = await older_identity(OLD_SECRET);
    const vault = {
      ...(await mailbox_vault()),
      previous_keys: [other, "not a key", older],
    };
    const { opened, login_secret } = await rotate_and_open(vault);
    const kept = opened.previous_keys ?? [];

    expect(kept.slice(0, 2)).toEqual([other, "not a key"]);
    expect(await unlocks(kept[2], login_secret)).toBe(true);
  });

  it("stops when an earlier key that opens cannot be locked again", async () => {
    const older = await older_identity(OLD_SECRET);
    const vault = { ...(await mailbox_vault()), previous_keys: [older] };

    relock_control.refuse = older;

    await expect(
      generate_rotated_credential(vault, OLD_SECRET),
    ).rejects.toThrow("relock failed");
  });

  it("marks the rotated vault so the mailbox keys are replaced on next use", async () => {
    const vault = await mailbox_vault();
    const rotated = await generate_rotated_credential(vault, OLD_SECRET);

    const opened = await decrypt_vault(
      rotated.encrypted_vault,
      rotated.vault_nonce,
      rotated.login_secret,
    );

    expect(opened.identity_rotation_pending).toBe(true);
    expect(has_pending_identity_rotation(opened)).toBe(true);
  });

  it("seals the rotated vault to the new secret only", async () => {
    const vault = await mailbox_vault();
    const rotated = await generate_rotated_credential(vault, OLD_SECRET);

    expect(rotated.login_secret).not.toBe(OLD_SECRET);
    await expect(
      decrypt_vault(rotated.encrypted_vault, rotated.vault_nonce, OLD_SECRET),
    ).rejects.toThrow();
  });

  it("keeps the mark when the vault is sealed again before the keys are replaced", async () => {
    const vault = await mailbox_vault();
    const rotated = await generate_rotated_credential(vault, OLD_SECRET);
    const opened = await decrypt_vault(
      rotated.encrypted_vault,
      rotated.vault_nonce,
      rotated.login_secret,
    );
    const resealed = await encrypt_vault(
      { ...opened, ratchet_regen_v4_done: true },
      rotated.login_secret,
    );
    const reopened = await decrypt_vault(
      resealed.encrypted_vault,
      resealed.vault_nonce,
      rotated.login_secret,
    );

    expect(has_pending_identity_rotation(reopened)).toBe(true);
  });

  it("does not report a pending rotation for an ordinary vault", async () => {
    const vault = await mailbox_vault();

    expect(has_pending_identity_rotation(vault)).toBe(false);
    expect(has_pending_identity_rotation(null)).toBe(false);
    expect(has_pending_identity_rotation(undefined)).toBe(false);
    expect(
      has_pending_identity_rotation({
        ...vault,
        identity_rotation_pending: false,
      }),
    ).toBe(false);
  });

  it("gives the rotated vault a new storage key and keeps the old one for reading", async () => {
    const old_kek = array_to_base64(crypto.getRandomValues(new Uint8Array(32)));
    const vault = {
      ...(await mailbox_vault()),
      data_kek: old_kek,
      data_kek_random: true,
      vault_format: 2,
    };
    const rotated = await generate_rotated_credential(vault, OLD_SECRET);
    const opened = await decrypt_vault(
      rotated.encrypted_vault,
      rotated.vault_nonce,
      rotated.login_secret,
    );

    expect(opened.data_kek).toBeTruthy();
    expect(opened.data_kek).not.toBe(old_kek);
    expect(opened.data_kek_random).toBe(true);
    expect((opened.legacy_keks ?? []).map((entry) => entry.k)).toContain(
      old_kek,
    );
    expect(opened.storage_rekey?.state).toBe("pending");
    expect(opened.storage_rekey?.prior_keys).toContain(old_kek);
    expect(vault.data_kek).toBe(old_kek);
  });
});
