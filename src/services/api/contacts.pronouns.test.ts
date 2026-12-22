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
import type { Contact, ContactFormData } from "@/types/contacts";

import { beforeEach, describe, expect, it, vi } from "vitest";

const keys = vi.hoisted(() => ({
  raw: new Uint8Array(32).fill(9),
  vault: { data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(9))) },
}));

const api = vi.hoisted(() => ({
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
  get: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "contact-owner",
  get_derived_encryption_key: () => keys.raw.slice(),
  get_vault_from_memory: () => keys.vault,
  get_or_create_derived_encryption_crypto_key: () =>
    crypto.subtle.importKey("raw", keys.raw, "AES-GCM", false, [
      "encrypt",
      "decrypt",
    ]),
  on_vault_cleared: () => () => undefined,
  on_vault_stored: () => () => undefined,
  get_vault_account_epoch: () => 0,
}));

vi.mock("./client", () => ({ api_client: api }));

import {
  create_contact_encrypted,
  decrypt_contact,
  update_contact_encrypted,
} from "./contacts";

import {
  contact_to_form_data,
  reconcile_entry_fields,
  sync_legacy_fields,
} from "@/components/common/hooks/contacts_state_helpers";
import { CONTACT_DATA_VERSION } from "@/types/contacts";

const PLAIN_VALUE = "zie/zir-probe";

function form(pronouns?: string): ContactFormData {
  return {
    first_name: "Sam",
    last_name: "Rivera",
    emails: ["sam.rivera@example.com"],
    ...(pronouns === undefined ? {} : { pronouns }),
  };
}

function stored(body: Record<string, string>): Contact {
  return {
    id: "c1",
    contact_token: "token",
    encrypted_data: body.encrypted_data,
    data_nonce: body.data_nonce,
    integrity_hash: body.integrity_hash,
    data_version: CONTACT_DATA_VERSION,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  };
}

async function saved(data: ContactFormData) {
  await update_contact_encrypted("c1", data);

  return decrypt_contact(stored(api.put.mock.calls.at(-1)![1]));
}

function expect_hidden(path: string, body: unknown) {
  const strings = Object.values(body as Record<string, unknown>).filter(
    (value): value is string => typeof value === "string",
  );
  const decoded = strings.map((value) => {
    try {
      return atob(value);
    } catch {
      return "";
    }
  });

  expect(path).not.toContain(PLAIN_VALUE);
  expect([...strings, ...decoded].join("\n")).not.toContain(PLAIN_VALUE);
  expect(Object.keys(body as object)).not.toContain("pronouns");
}

describe("contact pronouns storage", () => {
  beforeEach(() => {
    api.post.mockReset().mockResolvedValue({ data: { id: "c1" } });
    api.put.mockReset().mockResolvedValue({ data: { success: true } });
  });

  it("sends the value only inside the ciphertext", async () => {
    await create_contact_encrypted(form(PLAIN_VALUE));
    await update_contact_encrypted("c1", form(PLAIN_VALUE));

    expect_hidden(api.post.mock.calls[0][0], api.post.mock.calls[0][1]);
    expect_hidden(api.put.mock.calls[0][0], api.put.mock.calls[0][1]);
  });

  it("does not derive a search token from the value", async () => {
    await update_contact_encrypted("c1", form());
    await update_contact_encrypted("c1", form(PLAIN_VALUE));
    const [without, with_value] = api.put.mock.calls.map((call) => call[1]);

    for (const key of [
      "name_search_token",
      "email_search_token",
      "company_search_token",
    ]) {
      expect(with_value[key]).toEqual(without[key]);
    }
  });

  it.each(["they/them", "\u05d4\u05d9\u05d0/\u05d4\u05dd", "\u{1f308} they"])(
    "round trips %s",
    async (value) => {
      expect((await saved(sync_legacy_fields(form(value)))).pronouns).toBe(
        value,
      );
    },
  );

  it("keeps the value when another field is edited", async () => {
    const first = await saved(form("they/them"));
    const second = await saved(
      sync_legacy_fields({ ...contact_to_form_data(first), company: "Acme" }),
    );

    expect(second.company).toBe("Acme");
    expect(second.pronouns).toBe("they/them");
  });

  it("clears the value and accepts a contact that never had one", async () => {
    expect((await saved(form())).pronouns).toBeUndefined();

    const first = await saved(form("they/them"));
    const cleared = await saved(
      sync_legacy_fields({ ...contact_to_form_data(first), pronouns: "  " }),
    );

    expect(cleared.pronouns).toBeUndefined();
  });

  it("flattens line breaks and limits the length on save", () => {
    expect(sync_legacy_fields(form(" she\r\nher\u0007 ")).pronouns).toBe(
      "she  her",
    );
    expect(
      Array.from(
        sync_legacy_fields(form("\u{1f308}".repeat(500))).pronouns ?? "",
      ),
    ).toHaveLength(200);
  });

  it("keeps a longer saved value until the field itself is edited", async () => {
    const long_value = "a".repeat(260);
    const first = contact_to_form_data(await saved(form(long_value)));

    for (const save of [sync_legacy_fields, reconcile_entry_fields]) {
      const other_edit = await saved(save({ ...first, company: "Acme" }, first));

      expect(other_edit.company).toBe("Acme");
      expect(other_edit.pronouns).toBe(long_value);
      expect(
        save({ ...first, pronouns: `${long_value}b` }, first).pronouns,
      ).toBe("a".repeat(200));
      expect(save({ ...first, pronouns: "" }, first).pronouns).toBeUndefined();
    }
  });
});
