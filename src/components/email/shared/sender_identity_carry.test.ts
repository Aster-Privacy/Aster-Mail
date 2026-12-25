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
import { beforeEach, describe, expect, it } from "vitest";

import {
  carried_sender_identity,
  invite_sender_proof,
  settle_envelope_binding,
  stronger_sender_identity,
} from "./sender_identity_carry";

import {
  clear_ratchet_verification_status,
  record_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";

describe("invite sender proof", () => {
  it("takes the binding of the opened message", () => {
    expect(
      invite_sender_proof([{ id: "mail-1", e2e_sender_bound: false }], {
        id: "mail-1",
        e2e_sender_bound: true,
      }).e2e_sender_bound,
    ).toBe(false);
  });

  it("falls back to the email when the message is not in the thread", () => {
    expect(
      invite_sender_proof([], { id: "mail-1", e2e_sender_bound: true })
        .e2e_sender_bound,
    ).toBe(true);
  });
});

describe("new sender notice", () => {
  beforeEach(() => clear_ratchet_verification_status());

  it("ranks a new sender below every warning", () => {
    expect(stronger_sender_identity("first_contact", null)).toBe(
      "first_contact",
    );
    expect(stronger_sender_identity("first_contact", "verified")).toBe(
      "first_contact",
    );
    expect(stronger_sender_identity("first_contact", "unverified")).toBe(
      "unverified",
    );
    expect(
      stronger_sender_identity("unverified", "first_contact", "mismatch"),
    ).toBe("mismatch");
  });

  it("carries a new sender for a body that is not trusted yet", () => {
    record_message_sender_identity("mail-1", "first_contact");

    expect(carried_sender_identity({}, "mail-1", true)).toBe("first_contact");
  });

  it("warns when the envelope is not bound to the message", () => {
    record_message_sender_identity("mail-1", "first_contact");

    expect(
      carried_sender_identity(
        settle_envelope_binding({}, true),
        "mail-1",
        false,
      ),
    ).toBe("unverified");
  });

  it("warns about an untrusted body with any other status", () => {
    expect(carried_sender_identity({}, "mail-2", true)).toBe("unverified");
    record_message_sender_identity("mail-2", "verified");
    expect(carried_sender_identity({}, "mail-2", true)).toBe("unverified");
  });
});
