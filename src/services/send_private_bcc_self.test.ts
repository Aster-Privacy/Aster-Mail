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

const h = vi.hoisted(() => ({
  ratchet_calls: [] as string[][],
  self_calls: [] as string[],
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: vi.fn(async () => ({
    user: { id: "user-1", email: "windy@astermail.org", username: "windy" },
  })),
}));

vi.mock("./send_queue_body_encryption", () => ({
  encrypt_for_recipients: vi.fn(async (_body: string, recipients: string[]) => {
    h.ratchet_calls.push(recipients);

    return {
      encrypted_body: `ratchet:${recipients.join(",")}`,
      is_encrypted: true,
    };
  }),
  seal_body_for_self: vi.fn(async (_body: string, sender: string) => {
    h.self_calls.push(sender);

    return "-----BEGIN PGP MESSAGE-----\nself\n-----END PGP MESSAGE-----";
  }),
}));

import {
  encrypt_with_private_bcc,
  own_address_forms,
  own_internal_recipients,
  parse_self_copy_addresses,
  remember_own_addresses,
  reset_learned_own_addresses,
} from "./send_private_bcc";

const ME = "windy@astermail.org";
const PGP_PREFIX = "-----BEGIN PGP MESSAGE-----";

describe("self-send sealing", () => {
  beforeEach(() => {
    h.ratchet_calls = [];
    h.self_calls = [];
    reset_learned_own_addresses();
  });

  it("seals a send to your own address without a ratchet copy", async () => {
    const result = await encrypt_with_private_bcc("hi", { to: [ME] }, ME);

    expect([...new Set(h.self_calls)]).toEqual([ME]);
    expect(result.recipient_bodies?.[ME]?.startsWith(PGP_PREFIX)).toBe(true);
    expect(h.ratchet_calls.flat()).not.toContain(ME);
  });

  it("keeps the ratchet for others and seals only the self copy", async () => {
    const other = "friend@astermail.org";
    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [other, ME] },
      ME,
    );

    expect(h.ratchet_calls).toEqual([[other]]);
    expect(result.encrypted_body).toBe(`ratchet:${other}`);
    expect(Object.keys(result.recipient_bodies ?? {})).toEqual([ME]);
  });

  it("treats case, dot and plus-tag variants of your address as self", async () => {
    const variants = [
      "Windy@AsterMail.org",
      "w.indy@astermail.org",
      "windy+news@astermail.org",
    ];

    for (const variant of variants) {
      h.ratchet_calls = [];
      const result = await encrypt_with_private_bcc(
        "hi",
        { to: [variant] },
        ME,
      );

      expect(Object.keys(result.recipient_bodies ?? {})).toEqual([variant]);
      expect(h.ratchet_calls.flat()).not.toContain(variant);
    }
  });

  it("never treats look-alike or other users' addresses as self", async () => {
    const lookalikes = [
      "windy@astermail.org.evil.com",
      "windy@aster.cx",
      "windyy@astermail.org",
      "windy@astermai1.org",
      "wind@astermail.org",
    ];

    for (const lookalike of lookalikes) {
      h.ratchet_calls = [];
      h.self_calls = [];
      await encrypt_with_private_bcc("hi", { to: [lookalike] }, ME);

      expect(h.self_calls).toEqual([]);
      expect(h.ratchet_calls.flat()).toContain(lookalike);
    }
  });

  it("keeps another user's alias on the ratchet path", async () => {
    const alias = "windy.other@realiased.me";
    const forms = await own_address_forms(ME);

    expect(own_internal_recipients({ to: [alias] }, forms)).toEqual([]);

    await encrypt_with_private_bcc("hi", { to: [alias, ME] }, ME);

    expect(h.ratchet_calls.flat()).toContain(alias);
    expect(h.ratchet_calls.flat()).not.toContain(ME);
  });

  it("does not seal for self when you are not a recipient", async () => {
    const other = "friend@astermail.org";
    const result = await encrypt_with_private_bcc("hi", { to: [other] }, ME);

    expect(h.self_calls).toEqual([]);
    expect(result.recipient_bodies).toBeUndefined();
    expect(h.ratchet_calls).toEqual([[other]]);
  });

  it("does not downgrade a hidden recipient in a mixed send", async () => {
    const hidden = "secret@astermail.org";
    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [ME], bcc: [hidden] },
      ME,
    );

    expect(h.ratchet_calls.flat()).toContain(hidden);
    expect(result.recipient_bodies?.[hidden]).toBe(`ratchet:${hidden}`);
    expect(result.recipient_bodies?.[ME]?.startsWith(PGP_PREFIX)).toBe(true);
  });

  it("seals a server-reported own alias as self after it is learned", async () => {
    const alias = "windy.other@realiased.me";

    await encrypt_with_private_bcc("hi", { to: [alias, ME] }, ME);
    expect(h.ratchet_calls.flat()).toContain(alias);

    h.ratchet_calls = [];
    expect(remember_own_addresses([alias])).toBe(1);
    expect(remember_own_addresses([alias])).toBe(0);

    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [alias, ME] },
      ME,
    );

    expect(h.ratchet_calls.flat()).not.toContain(alias);
    expect(result.recipient_bodies?.[alias]?.startsWith(PGP_PREFIX)).toBe(true);
  });

  it("parses the addresses the server reports and ignores junk", () => {
    expect(
      parse_self_copy_addresses("a@astermail.org, b@aster.cx <script>"),
    ).toEqual(["a@astermail.org", "b@aster.cx"]);
    expect(parse_self_copy_addresses(undefined)).toEqual([]);
  });

  it("keeps an external copy when an own-form address is not internal", async () => {
    const sender = "windy@custom.example";
    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [sender], bcc: ["secret@astermail.org"] },
      sender,
    );

    expect(result.is_encrypted).toBe(false);
    expect(result.internal_encrypted_body).toBeDefined();
  });
});
