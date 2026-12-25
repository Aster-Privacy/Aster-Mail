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
import { notify_safety_number } from "./safety_number_events";

const h = vi.hoisted(() => ({
  only_first_contact: vi.fn(),
  standing: vi.fn(),
  authenticate: vi.fn(),
  key_standing: vi.fn(),
}));

vi.mock("./ratchet_identity_pin", () => ({
  is_only_first_contact: h.only_first_contact,
  first_contact_standing: h.standing,
  read_peer_downgrade_floor: vi.fn(async () => ({ x3dh_version: 3 })),
}));
vi.mock("./sender_identity_authentication", () => ({
  authenticate_sender_identity: h.authenticate,
}));
vi.mock("./ratchet_opening_verdict", () => ({
  opening_key_standing: h.key_standing,
}));

const { note_reopened_sender, opened_sender_status } =
  await import("./first_contact_notice");

const SASHA = "sasha@astermail.org";
const reopened = {
  sender_email: SASHA,
  identity_key: "key-1",
  sent_at: 5,
  continuity: "known" as const,
  weak: false,
};

const status = () => get_message_sender_identity("mail-1");

async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

async function change_verification(email = SASHA): Promise<void> {
  notify_safety_number(email);
  await settle();
}

beforeEach(async () => {
  clear_ratchet_verification_status();
  h.only_first_contact.mockReset().mockResolvedValue(true);
  h.standing.mockReset().mockResolvedValue("pending");
  h.authenticate.mockReset().mockResolvedValue("verified");
  h.key_standing.mockReset().mockResolvedValue("current");
  await note_reopened_sender("mail-1", reopened, null);
  expect(status()).toBe("first_contact");
});

describe("an open message when the safety number state changes", () => {
  it("drops the new sender note once its key is confirmed", async () => {
    h.standing.mockResolvedValue("confirmed");

    await change_verification();

    expect(status()).toBe("verified");
    expect(h.standing).toHaveBeenLastCalledWith(SASHA, "key-1");
  });

  it("does the same for a message opened for the first time", async () => {
    const shown = await opened_sender_status({
      message_key: "mail-2",
      sender_email: SASHA,
      identity_key: "key-1",
      sender_status: "verified",
      unauthenticated: false,
      unconfirmed_sender: true,
      attributed: true,
      first_contact: true,
      continuity: "new",
      standing: "clean",
      sent_at: 5,
      data: null,
      decrypted: {},
    });

    record_message_sender_identity("mail-2", shown);
    h.standing.mockResolvedValue("confirmed");
    await change_verification();

    expect(shown).toBe("first_contact");
    expect(get_message_sender_identity("mail-2")).toBe("verified");
  });

  it.each(["pending", "absent", "unreadable"])(
    "keeps the note when the contact is verified but the key is %s",
    async (standing) => {
      h.standing.mockResolvedValue(standing);

      await change_verification();

      expect(status()).toBe("first_contact");
    },
  );

  it("keeps the note when the sender check does not pass", async () => {
    h.standing.mockResolvedValue("confirmed");
    h.authenticate.mockResolvedValue("unverified");
    await change_verification();
    expect(status()).toBe("first_contact");

    h.authenticate.mockRejectedValue(new Error("offline"));
    await change_verification();
    expect(status()).toBe("first_contact");

    h.authenticate.mockResolvedValue("verified");
    h.key_standing.mockResolvedValue("retired");
    await change_verification();
    expect(status()).toBe("first_contact");
  });

  it("shows a mismatch found while checking again", async () => {
    h.standing.mockResolvedValue("confirmed");
    h.authenticate.mockResolvedValue("mismatch");

    await change_verification();

    expect(status()).toBe("mismatch");
  });

  it("brings the note back when the verification is removed", async () => {
    h.standing.mockResolvedValue("confirmed");
    await change_verification();
    expect(status()).toBe("verified");

    h.standing.mockResolvedValue("pending");
    await change_verification();

    expect(status()).toBe("first_contact");
  });

  it.each(["unverified", "mismatch"] as const)(
    "never replaces %s",
    async (warning) => {
      record_message_sender_identity("mail-1", warning);
      h.standing.mockResolvedValue("confirmed");

      await change_verification();

      expect(status()).toBe(warning);
    },
  );

  it("leaves messages from other senders alone", async () => {
    h.standing.mockResolvedValue("confirmed");

    await change_verification("robin@astermail.org");

    expect(status()).toBe("first_contact");
  });

  it("ignores an earlier check that finishes after a removal", async () => {
    let finish: (value: string) => void = () => {};

    h.standing.mockResolvedValue("confirmed");
    h.authenticate.mockImplementationOnce(
      () => new Promise((resolve) => (finish = resolve)),
    );
    await change_verification();

    h.standing.mockResolvedValue("pending");
    await change_verification();
    finish("verified");
    await settle();

    expect(status()).toBe("first_contact");
  });
});
