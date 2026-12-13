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

const { is_own_sealed_attachment, open_own_sealed_attachment_meta } =
  await import("./own_sealed_attachment_meta");
const { decrypt_message_verified_with_any_key } =
  await import("./key_manager_pgp_messages");
const { note_item_attachment_binding, reset_item_attachment_bindings } =
  await import("./own_attachment_binding");

const INVITE_META = {
  filename: "invite.ics",
  content_type: "text/calendar",
  session_key: "server-key",
  origin: "own",
  binding: "bound-1",
};

function b64(text: string): string {
  return btoa(text);
}

function row(encrypted_meta: string) {
  return {
    encrypted_meta,
    meta_nonce: btoa("nonce-bytes!"),
    mail_item_id: "sent-1",
    seq_num: 0,
  };
}

describe("open_own_sealed_attachment_meta", () => {
  beforeEach(() => {
    state.entry = null;
    state.kek_text = null;
    state.verification = "verified";
    state.pgp_plaintext = "";
    state.envelope_result = null;
    state.envelope_options = [];
    vi.mocked(decrypt_message_verified_with_any_key).mockClear();
    reset_item_attachment_bindings();
    note_item_attachment_binding("sent-1", { attachment_binding: "bound-1" });
  });

  it("refuses plaintext metadata the server could have written", async () => {
    const forged = row(b64(JSON.stringify(INVITE_META)));

    expect(await open_own_sealed_attachment_meta(forged)).toBeNull();
    expect(await is_own_sealed_attachment(forged, "server-key", "sent-1")).toBe(
      false,
    );
  });

  it("refuses a row whose key comes from a listed manifest", async () => {
    state.entry = { key: "listed" };
    state.kek_text = JSON.stringify({ ...INVITE_META, session_key: "own" });

    expect(await open_own_sealed_attachment_meta(row("sealed"))).toBeNull();
  });

  it("accepts metadata sealed under the vault key", async () => {
    state.kek_text = JSON.stringify({ ...INVITE_META, session_key: "own" });

    expect(await is_own_sealed_attachment(row("sealed"), "own", "sent-1")).toBe(
      true,
    );
    expect(
      await is_own_sealed_attachment(row("sealed"), "other", "sent-1"),
    ).toBe(false);
  });

  it("accepts own-key PGP metadata only with a valid own signature", async () => {
    const armored = row(b64("-----BEGIN PGP MESSAGE-----\nxyz"));

    state.pgp_plaintext = JSON.stringify({ ...INVITE_META, session_key: "k" });
    expect(await is_own_sealed_attachment(armored, "k", "sent-1")).toBe(true);
    expect(decrypt_message_verified_with_any_key).toHaveBeenCalledWith(
      expect.any(String),
      ["own-secret", "old-secret"],
      "pass",
      ["own-secret-public", "old-secret-public"],
    );

    state.verification = "unsigned";
    expect(await is_own_sealed_attachment(armored, "k", "sent-1")).toBe(false);

    state.verification = "invalid";
    expect(await is_own_sealed_attachment(armored, "k", "sent-1")).toBe(false);
  });

  it("opens passphrase envelopes without legacy keys", async () => {
    state.envelope_result = { ...INVITE_META, session_key: "pass-key" };

    expect(
      await is_own_sealed_attachment(
        row(b64("\u0001binary")),
        "pass-key",
        "sent-1",
      ),
    ).toBe(true);
    expect(state.envelope_options).toEqual([{ allow_legacy_keys: false }]);
  });

  it("refuses an empty session key", async () => {
    state.kek_text = JSON.stringify({ ...INVITE_META, session_key: "" });

    expect(await open_own_sealed_attachment_meta(row("sealed"))).toBeNull();
    expect(await is_own_sealed_attachment(row("sealed"), "", "sent-1")).toBe(
      false,
    );
  });
});
