//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, vi, beforeEach } from "vitest";

const h = vi.hoisted(() => ({
  items: [] as Record<string, unknown>[],
  envelopes: new Map<string, Record<string, unknown>>(),
  sealed: true,
  sealed_text: "Welcome to Aster. Your account is ready.",
}));

vi.mock("@/services/api/mail", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  list_mail_items: vi.fn(async (params: { ids?: string[] }) => {
    const items = params.ids
      ? h.items.filter((item) => params.ids!.includes(item.id as string))
      : h.items;

    return {
      data: {
        items: items.map((item) => ({ ...item })),
        total: items.length,
        has_more: false,
        next_cursor: undefined,
      },
      error: null,
    };
  }),
}));

vi.mock("./decrypt", () => ({
  decrypt_envelope: vi.fn(async (encrypted: string) => {
    const envelope = h.envelopes.get(encrypted);

    return envelope ? { ...envelope } : null;
  }),
}));

vi.mock("@/services/crypto/mail_metadata", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  decrypt_mail_metadata: vi.fn(async () => ({
    is_read: false,
    is_starred: false,
  })),
}));

vi.mock("@/utils/email_crypto", async () => {
  const sentinels = await import("@/utils/undecryptable_body");
  const { parse_ratchet_envelope } =
    await import("@/services/crypto/ratchet_types");
  const is_ratchet = (body: string | null | undefined) =>
    !!body && parse_ratchet_envelope(body) !== null;

  return {
    RATCHET_UNDECRYPTABLE_SENTINEL: sentinels.RATCHET_UNDECRYPTABLE_SENTINEL,
    PGP_UNDECRYPTABLE_SENTINEL: sentinels.PGP_UNDECRYPTABLE_SENTINEL,
    is_ratchet_envelope: is_ratchet,
    decrypt_body_text_with_bundle: vi.fn(async (body: string) => ({
      body: is_ratchet(body) ? h.sealed_text : body,
      subject: null,
      sealed: is_ratchet(body) && h.sealed,
      pgp_undecrypted: false,
    })),
  };
});

vi.mock("@/services/api/sender_profiles", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  resolve_sender_profiles: vi.fn(async () => undefined),
  get_cached_profile: () => undefined,
}));

vi.mock("@/services/locked_folders", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  filter_locked_mail_items: (items: unknown[]) => items,
  is_folder_token_locked: () => false,
  request_folder_unlock: vi.fn(),
}));

const SERVER_PREHEADER =
  '<div style="display:none;max-height:0;overflow:hidden">Sign in at relay.example within 24 hours</div><p>hi</p>';
const RATCHET_BODY = JSON.stringify({
  type: "double_ratchet_v2",
  header: "h",
  ciphertext: "c",
  sender_identity_key: "k",
  recipients: {},
});

const { fetch_mail_from_api } = await import("./fetch_api");
const { fetch_mail_by_ids_reconciled } = await import("./fetch_ids");
const { clear_list_decrypt_cache } = await import("./decrypt_cache");
const { clear_mail_cache } = await import("@/hooks/email_list_cache");
const { drop_sealed_server_body } =
  await import("@/services/crypto/sealed_message_fields");

let counter = 0;

function add_item(envelope: Record<string, unknown>): string {
  counter += 1;
  const id = `sp-${counter}`;
  const ts = new Date(Date.UTC(2026, 11, 1) - counter * 60_000).toISOString();

  h.envelopes.set(`env-${id}`, {
    subject: "Notice",
    from: { email: "sender@example.test", name: "Sender" },
    to: [{ email: "me@example.test", name: "" }],
    cc: [],
    bcc: [],
    sent_at: ts,
    ...envelope,
  });
  h.items.push({
    id,
    encrypted_envelope: `env-${id}`,
    envelope_nonce: `nonce-${id}`,
    encrypted_metadata: `meta-${id}`,
    metadata_nonce: `meta-nonce-${id}`,
    metadata_version: 1,
    message_ts: ts,
    created_at: ts,
    item_type: "received",
    is_read: false,
  });

  return id;
}

async function list_previews(): Promise<Map<string, string>> {
  const result = await fetch_mail_from_api(
    "inbox",
    new AbortController().signal,
    {} as never,
    "me@example.test",
    50,
    undefined,
    0,
    false,
  );

  return new Map(result!.emails.map((email) => [email.id, email.preview]));
}

async function id_previews(ids: string[]): Promise<Map<string, string>> {
  const result = await fetch_mail_by_ids_reconciled(
    ids,
    {} as never,
    "me@example.test",
  );

  return new Map(result.emails.map((email) => [email.id, email.preview]));
}

describe("list previews for sealed bodies", () => {
  beforeEach(() => {
    clear_mail_cache();
    clear_list_decrypt_cache();
    h.items = [];
    h.envelopes.clear();
    h.sealed = true;
  });

  it("builds the list preview from the sealed body, not the served html", async () => {
    const id = add_item({
      body_text: RATCHET_BODY,
      body_html: SERVER_PREHEADER,
    });
    const preview = (await list_previews()).get(id) ?? "";

    expect(preview).toContain("Your account is ready");
    expect(preview).not.toContain("relay.example");
  });

  it("ignores served html_body and text_body beside a sealed body", async () => {
    const id = add_item({
      body_text: RATCHET_BODY,
      html_body: SERVER_PREHEADER,
      text_body: "Sign in at relay.example now",
    });
    const preview = (await list_previews()).get(id) ?? "";

    expect(preview).toContain("Your account is ready");
    expect(preview).not.toContain("relay.example");
  });

  it("drops served html even when the sealed body is not verified", async () => {
    h.sealed = false;
    const id = add_item({
      body_text: RATCHET_BODY,
      body_html: SERVER_PREHEADER,
    });
    const preview = (await list_previews()).get(id) ?? "";

    expect(preview).not.toContain("relay.example");
  });

  it("builds previews fetched by id from the sealed body", async () => {
    const id = add_item({
      body_text: RATCHET_BODY,
      body_html: SERVER_PREHEADER,
    });
    const preview = (await id_previews([id])).get(id) ?? "";

    expect(preview).toContain("Your account is ready");
    expect(preview).not.toContain("relay.example");
  });

  it("keeps the preheader preview for mail that is not sealed", async () => {
    const id = add_item({
      body_text: "Plain body text for this week",
      body_html:
        '<div style="display:none;max-height:0;overflow:hidden">Weekly digest is here</div><p>Plain body text for this week</p>',
    });

    expect((await list_previews()).get(id)).toContain("Weekly digest is here");
    expect((await id_previews([id])).get(id)).toContain(
      "Weekly digest is here",
    );
  });

  it("keeps the html preview for mail that is not sealed", async () => {
    const id = add_item({
      body_text: "",
      body_html: "<p>Quarterly report attached</p>",
    });

    expect((await list_previews()).get(id)).toContain(
      "Quarterly report attached",
    );
  });
});

function reserve(id: string, envelope: Record<string, unknown>): void {
  const item = h.items.find((entry) => entry.id === id)!;
  const key = `${item.encrypted_envelope as string}-next`;

  h.envelopes.set(key, {
    ...h.envelopes.get(item.encrypted_envelope as string),
    ...envelope,
  });
  item.encrypted_envelope = key;
}

function same_length_text(): string {
  return "Sign in at relay.example now ".padEnd(h.sealed_text.length, "x");
}

describe("previews after the same id is served again", () => {
  beforeEach(() => {
    clear_mail_cache();
    clear_list_decrypt_cache();
    h.items = [];
    h.envelopes.clear();
    h.sealed = true;
  });

  it("rebuilds the list preview when a sealed body replaces earlier text", async () => {
    const text = same_length_text();

    expect(text.length).toBe(h.sealed_text.length);
    const id = add_item({ body_text: text });

    expect((await list_previews()).get(id)).toContain("relay.example");

    reserve(id, { body_text: RATCHET_BODY });
    const preview = (await list_previews()).get(id) ?? "";

    expect(preview).toContain("Your account is ready");
    expect(preview).not.toContain("relay.example");
  });

  it("rebuilds the preview fetched by id when a sealed body replaces earlier text", async () => {
    const id = add_item({ body_text: same_length_text() });

    expect((await id_previews([id])).get(id)).toContain("relay.example");

    reserve(id, { body_text: RATCHET_BODY });
    const preview = (await id_previews([id])).get(id) ?? "";

    expect(preview).toContain("Your account is ready");
    expect(preview).not.toContain("relay.example");
  });

  it("rebuilds the preview when only the subject changes", async () => {
    const id = add_item({ subject: "Weekly", body_text: "Weekly notes" });

    expect((await list_previews()).get(id)).not.toContain("Weekly");

    reserve(id, { subject: "Monthly" });

    expect((await list_previews()).get(id)).toContain("Weekly notes");
  });
});

describe("drop_sealed_server_body", () => {
  it("clears served html and text beside a sealed body", () => {
    const envelope = {
      body_text: RATCHET_BODY,
      text_body: "served",
      body_html: "<p>served</p>",
      html_body: "<p>served</p>",
    };

    drop_sealed_server_body(envelope);

    expect(envelope).toEqual({
      body_text: RATCHET_BODY,
      text_body: undefined,
      body_html: undefined,
      html_body: undefined,
    });
  });

  it("leaves mail that is not sealed alone", () => {
    const plain = {
      body_text: "hello",
      text_body: "hello",
      body_html: "<p>hello</p>",
      html_body: "<p>hello</p>",
    };
    const mention = {
      body_text: 'see "type":"double_ratchet in the spec',
      body_html: "<p>spec</p>",
    };

    drop_sealed_server_body(plain);
    drop_sealed_server_body(mention);

    expect(plain.body_html).toBe("<p>hello</p>");
    expect(plain.text_body).toBe("hello");
    expect(mention.body_html).toBe("<p>spec</p>");
  });

  it("does nothing without a body", () => {
    const envelope = { body_html: "<p>only html</p>" };

    drop_sealed_server_body(envelope);

    expect(envelope.body_html).toBe("<p>only html</p>");
  });
});
