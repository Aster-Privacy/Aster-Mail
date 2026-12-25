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
import { describe, it, expect } from "vitest";

import {
  is_aster_trusted_sender,
  is_official_sender,
  is_spam_reportable,
  is_system_email,
  spam_reportable_only,
} from "./utils";

const system_mail = {
  sender_email: "no-reply@astermail.org",
  system_origin: true,
  is_external: false,
};

describe("spam reporting eligibility", () => {
  it("never offers spam reporting for mail the service generated", () => {
    expect(is_spam_reportable(system_mail)).toBe(false);
    expect(is_spam_reportable({ system_origin: true })).toBe(false);
  });

  it("keeps mail reportable when only the sender address looks official", () => {
    expect(is_spam_reportable({ sender_email: "no-reply@astermail.org" })).toBe(
      true,
    );
    expect(
      is_spam_reportable({
        sender_email: "no-reply@astermail.org",
        is_external: true,
        sender_verification: "verified",
      }),
    ).toBe(true);
  });

  it("follows the official badge for a verified in-network official sender", () => {
    expect(
      is_spam_reportable({
        sender_email: "no-reply@astermail.org",
        is_external: false,
        sender_verification: "verified",
      }),
    ).toBe(false);
  });

  it("keeps external mail reportable even when it claims system origin", () => {
    expect(is_spam_reportable({ ...system_mail, is_external: true })).toBe(
      true,
    );
  });

  it("drops only the service mail from a mixed list", () => {
    const spoof = { ...system_mail, system_origin: false, is_external: true };
    const ordinary = { sender_email: "friend@example.com" };

    expect(spam_reportable_only([system_mail, spoof, ordinary])).toEqual([
      spoof,
      ordinary,
    ]);
  });
});

describe("system and official status for unconfirmed senders", () => {
  it("drops system and official status when the client could not confirm the sender", () => {
    for (const sender_identity of ["first_contact", "unverified", "mismatch"]) {
      const unconfirmed = { ...system_mail, sender_identity };

      expect(is_system_email(unconfirmed)).toBe(false);
      expect(is_official_sender(unconfirmed)).toBe(false);
      expect(is_aster_trusted_sender(unconfirmed)).toBe(false);
      expect(is_spam_reportable(unconfirmed)).toBe(true);
    }

    expect(
      is_official_sender({
        sender_email: "no-reply@astermail.org",
        is_external: false,
        sender_verification: "verified",
        sender_identity: "unverified",
      }),
    ).toBe(false);
  });

  it("keeps system status for system mail without a doubtful status", () => {
    expect(is_system_email(system_mail)).toBe(true);
    expect(is_system_email({ ...system_mail, sender_identity: null })).toBe(
      true,
    );
  });
});
