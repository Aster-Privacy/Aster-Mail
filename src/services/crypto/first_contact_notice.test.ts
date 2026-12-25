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

import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  record_message_sender_identity,
} from "./ratchet_verification_status";

const h = vi.hoisted(() => ({
  only_first_contact: vi.fn(),
  authenticate: vi.fn(),
  key_standing: vi.fn(),
  floor: vi.fn(),
}));

vi.mock("./ratchet_identity_pin", () => ({
  is_only_first_contact: h.only_first_contact,
  read_peer_downgrade_floor: h.floor,
}));
vi.mock("./sender_identity_authentication", () => ({
  authenticate_sender_identity: h.authenticate,
}));
vi.mock("./ratchet_opening_verdict", () => ({
  opening_key_standing: h.key_standing,
}));

const { note_reopened_sender, opened_sender_status } =
  await import("./first_contact_notice");

const opened = {
  sender_email: " Hello@Aster.example ",
  identity_key: "key-1",
  sender_status: "verified" as const,
  unauthenticated: false,
  unconfirmed_sender: true,
  attributed: true,
  first_contact: true,
  continuity: "new" as const,
  standing: "clean" as const,
  sent_at: 5,
  data: null,
  decrypted: { weak_bootstrap: false, unsettled: false },
};

const reopened = {
  sender_email: "hello@aster.example",
  identity_key: "key-1",
  sent_at: 5,
  continuity: "known" as const,
  weak: false,
};

beforeEach(() => {
  clear_ratchet_verification_status();
  h.only_first_contact.mockReset().mockResolvedValue(true);
  h.authenticate.mockReset().mockResolvedValue("verified");
  h.key_standing.mockReset().mockResolvedValue("current");
  h.floor.mockReset().mockResolvedValue({ x3dh_version: 3 });
});

describe("status of an opened message", () => {
  it("shows a new sender when that is the only open question", async () => {
    expect(await opened_sender_status(opened)).toBe("first_contact");
    expect(await opened_sender_status({ ...opened, continuity: "known" })).toBe(
      "first_contact",
    );
    expect(h.only_first_contact).toHaveBeenCalledWith(
      "hello@aster.example",
      "key-1",
    );
  });

  it("keeps the checked status of a confirmed sender", async () => {
    const confirmed = { ...opened, unconfirmed_sender: false };

    expect(await opened_sender_status(confirmed)).toBe("verified");
    expect(
      await opened_sender_status({ ...confirmed, sender_status: "mismatch" }),
    ).toBe("mismatch");
  });

  it.each([
    ["the content is not authenticated", { unauthenticated: true }],
    ["the key is not bound to the session", { attributed: false }],
    ["it is not a first contact", { first_contact: false }],
    ["the key changed", { continuity: "changed" as const }],
    ["the key was replaced", { continuity: "superseded" as const }],
    ["the saved keys are unreadable", { continuity: "unreadable" as const }],
    ["the handshake is older", { standing: "downgraded" as const }],
    ["the handshake record is unknown", { standing: "unknown" as const }],
    ["the directory did not confirm", { sender_status: "unverified" as const }],
    ["the directory disagrees", { sender_status: "mismatch" as const }],
    ["the session is weak", { decrypted: { weak_bootstrap: true } }],
    ["the opening is unsettled", { decrypted: { unsettled: true } }],
    ["the key is retired", { decrypted: { key_standing: "retired" as const } }],
    [
      "the key standing is unavailable",
      { decrypted: { key_standing: "unavailable" as const } },
    ],
  ])("warns about a first contact when %s", async (_reason, change) => {
    expect(await opened_sender_status({ ...opened, ...change })).toBe(
      "unverified",
    );
  });

  it.each(["current", "in_window"])(
    "looks up a key that was opened without a standing and accepts %s",
    async (standing) => {
      h.key_standing.mockResolvedValue(standing);

      expect(await opened_sender_status(opened)).toBe("first_contact");
      expect(h.key_standing).toHaveBeenCalledWith(
        opened.sender_email,
        "key-1",
        5,
      );
    },
  );

  it.each(["retired", "undated", "unlisted", "unavailable", null])(
    "warns when a key opened without a standing is found to be %s",
    async (standing) => {
      h.key_standing.mockResolvedValue(standing);

      expect(await opened_sender_status(opened)).toBe("unverified");
    },
  );

  it("does not replace a standing that was refused with a new lookup", async () => {
    const refused = { ...opened, decrypted: { key_standing: null } };

    expect(await opened_sender_status(refused)).toBe("unverified");
    expect(h.key_standing).not.toHaveBeenCalled();
  });

  it.each([
    [undefined, 2, "unverified"],
    [2, 3, "unverified"],
    [2, 4, "unverified"],
    [3, 4, "first_contact"],
    [3, 5, "unverified"],
    [5, 5, "first_contact"],
    [2, 1, "first_contact"],
  ])(
    "judges a handshake received with version %s while version %s is remembered as %s",
    async (received, remembered, status) => {
      const data = { ephemeral_key: "eph", x3dh_v: received };

      h.floor.mockResolvedValue({ x3dh_version: remembered });

      expect(await opened_sender_status({ ...opened, data })).toBe(status);
      expect(h.floor).toHaveBeenCalledWith("hello@aster.example");

      await note_reopened_sender("mail-1", reopened, data);
      expect(get_message_sender_identity("mail-1")).toBe(status);
    },
  );

  it("warns when the remembered handshake version is unreadable", async () => {
    const data = { ephemeral_key: "eph", x3dh_v: 5 };

    h.floor.mockResolvedValue("unreadable");
    expect(await opened_sender_status({ ...opened, data })).toBe("unverified");

    await note_reopened_sender("mail-1", reopened, data);
    expect(get_message_sender_identity("mail-1")).toBe("unverified");
  });

  it("warns when another key is recorded for the sender", async () => {
    h.only_first_contact.mockResolvedValue(false);

    expect(await opened_sender_status(opened)).toBe("unverified");
  });
});

describe("status of a reopened message", () => {
  it("shows a new sender after a reload", async () => {
    await note_reopened_sender("mail-1", reopened, null);

    expect(get_message_sender_identity("mail-1")).toBe("first_contact");
    expect(h.authenticate).toHaveBeenCalledWith(
      "hello@aster.example",
      "key-1",
      5,
      false,
    );
  });

  it.each([
    ["changed", { continuity: "changed" as const }],
    ["is unreadable", { continuity: "unreadable" as const }],
    ["was never recorded", { continuity: "new" as const }],
    ["belongs to a weak session", { weak: true }],
  ])("warns again when the key %s", async (_reason, change) => {
    record_message_sender_identity("mail-1", "first_contact");
    await note_reopened_sender("mail-1", { ...reopened, ...change }, null);

    expect(get_message_sender_identity("mail-1")).toBe("unverified");
  });

  it("warns again when the key is retired or no longer listed", async () => {
    record_message_sender_identity("mail-1", "first_contact");
    h.key_standing.mockResolvedValue("retired");
    await note_reopened_sender("mail-1", reopened, null);
    expect(get_message_sender_identity("mail-1")).toBe("unverified");

    record_message_sender_identity("mail-1", "first_contact");
    h.key_standing.mockResolvedValue("current");
    h.authenticate.mockResolvedValue("mismatch");
    await note_reopened_sender("mail-1", reopened, null);
    expect(get_message_sender_identity("mail-1")).toBe("unverified");
  });

  it("warns when a check fails or no key was kept", async () => {
    record_message_sender_identity("mail-1", "first_contact");
    h.authenticate.mockRejectedValue(new Error("offline"));
    await note_reopened_sender("mail-1", reopened, null);
    expect(get_message_sender_identity("mail-1")).toBe("unverified");

    record_message_sender_identity("mail-1", "first_contact");
    await note_reopened_sender("mail-1", null, null);
    expect(get_message_sender_identity("mail-1")).toBe("unverified");
  });

  it("never replaces a mismatch", async () => {
    record_message_sender_identity("mail-1", "mismatch");
    await note_reopened_sender("mail-1", reopened, null);

    expect(get_message_sender_identity("mail-1")).toBe("mismatch");
  });
});
