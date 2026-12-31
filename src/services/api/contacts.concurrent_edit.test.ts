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
const { contact_to_form_data, reconcile_entry_fields, saved_contact } =
  await import("@/components/common/hooks/contacts_state_helpers");
const { edit_state_to_form, to_edit_state } =
  await import("@/components/common/contacts/contact_detail_panel/helpers");
const { contact_to_form } =
  await import("@/pages/mobile/mobile_contact_to_form");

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

  it("keeps entries that share a value but differ in type", () => {
    const twitter = { value: "sam", type: "twitter" as const };
    const github = { value: "sam", type: "github" as const };
    const signal = { value: "sam", type: "signal" as const };
    const matrix = { value: "sam", type: "matrix" as const };
    const wedding = { value: "2020-01-01", type: "wedding" as const };
    const graduation = { value: "2020-01-01", type: "graduation" as const };
    const merged = merge_contact_forms(
      { ...form, emails: [] },
      {
        ...form,
        emails: [],
        social_networks: [twitter],
        instant_messengers: [signal],
        date_entries: [wedding],
      },
      {
        ...form,
        emails: [],
        social_networks: [github],
        instant_messengers: [matrix],
        date_entries: [graduation],
      },
    );

    expect(merged.social_networks).toEqual([twitter, github]);
    expect(merged.instant_messengers).toEqual([signal, matrix]);
    expect(merged.date_entries).toEqual([wedding, graduation]);
  });

  it("keeps custom labels that share one handle", () => {
    const shared = { value: "sam", type: "other" as const };
    const forum = { ...shared, label: "Forum" };
    const game = { ...shared, label: "Game" };
    const club = { ...shared, label: "Club" };
    const work = { ...shared, label: "Work" };
    const coach = { value: "Alex", type: "other", label: "Coach" };
    const tutor = { value: "Alex", type: "other", label: "Tutor" };
    const mother = { value: "Kim", type: "parent", relation: "mother" };
    const sister = { value: "Kim", type: "sibling", relation: "sister" };
    const merged = merge_contact_forms(
      { ...form, emails: [], social_networks: [forum, game] },
      {
        ...form,
        emails: [],
        social_networks: [forum, game, club],
        related_people: [coach, mother],
      },
      {
        ...form,
        emails: [],
        social_networks: [forum, game, work],
        related_people: [tutor, sister],
      },
    );

    expect(merged.social_networks).toEqual([forum, game, club, work]);
    expect(merged.related_people).toEqual([coach, mother, tutor, sister]);
  });

  it("keeps your replacement for the primary email first", () => {
    const merged = merge_contact_forms(
      { ...form, emails: ["old@x.org", "b@x.org"] },
      { ...form, emails: ["mine@x.org", "b@x.org"] },
      { ...form, emails: ["old@x.org", "b@x.org", "theirs@x.org"] },
    );

    expect(merged.emails).toEqual(["mine@x.org", "b@x.org", "theirs@x.org"]);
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
    get.mockImplementation(async (path: string) =>
      path.includes("memberships")
        ? { data: { memberships: [] } }
        : {
            data: {
              id: "c1",
              revision: 4,
              encrypted_data: btoa(String.fromCharCode(...newer)),
              data_nonce: btoa("nonce-nonce1"),
            },
          },
    );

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
  let memberships: { contact_id: string; group_id: string }[];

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
    memberships = [];
    get.mockReset();
    put.mockReset();
    get.mockImplementation(async (path: string) =>
      path.includes("memberships")
        ? { data: { memberships } }
        : {
            data: {
              id: "c1",
              revision,
              encrypted_data: encode(stored),
              data_nonce: btoa("nonce-nonce1"),
            },
          },
    );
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

  const submit = async (
    form_data: Parameters<typeof update_contact_encrypted>[1],
    local: DecryptedContact,
  ) => {
    const response = await update_contact_encrypted(local.id, form_data, local);

    expect(response.error).toBeUndefined();
  };

  const two_emails = {
    ...base,
    emails: ["sam@example.com", "old@example.com"],
  };

  it("keeps an email removed on the mobile form removed", async () => {
    remote_change({
      emails: ["sam@example.com", "old@example.com", "phone@example.com"],
    });

    const edited = contact_to_form(two_emails);

    edited.email_entries = edited.email_entries!.slice(0, 1);
    await submit(
      reconcile_entry_fields(
        { ...edited, emails: ["sam@example.com"] },
        contact_to_form_data(two_emails),
      ),
      two_emails,
    );

    expect(stored.emails).toEqual(["sam@example.com", "phone@example.com"]);
  });

  it("does not repeat an email whose type changed", async () => {
    remote_change({ emails: ["sam@example.com", "phone@example.com"] });

    const draft = to_edit_state(base);

    draft.email_entries = [{ value: "sam@example.com", type: "work" }];
    await submit(edit_state_to_form(draft, base, false), base);

    expect(stored.email_entries).toEqual([
      { value: "sam@example.com", type: "work" },
      { value: "phone@example.com", type: "other" },
    ]);
  });

  it("keeps a job title changed elsewhere when only notes changed", async () => {
    const titled = { ...base, job_title: "Writer" };

    remote_change({ job_title: "Editor" });
    await submit(
      edit_state_to_form(
        { ...to_edit_state(titled), notes: "mine" },
        titled,
        false,
      ),
      titled,
    );

    expect(stored).toMatchObject({
      job_title: "Editor",
      role: "Editor",
      notes: "mine",
    });
  });

  it("keeps both phone numbers added on each side", async () => {
    remote_change({ phone: "555 0100" });
    await submit(
      reconcile_entry_fields(
        { ...contact_to_form_data(base), phone: "555 0199" },
        contact_to_form_data(base),
      ),
      base,
    );

    expect(stored.phone_entries).toEqual([
      { value: "555 0199", type: "mobile" },
      { value: "555 0100", type: "mobile" },
    ]);
  });

  it("caps the history and leaves the photo out of it", async () => {
    const history = Array.from({ length: 5 }, (_, i) => ({
      changed_at: `2026-01-0${i + 1}T00:00:00Z`,
      data: { ...form, emails: [], notes: `n${i}` },
    }));

    remote_change({
      notes: "theirs",
      avatar_url: "data:image/png;base64,AA",
      revisions: history,
    });
    await submit({ ...contact_to_form_data(base), notes: "mine" }, base);

    const revisions = stored.revisions as { data: Record<string, unknown> }[];

    expect(revisions).toHaveLength(5);
    expect(revisions[0].data.notes).toBe("theirs");
    expect(revisions[0].data.avatar_url).toBeUndefined();
  });

  it("keeps a group added on the server since you opened the contact", async () => {
    memberships = [{ contact_id: "c1", group_id: "g2" }];
    remote_change({});
    await submit({ ...contact_to_form_data(base), notes: "mine" }, base);

    expect(stored.groups).toEqual(["g2"]);
  });

  it("restores a contact moved to trash elsewhere while you edited it", async () => {
    remote_change({ deleted_at: "2026-01-01T00:00:00.000Z" });
    await submit({ ...contact_to_form_data(base), notes: "mine" }, base);

    expect(stored.deleted_at).toBeUndefined();
    expect(stored.notes).toBe("mine");
  });
});
