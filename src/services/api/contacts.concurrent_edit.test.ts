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
import type { DecryptedContact } from "@/types/contacts";

import { beforeEach, describe, expect, it, vi } from "vitest";

const get = vi.fn();
const put = vi.fn();

vi.mock("./client", () => ({
  api_client: {
    get: (...args: unknown[]) => get(...args),
    put: (...args: unknown[]) => put(...args),
    post: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("./contact_photos", () => ({ delete_contact_photo: vi.fn() }));

vi.mock("@/services/crypto/account_row_field", () => ({
  snapshot_account_field: () => undefined,
  write_account_field: async (_key: unknown, plaintext: Uint8Array) => ({
    nonce: new Uint8Array(12),
    ciphertext: new Uint8Array(plaintext).buffer,
  }),
  read_account_field: async (_key: unknown, ciphertext: Uint8Array) =>
    ciphertext,
}));

vi.mock("@/services/crypto/memory_key_store", () => {
  const raw = new Uint8Array(32).fill(9);

  return {
    get_vault_owner_id: () => "contact-owner",
    get_derived_encryption_key: () => raw.slice(),
    get_vault_from_memory: () => ({
      data_kek: btoa(String.fromCharCode(...raw)),
    }),
    get_or_create_derived_encryption_crypto_key: () =>
      crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
        "encrypt",
        "decrypt",
      ]),
    on_vault_cleared: () => () => undefined,
    on_vault_stored: () => () => undefined,
    get_vault_account_epoch: () => 0,
  };
});

const { update_contact_encrypted } = await import("./contacts");
const { merge_contact_forms } = await import("./contacts_merge");
const { contact_to_form_data, saved_contact } =
  await import("@/components/common/hooks/contacts_state_helpers");

const base = {
  id: "c1",
  first_name: "Sam",
  last_name: "Lee",
  emails: ["sam@example.com"],
  is_favorite: false,
  revision: 3,
  created_at: "",
  updated_at: "",
} as DecryptedContact;

const form = { first_name: "Sam", last_name: "Lee", is_favorite: false };

describe("merge_contact_forms", () => {
  it("keeps additions from both sides and drops only real removals", () => {
    const merged = merge_contact_forms(
      { ...form, emails: ["a@x.org", "b@x.org"] },
      { ...form, emails: ["b@x.org", "mine@x.org"] },
      { ...form, emails: ["a@x.org", "b@x.org", "theirs@x.org"] },
    );

    expect(merged.emails).toEqual(["b@x.org", "mine@x.org", "theirs@x.org"]);
  });

  it("keeps the other version in history when both changed a value", () => {
    const merged = merge_contact_forms(
      { ...form, emails: [], notes: "old" },
      { ...form, emails: [], notes: "mine" },
      { ...form, emails: [], notes: "theirs" },
    );

    expect(merged.notes).toBe("mine");
    expect(merged.revisions?.[0].data.notes).toBe("theirs");
  });
});

describe("update_contact_encrypted", () => {
  beforeEach(() => {
    get.mockReset();
    put.mockReset();
  });

  it("sends the revision the edit started from", async () => {
    put.mockResolvedValue({ data: { success: true } });

    await update_contact_encrypted("c1", { ...base, notes: "hi" }, base);

    expect(put.mock.calls[0][1].expected_revision).toBe(3);
  });

  it("merges with the newer copy instead of replacing it", async () => {
    const newer = new TextEncoder().encode(
      JSON.stringify({ ...form, emails: ["sam@example.com"], phone: "555" }),
    );

    put
      .mockResolvedValueOnce({ error: "changed", code: "CONFLICT" })
      .mockResolvedValueOnce({ data: { success: true } });
    get.mockResolvedValue({
      data: {
        id: "c1",
        revision: 4,
        encrypted_data: btoa(String.fromCharCode(...newer)),
        data_nonce: btoa("nonce-nonce1"),
      },
    });

    const result = await update_contact_encrypted(
      "c1",
      { ...form, emails: ["sam@example.com"], notes: "hi" },
      base,
    );

    expect(result.error).toBeUndefined();

    const sent = put.mock.calls[1][1];
    const written = JSON.parse(
      new TextDecoder().decode(
        Uint8Array.from(atob(sent.encrypted_data), (c) => c.charCodeAt(0)),
      ),
    );

    expect(get.mock.calls[0][1]).toMatchObject({
      skip_cache: true,
      skip_dedup: true,
    });
    expect(sent.expected_revision).toBe(4);
    expect(written).toMatchObject({ notes: "hi", phone: "555" });
  });
});

describe("saving from a copy that is behind", () => {
  let stored: Record<string, unknown>;
  let revision: number;

  const encode = (value: unknown) =>
    btoa(
      String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value))),
    );
  const decode = (value: string) =>
    JSON.parse(
      new TextDecoder().decode(
        Uint8Array.from(atob(value), (c) => c.charCodeAt(0)),
      ),
    );

  const remote_change = (change: Record<string, unknown>) => {
    stored = { ...stored, ...change };
    revision += 1;
  };

  const save = async (
    local: DecryptedContact,
    change: Record<string, unknown>,
  ) => {
    const response = await update_contact_encrypted(
      local.id,
      { ...contact_to_form_data(local), ...change },
      local,
    );

    expect(response.error).toBeUndefined();

    return saved_contact({ ...local, ...change }, response);
  };

  beforeEach(() => {
    stored = { ...form, emails: ["sam@example.com"] };
    revision = 3;
    get.mockReset();
    put.mockReset();
    get.mockImplementation(async () => ({
      data: {
        id: "c1",
        revision,
        encrypted_data: encode(stored),
        data_nonce: btoa("nonce-nonce1"),
      },
    }));
    put.mockImplementation(async (_path, body) => {
      if (body.expected_revision !== revision) {
        return { error: "changed", code: "CONFLICT" };
      }
      stored = decode(body.encrypted_data);
      revision += 1;

      return { data: { success: true, revision } };
    });
  });

  it("keeps notes added elsewhere through favorite on and off", async () => {
    remote_change({ notes: "from the phone" });

    const starred = await save(base, { is_favorite: true });

    expect(starred).toMatchObject({ notes: "from the phone", revision: 5 });

    await save(starred, { is_favorite: false });

    expect(stored).toMatchObject({
      notes: "from the phone",
      is_favorite: false,
    });
  });

  it("keeps them when the local copy was never refreshed", async () => {
    remote_change({ notes: "from the phone" });
    await save(base, { is_favorite: true });
    await save({ ...base, is_favorite: true }, { is_favorite: false });

    expect(stored).toMatchObject({
      notes: "from the phone",
      is_favorite: false,
    });
  });

  it("keeps them across edit, save and edit again", async () => {
    remote_change({ notes: "from the phone" });

    const first = await save(base, { company: "Acme" });

    await save(first, { job_title: "Lead" });

    expect(stored).toMatchObject({
      notes: "from the phone",
      company: "Acme",
      job_title: "Lead",
    });
  });

  it("keeps them when two saves fail before one goes through", async () => {
    remote_change({ notes: "from the phone" });
    put.mockResolvedValueOnce({ error: "offline" });
    put.mockResolvedValueOnce({ error: "offline" });

    for (const company of ["Acme", "Acme Two"]) {
      const response = await update_contact_encrypted(
        "c1",
        { ...contact_to_form_data(base), company },
        base,
      );

      expect(response.error).toBe("offline");
    }
    await save(base, { company: "Acme Three" });

    expect(stored).toMatchObject({
      notes: "from the phone",
      company: "Acme Three",
    });
  });

  it("keeps them through trash and restore", async () => {
    remote_change({ notes: "from the phone" });

    const deleted_at = "2026-01-01T00:00:00.000Z";

    await save(base, { deleted_at });
    await save({ ...base, deleted_at }, { deleted_at: undefined });

    expect(stored.notes).toBe("from the phone");
    expect(stored.deleted_at).toBeUndefined();
  });

  it("keeps them when duplicates are merged into this contact", async () => {
    remote_change({ notes: "from the phone" });
    await save(base, { emails: ["sam@example.com", "sam@work.example.com"] });

    expect(stored).toMatchObject({
      notes: "from the phone",
      emails: ["sam@example.com", "sam@work.example.com"],
    });
  });
});
