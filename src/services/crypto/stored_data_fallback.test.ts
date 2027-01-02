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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import vector from "./__fixtures__/stored_data_fallback_vector.json";
import { array_to_base64, base64_to_array } from "./base64";
import { decrypt_with_ios_storage_keys } from "./legacy_ios_envelope";
import {
  clear_vault_from_memory,
  store_vault_in_memory,
} from "./memory_key_store";
import { encrypt_metadata } from "./envelope";
import { MAIL_METADATA_CONTEXT } from "./constants";
import {
  create_default_metadata,
  decrypt_mail_metadata,
} from "./mail_metadata_core";
import {
  build_reseal_keys,
  derive_escrow_aes_key,
  open_under_old,
  try_open,
} from "./storage_rotation/reseal_keys";
import {
  derive_storage_hmac_key,
  verify_with_storage_lookup_keys,
} from "./storage_write_key";
import {
  copy_unwiped,
  derive_fallback_storage_root,
  fallback_storage_roots,
  load_fallback_storage_keys,
} from "./stored_data_fallback";

import {
  decrypt_folder_field,
  encrypt_folder_field,
} from "@/hooks/use_folders/crypto";
import {
  decrypt_contact_data,
  encrypt_contact_data,
} from "@/services/api/contacts";
import { api_client } from "@/services/api/client";
import { create_signature, decrypt_signature } from "@/services/api/signatures";

const derivations = vi.hoisted(() => ({ count: 0 }));

vi.mock("@noble/hashes/hkdf.js", async (import_original) => {
  const original =
    await import_original<typeof import("@noble/hashes/hkdf.js")>();

  return {
    ...original,
    hkdf: (...args: Parameters<typeof original.hkdf>) => {
      const salt = args[2];

      if (
        salt instanceof Uint8Array &&
        new TextDecoder().decode(salt) === "aster.storage.fallback.pq.v1"
      ) {
        derivations.count += 1;
      }

      return original.hkdf(...args);
    },
  };
});

const PASSWORD = "Stored-Data-Passw0rd-27";
const OTHER_ACCOUNT = "91c4d7aa-2e0b-4b7e-8f15-6d3a9b0c5e21";
const IDENTITY_KEY = "test-identity-key";
const LONG_TEST = { timeout: 120000 };
const own_keys = { ratchet_pq_identity_seed: vector.pq_identity_seed };
const other_keys = { ratchet_pq_identity_seed: vector.other_pq_identity_seed };

function make_vault(overrides: Partial<EncryptedVault> = {}): EncryptedVault {
  return {
    identity_key: IDENTITY_KEY,
    signed_prekey: "test-signed-prekey",
    signed_prekey_private: "test-signed-prekey-private",
    recovery_codes: [],
    data_kek: array_to_base64(crypto.getRandomValues(new Uint8Array(32))),
    data_kek_random: true,
    vault_format: 2,
    ...overrides,
  };
}

function unlock(
  overrides: Partial<EncryptedVault>,
  account_id: string | undefined = vector.account_id,
): Promise<void> {
  return store_vault_in_memory(make_vault(overrides), PASSWORD, account_id);
}

function retired(keys: Partial<EncryptedVault>) {
  return [
    {
      ratchet_identity_key: "",
      ratchet_identity_public: "earlier",
      ratchet_signed_prekey: "",
      ratchet_signed_prekey_public: "",
      ...keys,
    },
  ] as EncryptedVault["ratchet_previous_keys"];
}

function open_folder_name(): Promise<string> {
  const { ciphertext, nonce } = vector.folder_name;

  return decrypt_folder_field(ciphertext, nonce, IDENTITY_KEY);
}

function open_contact(integrity_hash = vector.contact.integrity_hash) {
  const { ciphertext, nonce, data_version } = vector.contact;

  return decrypt_contact_data(ciphertext, nonce, integrity_hash, data_version);
}

function open_bound_contact(row_id = vector.bound_contact.row_id) {
  const { ciphertext, nonce, integrity_hash, data_version } =
    vector.bound_contact;

  return decrypt_contact_data(
    ciphertext,
    nonce,
    integrity_hash,
    data_version,
    row_id,
  );
}

function open_signature() {
  return decrypt_signature({
    id: "signature",
    encrypted_name: vector.signature.name.ciphertext,
    name_nonce: vector.signature.name.nonce,
    encrypted_content: vector.signature.content.ciphertext,
    content_nonce: vector.signature.content.nonce,
    is_default: false,
    is_html: false,
  } as Parameters<typeof decrypt_signature>[0]);
}

async function expect_rows_open(): Promise<void> {
  expect(await open_folder_name()).toBe(vector.folder_name.text);
  expect(await open_contact()).toMatchObject(JSON.parse(vector.contact.text));
  expect(await open_bound_contact()).toMatchObject(
    JSON.parse(vector.bound_contact.text),
  );
  expect(await open_signature()).toMatchObject({
    name: vector.signature.name.text,
    content: vector.signature.content.text,
  });
}

async function expect_rows_closed(): Promise<void> {
  await expect(open_folder_name()).rejects.toThrow();
  await expect(open_contact()).rejects.toThrow();
  await expect(open_bound_contact()).rejects.toThrow();
  await expect(open_signature()).rejects.toThrow();
}

beforeEach(() => {
  localStorage.clear();
  derivations.count = 0;
});

afterEach(() => {
  clear_vault_from_memory();
});

describe("shared vector", () => {
  it("gives the same key from the stored secret and the seed", () => {
    const secret = base64_to_array(vector.pq_identity_secret);
    const root = derive_fallback_storage_root(secret, vector.account_id);

    expect(array_to_base64(root!)).toBe(vector.root);
    expect(
      fallback_storage_roots(own_keys, vector.account_id).map(array_to_base64),
    ).toEqual([vector.root]);
  });

  it("treats an uppercase account ID like a lowercase one", () => {
    const secret = base64_to_array(vector.pq_identity_secret);
    const root = derive_fallback_storage_root(
      secret,
      vector.account_id.toUpperCase(),
    );

    expect(array_to_base64(root!)).toBe(vector.root);
  });

  it("skips a secret of the wrong length and an unknown account", () => {
    const secret = base64_to_array(vector.pq_identity_secret);

    expect(
      derive_fallback_storage_root(secret.slice(1), vector.account_id),
    ).toBeNull();
    expect(derive_fallback_storage_root(secret, "someone")).toBeNull();
    expect(fallback_storage_roots(own_keys, null)).toEqual([]);
  });

  it("tries the current keys first and each secret once", () => {
    const roots = fallback_storage_roots(
      {
        ratchet_pq_identity_key: vector.pq_identity_secret,
        ratchet_pq_identity_seed: vector.other_pq_identity_seed,
        ratchet_previous_keys: retired(own_keys),
      },
      vector.account_id,
    );

    expect(roots.map(array_to_base64)).toEqual([
      vector.root,
      vector.other_root,
    ]);
  });
});

describe("stored rows", () => {
  it("open with the seed", LONG_TEST, async () => {
    await unlock(own_keys);
    await expect_rows_open();
  });

  it("open with the stored secret", LONG_TEST, async () => {
    await unlock({ ratchet_pq_identity_key: vector.pq_identity_secret });
    await expect_rows_open();
  });

  it("open after the identity key changed", LONG_TEST, async () => {
    await unlock({
      ...other_keys,
      ratchet_previous_keys: retired(own_keys),
    });
    await expect_rows_open();
  });

  it("stay closed with the keys of another account", LONG_TEST, async () => {
    await unlock(other_keys, OTHER_ACCOUNT);
    await expect_rows_closed();
  });

  it("stay closed under another account ID", LONG_TEST, async () => {
    await unlock(own_keys, OTHER_ACCOUNT);
    await expect_rows_closed();
  });

  it("stay closed in an account without these keys", LONG_TEST, async () => {
    await unlock({});
    await expect_rows_closed();
    expect(derivations.count).toBe(0);
  });

  it("open once the missing keys arrive", LONG_TEST, async () => {
    await unlock(other_keys);
    await expect(open_folder_name()).rejects.toThrow();
    await unlock({ ...other_keys, ratchet_previous_keys: retired(own_keys) });
    expect(await open_folder_name()).toBe(vector.folder_name.text);
  });

  it("derive the key once for all rows", LONG_TEST, async () => {
    await unlock(own_keys);
    await expect_rows_open();
    await expect_rows_open();
    expect(derivations.count).toBe(1);
  });

  it("keep the contact checks", LONG_TEST, async () => {
    await unlock(own_keys);

    const changed = base64_to_array(vector.contact.integrity_hash);

    changed[0] ^= 1;
    await expect(open_contact(array_to_base64(changed))).rejects.toThrow();
    await expect(open_bound_contact(OTHER_ACCOUNT)).rejects.toThrow();
  });

  it("don't pass a check made with an unknown key", LONG_TEST, async () => {
    await unlock(own_keys);

    const { label, input, token } = vector.lookup_token;
    const data = new TextEncoder().encode(input);

    expect(
      await verify_with_storage_lookup_keys(
        label,
        base64_to_array(token),
        data,
      ),
    ).toBe(true);
    expect(
      await verify_with_storage_lookup_keys(label, new Uint8Array(32), data),
    ).toBe(false);
  });
});

describe("rows under today's key", () => {
  it("open without deriving another key", LONG_TEST, async () => {
    await unlock(own_keys);

    const row_id = vector.bound_contact.row_id;
    const sealed = await encrypt_contact_data({
      first_name: "Grace",
      last_name: "Hopper",
      emails: ["grace@example.test"],
    });

    expect(
      await decrypt_contact_data(
        sealed.encrypted_data,
        sealed.data_nonce,
        sealed.integrity_hash,
        vector.contact.data_version,
        row_id,
      ),
    ).toMatchObject({ first_name: "Grace" });
    expect(derivations.count).toBe(0);
  });

  it("open without it when bound to their record", LONG_TEST, async () => {
    const data_kek = crypto.getRandomValues(new Uint8Array(32));

    await unlock({ ...own_keys, data_kek: array_to_base64(data_kek) });

    const key = await crypto.subtle.importKey(
      "raw",
      data_kek,
      "AES-GCM",
      false,
      ["encrypt"],
    );
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const { additional_data, row_id, text } = vector.bound_contact;
    const ciphertext = await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv,
        additionalData: new TextEncoder().encode(additional_data),
      },
      key,
      new TextEncoder().encode(text),
    );

    expect(
      await decrypt_contact_data(
        array_to_base64(new Uint8Array(ciphertext)),
        array_to_base64(iv),
        undefined,
        undefined,
        row_id,
      ),
    ).toMatchObject(JSON.parse(text));
    expect(derivations.count).toBe(0);
  });

  it("open folders and signatures without it", LONG_TEST, async () => {
    await unlock(own_keys);

    const folder = await encrypt_folder_field("Travel", IDENTITY_KEY);

    expect(
      await decrypt_folder_field(folder.encrypted, folder.nonce, IDENTITY_KEY),
    ).toBe("Travel");
    expect(derivations.count).toBe(0);

    const post = vi.spyOn(api_client, "post").mockResolvedValue({});

    await create_signature({ name: "Work", content: "Regards" } as Parameters<
      typeof create_signature
    >[0]);

    const sealed = post.mock.calls[0][1] as object;

    post.mockRestore();

    expect(
      await decrypt_signature({
        id: "signature",
        is_html: false,
        ...sealed,
      } as Parameters<typeof decrypt_signature>[0]),
    ).toMatchObject({ name: "Work", content: "Regards" });
    expect(derivations.count).toBe(0);
  });
});

describe("other readers", () => {
  it("open separate account and mail fields", LONG_TEST, async () => {
    await unlock(own_keys);

    const opened = await decrypt_with_ios_storage_keys(
      base64_to_array(vector.folder_name.ciphertext),
      base64_to_array(vector.folder_name.nonce),
    );

    expect(new TextDecoder().decode(opened!)).toBe(vector.folder_name.text);
  });

  it("open mail details", LONG_TEST, async () => {
    await unlock(own_keys);

    const sealed = await encrypt_metadata(
      { ...create_default_metadata(), size_bytes: 4321 },
      base64_to_array(vector.root),
      MAIL_METADATA_CONTEXT,
    );

    expect(
      await decrypt_mail_metadata(sealed!.encrypted_data, sealed!.nonce),
    ).toMatchObject({ size_bytes: 4321 });
  });

  it("let the storage key change move the rows", async () => {
    const vault = make_vault(own_keys);
    const { ciphertext, nonce } = vector.folder_name;
    const keys = await build_reseal_keys(vault, {
      owner_id: vector.account_id,
    });
    const opened = await open_under_old(keys!, ciphertext, nonce);

    expect(new TextDecoder().decode(opened!)).toBe(vector.folder_name.text);

    const without_owner = await build_reseal_keys(vault);

    expect(await open_under_old(without_owner!, ciphertext, nonce)).toBeNull();
  });

  it("leave saved message copies out of the storage key change", async () => {
    const earlier = crypto.getRandomValues(new Uint8Array(32));
    const nonce = crypto.getRandomValues(new Uint8Array(12));
    const text = new TextEncoder().encode("copy");
    const seal = async (raw: Uint8Array) =>
      new Uint8Array(
        await crypto.subtle.encrypt(
          { name: "AES-GCM", iv: nonce },
          await derive_escrow_aes_key(raw),
          text,
        ),
      );
    const keys = (await build_reseal_keys(
      make_vault({
        ...own_keys,
        legacy_keks: [earlier, base64_to_array(vector.root)].map((raw) => ({
          k: array_to_base64(raw),
        })) as EncryptedVault["legacy_keks"],
      }),
      { owner_id: vector.account_id },
    ))!;
    const open = async (copy: Uint8Array) =>
      (
        await Promise.all(
          [...keys.old_escrow, ...keys.untrusted_escrow].map((key) =>
            try_open(key, copy, nonce),
          ),
        )
      ).filter(Boolean).length;

    expect(keys.old_aes).toHaveLength(2);
    expect(await open(await seal(earlier))).toBe(1);
    expect(await open(await seal(base64_to_array(vector.root)))).toBe(0);
  });
});

describe("held keys", () => {
  it("are wiped when the vault is cleared", LONG_TEST, async () => {
    await unlock(own_keys);

    const [{ raw }] = await load_fallback_storage_keys();

    expect(array_to_base64(raw)).toBe(vector.root);
    clear_vault_from_memory();
    expect(raw.every((byte) => byte === 0)).toBe(true);
    expect(copy_unwiped(raw)).toBeNull();

    await unlock(own_keys);
    await expect_rows_open();
  });

  it("aren't returned when the vault is cleared meanwhile", async () => {
    await unlock(own_keys);

    const loading = load_fallback_storage_keys();

    clear_vault_from_memory();
    expect(await loading).toEqual([]);
  });

  it("never serve a check after they were wiped", LONG_TEST, async () => {
    await unlock(own_keys);

    const info = "contacts-integrity-test";
    const data = new TextEncoder().encode("row");
    const wiped_key = await derive_storage_hmac_key(new Uint8Array(32), info);
    const signature = new Uint8Array(
      await crypto.subtle.sign("HMAC", wiped_key, data),
    );
    const keys = await load_fallback_storage_keys();

    keys.forEach(({ raw }) => raw.fill(0));
    expect(await verify_with_storage_lookup_keys(info, signature, data)).toBe(
      false,
    );

    const sealed = await encrypt_metadata(
      create_default_metadata(),
      new Uint8Array(32),
      MAIL_METADATA_CONTEXT,
    );

    expect(
      await decrypt_mail_metadata(sealed!.encrypted_data, sealed!.nonce),
    ).toBeNull();
  });
});
