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
import type { EncryptedVault } from "./key_manager_core";

import { beforeAll, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

vi.mock("../account_manager", () => ({
  get_current_account: async () => null,
}));

import {
  private_key_unlocks,
  repair_vault_pgp_keys,
} from "./identity_key_materials";
import { generate_identity_keypair } from "./key_manager_pgp_keygen";
import { replace_locked_identity } from "./recovery_identity_replace";

const FORGOTTEN = "Old-Passw0rd-before-reset";
const CURRENT = "New-Passw0rd-after-reset";
const ADDRESS = "alice@example.test";

async function seal_to(public_key: string): Promise<string> {
  return (await openpgp.encrypt({
    message: await openpgp.createMessage({ text: "hello" }),
    encryptionKeys: await openpgp.readKey({ armoredKey: public_key }),
  })) as string;
}

async function open_with(
  armored: string,
  password: string,
  sealed: string,
): Promise<string> {
  const { data } = await openpgp.decrypt({
    message: await openpgp.readMessage({ armoredMessage: sealed }),
    decryptionKeys: await openpgp.decryptKey({
      privateKey: await openpgp.readPrivateKey({ armoredKey: armored }),
      passphrase: password,
    }),
  });

  return data as string;
}

describe("replace_locked_identity", () => {
  let locked: Awaited<ReturnType<typeof generate_identity_keypair>>;
  let earlier: Awaited<ReturnType<typeof generate_identity_keypair>>;
  let result: Awaited<ReturnType<typeof replace_locked_identity>>;

  beforeAll(async () => {
    locked = await generate_identity_keypair("alice", ADDRESS, FORGOTTEN);
    earlier = await generate_identity_keypair("alice", ADDRESS, CURRENT);

    const vault: EncryptedVault = {
      identity_key: locked.secret_key,
      previous_keys: [earlier.secret_key, locked.secret_key],
      signed_prekey: "old-prekey",
      signed_prekey_private: "old-prekey-private",
      recovery_codes: ["CODE-1"],
      data_kek: "storage-key",
      ratchet_identity_key: "ratchet-identity",
      ratchet_identity_public: "ratchet-identity-public",
    };

    result = await replace_locked_identity(vault, CURRENT, ADDRESS);
  }, 120000);

  it("opens mail sent to the published key with the new password", async () => {
    const sealed = await seal_to(atob(result.fresh_keys.identity_key));

    expect(await open_with(result.vault.identity_key, CURRENT, sealed)).toBe(
      "hello",
    );
    expect(result.fresh_keys.pgp_key.public_key_armored).toBe(
      atob(result.fresh_keys.identity_key),
    );
    expect(
      await private_key_unlocks(result.vault.signed_prekey_private, CURRENT),
    ).toBe(true);
  });

  it("signs the new prekey with the new identity", async () => {
    const verified = await openpgp.verify({
      message: await openpgp.readMessage({
        armoredMessage: atob(result.fresh_keys.signed_prekey_signature),
      }),
      verificationKeys: await openpgp.readKey({
        armoredKey: atob(result.fresh_keys.identity_key),
      }),
    });

    expect(String(verified.data).replace(/\r\n/g, "\n").trim()).toBe(
      atob(result.fresh_keys.signed_prekey).replace(/\r\n/g, "\n").trim(),
    );
    expect(await verified.signatures[0].verified).toBe(true);
  });

  it("keeps the locked key and everything else in the vault", () => {
    expect(result.vault.previous_keys).toEqual([
      locked.secret_key,
      earlier.secret_key,
    ]);
    expect(result.vault.data_kek).toBe("storage-key");
    expect(result.vault.ratchet_identity_key).toBe("ratchet-identity");
    expect(result.vault.ratchet_identity_public).toBe(
      "ratchet-identity-public",
    );
    expect(result.vault.legacy_keks).toHaveLength(4);
  });

  it("opens earlier mail once the previous password is entered", async () => {
    const sealed = await seal_to(locked.public_key);
    const repaired = await repair_vault_pgp_keys(
      result.vault,
      FORGOTTEN,
      CURRENT,
    );

    expect(repaired.identity_key).toBe(result.vault.identity_key);

    const opened = await Promise.all(
      repaired.previous_keys.map((key) =>
        open_with(key, CURRENT, sealed).catch(() => null),
      ),
    );

    expect(opened).toContain("hello");
  }, 120000);
});
