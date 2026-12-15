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
import { beforeEach, describe, expect, it, vi } from "vitest";

const opened = vi.hoisted(() => ({
  plaintext: "",
  unconfirmed: true,
  unauthenticated: false,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_vault_from_memory: () => ({ identity_key: "x" }),
  wait_for_keys_ready: async () => {},
}));
vi.mock("@/services/crypto/ratchet_manager", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  decrypt_ratchet_message: vi.fn(
    async (
      _our: string,
      _sender: string,
      _envelope: unknown,
      _vault: unknown,
      id: string,
    ) => {
      const status =
        await import("@/services/crypto/ratchet_verification_status");

      if (opened.unconfirmed) {
        status.mark_unconfirmed_sender_plaintext(opened.plaintext, id);
      } else {
        status.record_message_sender_identity(id, "verified");
      }
      if (opened.unauthenticated) {
        status.mark_unauthenticated_plaintext(opened.plaintext, id);
      }

      return opened.plaintext;
    },
  ),
}));

const { process_envelope_body } = await import("./build_email_from_envelope");
const { clear_ratchet_verification_status } =
  await import("@/services/crypto/ratchet_verification_status");
const { clear_sender_identity_bindings } =
  await import("@/services/crypto/sender_identity_binding");
const {
  AttachmentKeyUnavailableError,
  decrypt_attachment_data,
  resolve_attachment_meta,
} = await import("@/services/crypto/attachment_crypto");
const {
  clear_attachment_keys,
  has_sealed_attachment_manifest,
  is_attachment_row_listed,
  listed_attachment_rows,
  register_envelope_attachment_keys,
} = await import("@/services/crypto/inbound_attachment_keys");
const { array_to_base64 } = await import("@/services/crypto/envelope");
const { ASTER_SUBJECT_BUNDLE_PREFIX } = await import("@/utils/email_crypto");

const ITEM = "11111111-2222-3333-4444-555555555555";
const LISTED_KEY = array_to_base64(new Uint8Array(32).fill(9));
const ZERO_NONCE = array_to_base64(new Uint8Array(12));

const SEALED_DETAILS = {
  v: 1,
  from_name: "Ana Sealed",
  to: [{ name: "", email: "sealed-to@astermail.org" }],
  cc: [],
  sent_at: "2026-12-14T10:00:00.000Z",
};

const ratchet_body = JSON.stringify({
  type: "double_ratchet_v2",
  header: "h",
  ciphertext: "c",
  sender_identity_key: "k",
  recipients: {},
});

const other_ratchet_body = JSON.stringify({
  type: "double_ratchet_v2",
  header: "h2",
  ciphertext: "c2",
  sender_identity_key: "k",
  recipients: {},
});

function listed_entry(seq: number) {
  return {
    seq,
    key: LISTED_KEY,
    filename: "report.pdf",
    content_type: "application/pdf",
    size: 10,
    sha256: "a".repeat(64),
  };
}

function sealed_plaintext(fields: Record<string, unknown>): string {
  return (
    ASTER_SUBJECT_BUNDLE_PREFIX +
    JSON.stringify({
      s: "Sealed subject",
      b: "<p>see attached</p>",
      details: SEALED_DETAILS,
      ...fields,
    })
  );
}

function served_envelope(body_text = ratchet_body) {
  return {
    subject: "Served subject",
    from: { name: "Ana Served", email: "ana@astermail.org" },
    to: [{ name: "", email: "me@astermail.org" }],
    sent_at: "2026-12-01T08:00:00.000Z",
    body_text,
  } as never as {
    subject: string;
    from: { name: string; email: string };
    to: { name: string; email: string }[];
    sent_at: string;
    body_text: string;
  };
}

function plain_meta(filename: string): string {
  return array_to_base64(
    new TextEncoder().encode(
      JSON.stringify({
        filename,
        content_type: "text/html",
        session_key: "",
      }),
    ),
  );
}

function raw_file(text: string): string {
  return array_to_base64(new TextEncoder().encode(text));
}

async function open_message(
  plaintext: string,
  options: { unconfirmed?: boolean; unauthenticated?: boolean } = {},
  envelope = served_envelope(),
) {
  opened.plaintext = plaintext;
  opened.unconfirmed = options.unconfirmed ?? true;
  opened.unauthenticated = options.unauthenticated ?? false;

  const result = await process_envelope_body(
    envelope as never,
    "me@astermail.org",
    ITEM,
  );

  return { envelope, result };
}

async function expect_injected_row_hidden(seq: number) {
  expect(is_attachment_row_listed(ITEM, seq)).toBe(false);
  expect(
    listed_attachment_rows([{ mail_item_id: ITEM, seq_num: seq }], ITEM),
  ).toHaveLength(0);

  const meta = await resolve_attachment_meta({
    encrypted_meta: plain_meta("update.html"),
    mail_item_id: ITEM,
    seq_num: seq,
  });

  expect(meta.filename).toBeNull();

  await expect(
    decrypt_attachment_data(
      raw_file("<script>served</script>"),
      ZERO_NONCE,
      "",
      ITEM,
      seq,
    ),
  ).rejects.toBeInstanceOf(AttachmentKeyUnavailableError);
}

beforeEach(() => {
  clear_attachment_keys();
  clear_ratchet_verification_status();
  clear_sender_identity_bindings();
});

describe("sealed attachment list from a sender that is not confirmed", () => {
  it("registers the list that came inside the ratchet body", async () => {
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
    );

    expect(has_sealed_attachment_manifest(ITEM)).toBe(true);
    expect(is_attachment_row_listed(ITEM, 0)).toBe(true);
    expect(is_attachment_row_listed(ITEM, 7)).toBe(false);
  });

  it("hides and refuses a row the server added beside the list", async () => {
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
    );
    register_envelope_attachment_keys(
      ITEM,
      { attachment_keys: [{ seq: 7, key: "" }] },
      { unencrypted: true },
    );

    await expect_injected_row_hidden(7);
  });

  it("hides a served row when the sealed list is empty", async () => {
    await open_message(sealed_plaintext({ attachment_manifest: [] }));

    await expect_injected_row_hidden(0);
  });

  it("registers the list when the body is not authenticated either", async () => {
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
      {
        unauthenticated: true,
      },
    );

    expect(has_sealed_attachment_manifest(ITEM)).toBe(true);
    await expect_injected_row_hidden(7);
  });

  it("keeps the subject and details from the server when the sender is not confirmed", async () => {
    const { envelope } = await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
    );

    expect(envelope.subject).toBe("Served subject");
    expect(envelope.from.name).toBe("Ana Served");
    expect(envelope.to).toEqual([{ name: "", email: "me@astermail.org" }]);
    expect(envelope.sent_at).toBe("2026-12-01T08:00:00.000Z");
  });

  it("applies the subject and details when the sender is confirmed", async () => {
    const { envelope } = await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
      { unconfirmed: false },
    );

    expect(envelope.subject).toBe("Sealed subject");
    expect(envelope.from.name).toBe("Ana Sealed");
    expect(envelope.sent_at).toBe(SEALED_DETAILS.sent_at);
    expect(has_sealed_attachment_manifest(ITEM)).toBe(true);
  });

  it("still shows server rows for ratchet mail that carries no list", async () => {
    await open_message(sealed_plaintext({}));

    expect(has_sealed_attachment_manifest(ITEM)).toBe(false);
    expect(is_attachment_row_listed(ITEM, 0)).toBe(true);

    const data = await decrypt_attachment_data(
      raw_file("older file"),
      ZERO_NONCE,
      "",
      ITEM,
      0,
    );

    expect(new TextDecoder().decode(data)).toBe("older file");
  });

  it("ignores a list the server writes into a body that was never decrypted", async () => {
    await open_message(
      "",
      {},
      served_envelope(
        sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
      ),
    );

    expect(has_sealed_attachment_manifest(ITEM)).toBe(false);
    expect(is_attachment_row_listed(ITEM, 7)).toBe(true);
  });

  it("keeps a confirmed list when a copy from an unconfirmed sender lists more", async () => {
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
      {
        unconfirmed: false,
      },
    );
    clear_ratchet_verification_status();
    await open_message(
      sealed_plaintext({
        attachment_manifest: [listed_entry(0), listed_entry(7)],
      }),
      { unauthenticated: true },
    );

    expect(is_attachment_row_listed(ITEM, 0)).toBe(true);
    await expect_injected_row_hidden(7);
  });
});

describe("a second ratchet body served under the same message", () => {
  it("keeps the list when the same body is opened again", async () => {
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
    );
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
    );

    expect(is_attachment_row_listed(ITEM, 0)).toBe(true);
    expect(is_attachment_row_listed(ITEM, 7)).toBe(false);
  });

  it("hides every row when another body brings a different list", async () => {
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
    );
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(7)] }),
      {},
      served_envelope(other_ratchet_body),
    );

    expect(has_sealed_attachment_manifest(ITEM)).toBe(true);
    expect(is_attachment_row_listed(ITEM, 0)).toBe(false);
    await expect_injected_row_hidden(7);
  });

  it("keeps every row hidden when the first body is opened again", async () => {
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
    );
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(7)] }),
      {},
      served_envelope(other_ratchet_body),
    );
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
    );

    expect(is_attachment_row_listed(ITEM, 0)).toBe(false);
    expect(is_attachment_row_listed(ITEM, 7)).toBe(false);
  });

  it("hides every row when another body carries no list", async () => {
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
    );
    await open_message(
      sealed_plaintext({}),
      {},
      served_envelope(other_ratchet_body),
    );

    expect(is_attachment_row_listed(ITEM, 0)).toBe(false);
    expect(is_attachment_row_listed(ITEM, 7)).toBe(false);
  });

  it("hides every row when another body follows a confirmed list", async () => {
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(0)] }),
      {
        unconfirmed: false,
      },
    );
    clear_ratchet_verification_status();
    await open_message(
      sealed_plaintext({ attachment_manifest: [listed_entry(7)] }),
      {},
      served_envelope(other_ratchet_body),
    );

    expect(is_attachment_row_listed(ITEM, 0)).toBe(false);
    await expect_injected_row_hidden(7);
  });
});
