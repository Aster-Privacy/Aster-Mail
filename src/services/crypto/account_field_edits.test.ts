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
import type { ContactFormData } from "@/types/contacts";

import { beforeEach, expect, it, vi } from "vitest";

import { account_row_aad, read_account_field } from "./account_row_field";
import * as legacy from "./legacy_keks";
import { encrypt_resealed_field, reseal_params } from "./reseal_mark";

import {
  reencrypt_alias_local_part,
  update_alias,
} from "@/services/api/aliases/crud";
import {
  array_to_base64,
  base64_to_array,
  decrypt_alias,
  decrypt_alias_field,
} from "@/services/api/aliases/crypto";
import {
  decrypt_contact_data,
  update_contact_encrypted,
} from "@/services/api/contacts";

const state = vi.hoisted(() => ({
  epoch: 0,
  owner: "owner",
  patch: vi.fn(),
  put: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({ api_client: state }));
vi.mock("./memory_key_store", () => ({
  get_vault_owner_id: () => state.owner,
  get_vault_account_epoch: () => state.epoch,
  on_vault_stored: () => () => undefined,
  on_vault_cleared: () => () => undefined,
}));
vi.mock("./storage_write_key", () => ({
  get_storage_write_crypto_key: () => key(),
  load_storage_write_key_bytes: async () => new Uint8Array(32).fill(8),
}));
vi.mock("./legacy_keks", async () => ({
  decrypt_aes_gcm_with_fallback: async (
    aes: CryptoKey,
    data: Uint8Array,
    iv: Uint8Array,
  ) => (await import("./reseal_mark")).open_resealed_or_legacy(aes, iv, data),
  open_aes_gcm_with_fallback: async (
    aes: CryptoKey,
    data: Uint8Array,
    iv: Uint8Array,
  ) => ({
    plaintext: await (
      await import("./reseal_mark")
    ).open_resealed_or_legacy(aes, iv, data),
    fallback_key: null,
  }),
  open_with_stored_data_fallback: async () => null,
  get_legacy_crypto_keys: () => [],
}));

function key() {
  return crypto.subtle.importKey(
    "raw",
    new Uint8Array(32).fill(8),
    "AES-GCM",
    false,
    ["encrypt", "decrypt"],
  );
}

beforeEach(() => {
  state.epoch++;
  state.patch.mockReset().mockResolvedValue({ data: { success: true } });
  state.put.mockReset().mockResolvedValue({ data: { success: true } });
});

it.each(["local_part", "display_name", "data"] as const)(
  "preserves %s on an existing row",
  async (field) => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const additionalData = account_row_aad("owner", "record", field);
    const plaintext = new TextEncoder().encode(
      field === "data" ? '{"first_name":"Name"}' : "name",
    );
    const sealed = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv, additionalData },
      await key(),
      plaintext,
    );
    const data = array_to_base64(new Uint8Array(sealed));
    const nonce = array_to_base64(iv);

    if (field === "data") {
      const opened = await decrypt_contact_data(
        data,
        nonce,
        undefined,
        undefined,
        "record",
      );

      await update_contact_encrypted("record", {
        ...opened,
        first_name: "changed",
        emails: [],
      } as ContactFormData);
    } else {
      expect(await decrypt_alias_field(data, nonce, "record", field)).toBe(
        "name",
      );
      const historical_iv = crypto.getRandomValues(new Uint8Array(12));
      const historical = await crypto.subtle.encrypt(
        reseal_params(historical_iv, false),
        await key(),
        plaintext,
      );

      await expect(
        decrypt_alias_field(
          array_to_base64(new Uint8Array(historical)),
          array_to_base64(historical_iv),
          "record",
          field,
        ),
      ).rejects.toThrow();
      if (field === "local_part")
        await reencrypt_alias_local_part("record", "changed");
      else await update_alias("record", { display_name: "changed" });
    }

    const body = (field === "data" ? state.put : state.patch).mock.calls[0][1];
    const next = base64_to_array(body["encrypted_" + field]);
    const next_iv = base64_to_array(body[field + "_nonce"]);
    const updated = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: next_iv, additionalData },
      await key(),
      next,
    );

    expect(new TextDecoder().decode(updated)).toContain("changed");
    await expect(
      crypto.subtle.decrypt(
        { name: "AES-GCM", iv: next_iv },
        await key(),
        next,
      ),
    ).rejects.toThrow();
  },
);

it("retains framed edits only in the original account session", async () => {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await encrypt_resealed_field(
    reseal_params(iv),
    await key(),
    new TextEncoder().encode("name"),
  );

  await decrypt_alias_field(
    array_to_base64(new Uint8Array(sealed)),
    array_to_base64(iv),
    "row",
    "display_name",
  );
  await update_alias("row", { display_name: "updated" });
  await update_alias("other", { display_name: "other" });
  state.epoch++;
  await update_alias("row", { display_name: "new" });

  for (const [index, [, body]] of state.patch.mock.calls.entries()) {
    const bytes = base64_to_array(body.encrypted_display_name);
    const nonce = base64_to_array(body.display_name_nonce);

    if (index === 0) {
      expect(new TextDecoder().decode(bytes.subarray(0, 8))).toBe("ASTERR02");
      await crypto.subtle.decrypt(
        reseal_params(nonce),
        await key(),
        bytes.subarray(8),
      );
    } else {
      await crypto.subtle.decrypt(
        reseal_params(nonce, false),
        await key(),
        bytes,
      );
    }
  }
});

it("discards edits started under another account", async () => {
  const pending = update_alias("record", { display_name: "pending" });

  state.epoch++;
  await expect(pending).rejects.toThrow("Account changed");
  expect(state.patch).not.toHaveBeenCalled();
});

it("does not remember an unreadable frame", async () => {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = new Uint8Array(
    await encrypt_resealed_field(
      reseal_params(iv),
      await key(),
      new TextEncoder().encode("name"),
    ),
  );

  sealed[sealed.length - 1] ^= 1;
  await expect(
    decrypt_alias_field(
      array_to_base64(sealed),
      array_to_base64(iv),
      "row",
      "display_name",
    ),
  ).rejects.toThrow();
  await update_alias("row", { display_name: "edited" });
  const [, body] = state.patch.mock.calls[0];
  const bytes = base64_to_array(body.encrypted_display_name);
  const nonce = base64_to_array(body.display_name_nonce);
  const opened = await crypto.subtle.decrypt(
    reseal_params(nonce, false),
    await key(),
    bytes,
  );

  expect(new TextDecoder().decode(opened)).toBe("edited");
});

it.each(["local_part", "display_name", "data"] as const)(
  "keeps the current %s format across refreshes",
  async (field) => {
    const aes = await key();
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const bytes = new TextEncoder().encode("name");
    const current = new Uint8Array(
      await crypto.subtle.encrypt(
        {
          name: "AES-GCM",
          iv,
          additionalData: account_row_aad("owner", "record", field),
        },
        aes,
        bytes,
      ),
    );

    for (const framed of [true, false]) {
      const nonce = crypto.getRandomValues(new Uint8Array(12));
      const previous = new Uint8Array(
        await encrypt_resealed_field(reseal_params(nonce, framed), aes, bytes),
      );
      const read = (id: string) =>
        read_account_field(aes, previous, nonce, id, field);

      await read("record");
      await read_account_field(aes, current, iv, "record", field);
      await expect(read("record")).rejects.toThrow();
      await read_account_field(aes, current, iv, "record", field);
      await read("other");
      if (field === "local_part") {
        for (const is_random of [true, false]) {
          const alias = {
            id: "record",
            domain: "example.org",
            is_random,
            encrypted_local_part: array_to_base64(bytes),
            local_part_nonce: "",
            is_retained_primary: true,
            retained_local_part: "old",
          } as Parameters<typeof decrypt_alias>[0];

          expect(await decrypt_alias(alias)).toMatchObject({
            decryption_failed: true,
            local_part: "",
          });
        }
      }
      state.epoch++;
      await read("record");
    }
  },
);

it("discards an earlier read that finishes after the format changes", async () => {
  const aes = await key();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const current = new Uint8Array(
    await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv,
        additionalData: account_row_aad("owner", "record", "data"),
      },
      aes,
      new TextEncoder().encode("current"),
    ),
  );
  let finish!: (bytes: ArrayBuffer) => void;
  const deferred = new Promise<ArrayBuffer>((resolve) => {
    finish = resolve;
  });
  const fallback = vi
    .spyOn(legacy, "open_aes_gcm_with_fallback")
    .mockReturnValueOnce(
      deferred.then((plaintext) => ({ plaintext, fallback_key: null })),
    );

  try {
    const pending = read_account_field(
      aes,
      new Uint8Array(24),
      crypto.getRandomValues(new Uint8Array(12)),
      "record",
      "data",
    );

    await read_account_field(aes, current, iv, "record", "data");

    const late = new ArrayBuffer(3);

    new Uint8Array(late).fill(1);
    finish(late);
    await expect(pending).rejects.toThrow("Record format changed");
    expect(new Uint8Array(late)).toEqual(new Uint8Array(3));
  } finally {
    fallback.mockRestore();
  }
});
