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
import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  entry: null as unknown,
  kek_text: null as string | null,
  verification: "verified" as string,
  pgp_plaintext: "",
  envelope_result: null as unknown,
  envelope_options: [] as unknown[],
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => ({
    identity_key: "own-secret",
    previous_keys: ["old-secret"],
  }),
  get_passphrase_bytes: () => new TextEncoder().encode("pass"),
}));

vi.mock("./key_manager_pgp_messages", () => ({
  derive_public_keys_from_private: vi.fn(async (keys: string[]) =>
    keys.map((key) => `${key}-public`),
  ),
  decrypt_message_verified_with_any_key: vi.fn(async () => ({
    plaintext: state.pgp_plaintext,
    verification: state.verification,
    has_signature: state.verification !== "unsigned",
  })),
}));

vi.mock("./attachment_meta_v2", () => ({
  open_attachment_meta_kek_text: vi.fn(async () => state.kek_text),
}));

vi.mock("./envelope", async (original) => ({
  ...(await original<typeof import("./envelope")>()),
  decrypt_envelope_with_bytes: vi.fn(
    async (_data: string, _bytes: Uint8Array, options: unknown) => {
      state.envelope_options.push(options);

      return state.envelope_result;
    },
  ),
}));

vi.mock("./attachment_crypto", () => ({
  is_sealed_meta_nonce: () => false,
}));

vi.mock("@/services/crypto/inbound_attachment_keys", () => ({
  get_attachment_entry: () => state.entry,
}));

vi.mock("@/services/crypto/legacy_ios_envelope", () => ({
  decrypt_legacy_ios_mail_envelope: vi.fn(async () => null),
}));

const { is_own_sealed_attachment } =
  await import("./own_sealed_attachment_meta");
const { note_item_attachment_binding, reset_item_attachment_bindings } =
  await import("./own_attachment_binding");

const INVITE_META = {
  filename: "invite.ics",
  content_type: "text/calendar",
  session_key: "own",
};
const BASE = { encrypted_meta: "sealed", meta_nonce: btoa("nonce-bytes!") };

function sealed_meta(fields: Record<string, unknown>): void {
  state.kek_text = JSON.stringify({ ...INVITE_META, ...fields });
}

describe("own sealed attachments are bound to the message that sealed them", () => {
  beforeEach(() => {
    state.entry = null;
    reset_item_attachment_bindings();
    note_item_attachment_binding("sent-original", {
      attachment_binding: "binding-original",
    });
    note_item_attachment_binding("sent-target", {
      attachment_binding: "binding-target",
    });
  });

  it("accepts a generated attachment on the message it was sealed with", async () => {
    sealed_meta({ origin: "own", binding: "binding-original" });

    expect(
      await is_own_sealed_attachment(
        { ...BASE, mail_item_id: "sent-original", seq_num: 0 },
        "own",
        "sent-original",
      ),
    ).toBe(true);
  });

  it("refuses the same sealed row moved to another message", async () => {
    sealed_meta({ origin: "own", binding: "binding-original" });

    expect(
      await is_own_sealed_attachment(
        { ...BASE, mail_item_id: "sent-target", seq_num: 0 },
        "own",
        "sent-target",
      ),
    ).toBe(false);
    expect(
      await is_own_sealed_attachment(
        { ...BASE, mail_item_id: "sent-target", seq_num: 3 },
        "own",
        "sent-target",
      ),
    ).toBe(false);
  });

  it("refuses a row listed under a different message than the one shown", async () => {
    sealed_meta({ origin: "own", binding: "binding-original" });

    expect(
      await is_own_sealed_attachment(
        { ...BASE, mail_item_id: "sent-original", seq_num: 0 },
        "own",
        "sent-target",
      ),
    ).toBe(false);
  });

  it("does not count forwarded, imported, or older attachments as own", async () => {
    const shown = { ...BASE, mail_item_id: "sent-original", seq_num: 0 };

    for (const fields of [
      {},
      { origin: "attached" },
      { origin: "imported" },
      { origin: "own" },
      { binding: "binding-original" },
    ]) {
      sealed_meta(fields);
      expect(
        await is_own_sealed_attachment(shown, "own", "sent-original"),
      ).toBe(false);
    }
  });

  it("does not count a message with no recorded binding as own", async () => {
    sealed_meta({ origin: "own", binding: "binding-original" });
    note_item_attachment_binding("sent-original", {});

    expect(
      await is_own_sealed_attachment(
        { ...BASE, mail_item_id: "sent-original", seq_num: 0 },
        "own",
        "sent-original",
      ),
    ).toBe(false);
  });
});
