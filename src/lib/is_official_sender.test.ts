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
import { describe, it, expect } from "vitest";

import {
  is_aster_trusted_sender,
  is_official_address,
  is_official_sender,
  is_spam_reportable,
  trust_source_for_display,
} from "@/lib/utils";

const proven_system = {
  system_origin: true,
  is_external: false,
  sender_identity: "verified",
};
const proven_human = {
  is_external: false,
  sender_verification: "verified" as const,
};

describe("is_official_address", () => {
  it("accepts genuine official addresses on aster domains", () => {
    expect(is_official_address("hello@astermail.org")).toBe(true);
    expect(is_official_address("support@astermail.org")).toBe(true);
    expect(is_official_address("no-reply@astermail.org")).toBe(true);
    expect(is_official_address("noreply@astermail.org")).toBe(true);
    expect(is_official_address("updates@aster.cx")).toBe(true);
  });

  it("is case-insensitive and trims surrounding whitespace", () => {
    expect(is_official_address("HELLO@ASTERMAIL.ORG")).toBe(true);
    expect(is_official_address("  hello@astermail.org  ")).toBe(true);
  });

  it("rejects non-official local parts on aster domains", () => {
    expect(is_official_address("user@astermail.org")).toBe(false);
    expect(is_official_address("billing-team@astermail.org")).toBe(false);
  });

  it("rejects official local parts on non-aster domains", () => {
    expect(is_official_address("hello@evil.com")).toBe(false);
    expect(is_official_address("hello@gmail.com")).toBe(false);
  });

  it("rejects look-alike and subdomain spoofs", () => {
    expect(is_official_address("hello@astermail.org.evil.com")).toBe(false);
    expect(is_official_address("hello@sub.astermail.org")).toBe(false);
    expect(is_official_address("hello@astermail.org.")).toBe(false);
    expect(is_official_address("hello@xn--astermail-evil.org")).toBe(false);
  });

  it("rejects multi-@ injection where the real domain is attacker controlled", () => {
    expect(is_official_address("hello@astermail.org@evil.com")).toBe(false);
    expect(is_official_address("evil@evil.com@astermail.org")).toBe(false);
    expect(is_official_address("hello@@astermail.org")).toBe(false);
  });

  it("rejects malformed, empty, and missing values", () => {
    expect(is_official_address("")).toBe(false);
    expect(is_official_address(null)).toBe(false);
    expect(is_official_address(undefined)).toBe(false);
    expect(is_official_address("helloastermail.org")).toBe(false);
    expect(is_official_address("hello @astermail.org")).toBe(false);
    expect(is_official_address("@astermail.org")).toBe(false);
  });
});

describe("is_official_sender", () => {
  it("denies the badge to a spoofed inbound message claiming an official address", () => {
    expect(
      is_official_sender({
        sender_email: "no-reply@astermail.org",
        is_external: true,
        system_origin: false,
      }),
    ).toBe(false);
  });

  it("denies the badge when the address alone is the only evidence", () => {
    expect(is_official_sender({ sender_email: "hello@astermail.org" })).toBe(
      false,
    );
  });

  it("denies the badge to unverified and invalid signatures", () => {
    for (const sender_verification of [
      "unsigned",
      "invalid",
      "no_keys",
      "unknown",
    ] as const) {
      expect(
        is_official_sender({
          sender_email: "hello@astermail.org",
          is_external: false,
          sender_verification,
        }),
      ).toBe(false);
    }
  });

  it("grants the badge to server-generated system mail", () => {
    expect(
      is_official_sender({
        sender_email: "no-reply@astermail.org",
        ...proven_system,
      }),
    ).toBe(true);
  });

  it("grants the badge to a cryptographically verified official sender", () => {
    expect(
      is_official_sender({
        sender_email: "hello@astermail.org",
        ...proven_human,
      }),
    ).toBe(true);
  });

  it("ignores proof carried by a message from a non-official address", () => {
    expect(
      is_official_sender({
        sender_email: "user@astermail.org",
        ...proven_system,
      }),
    ).toBe(false);
    expect(
      is_official_sender({ sender_email: "hello@evil.com", ...proven_system }),
    ).toBe(false);
  });

  it("denies the badge for server system_origin without a client check", () => {
    for (const sender_identity of [undefined, null, "unverified", "mismatch"]) {
      expect(
        is_official_sender({
          sender_email: "security@astermail.org",
          system_origin: true,
          is_external: false,
          sender_identity,
        }),
      ).toBe(false);
    }
  });

  it("keeps the badge for internal mail whose signature the client verified", () => {
    expect(
      is_official_sender({
        sender_email: "hello@astermail.org",
        is_external: false,
        sender_verification: "verified",
      }),
    ).toBe(true);
  });

  it("never trusts system_origin that arrives on an external message", () => {
    expect(
      is_official_sender({
        sender_email: "no-reply@astermail.org",
        system_origin: true,
        is_external: true,
      }),
    ).toBe(false);
  });
});

describe("trust_source_for_display", () => {
  it("keeps the proof when the displayed address is the authenticated one", () => {
    const source = { sender_email: "hello@astermail.org", ...proven_system };

    expect(
      is_official_sender(
        trust_source_for_display(source, "hello@astermail.org"),
      ),
    ).toBe(true);
    expect(
      is_official_sender(
        trust_source_for_display(source, "  HELLO@astermail.org "),
      ),
    ).toBe(true);
  });

  it("drops the proof when a substituted address is displayed", () => {
    const source = { sender_email: "hello@astermail.org", ...proven_system };

    expect(
      is_official_sender(
        trust_source_for_display(source, "support@astermail.org"),
      ),
    ).toBe(false);
  });
});

describe("official owner address", () => {
  it("badges only the exact owner address", () => {
    expect(is_official_address("findley@aster.cx")).toBe(true);
    expect(is_official_address("FINDLEY@ASTER.CX")).toBe(true);
    expect(is_official_address("  Findley@Aster.cx  ")).toBe(true);
  });

  it("never badges the same local part on another domain", () => {
    expect(is_official_address("findley@astermail.org")).toBe(false);
    expect(is_official_address("findley@aster.cx.evil.com")).toBe(false);
    expect(is_official_address("findley@sub.aster.cx")).toBe(false);
    expect(is_official_address("findley@aster.cx.")).toBe(false);
    expect(is_official_address("findley@evil.com")).toBe(false);
    expect(is_official_address("findley@aster.cx@evil.com")).toBe(false);
    expect(is_official_address("findley.x@aster.cx")).toBe(false);
    expect(is_official_address("xfindley@aster.cx")).toBe(false);
  });

  it("requires the same proof as every other official sender", () => {
    expect(is_official_sender({ sender_email: "findley@aster.cx" })).toBe(
      false,
    );
    expect(
      is_official_sender({
        sender_email: "findley@aster.cx",
        is_external: true,
        sender_verification: "verified",
      }),
    ).toBe(false);
    expect(
      is_official_sender({ sender_email: "findley@aster.cx", ...proven_human }),
    ).toBe(true);
    expect(
      is_official_sender({
        sender_email: "findley@astermail.org",
        ...proven_human,
      }),
    ).toBe(false);
  });

  it("drops the proof when the owner address is only the display name", () => {
    const source = { sender_email: "someone@astermail.org", ...proven_human };

    expect(
      is_official_sender(trust_source_for_display(source, "findley@aster.cx")),
    ).toBe(false);
    expect(
      is_official_sender(
        trust_source_for_display(
          { sender: { email: "attacker@evil.com" }, ...proven_human },
          " FINDLEY@aster.cx ",
        ),
      ),
    ).toBe(false);
  });

  it("keeps the proof when the displayed address is the owner address", () => {
    const source = { sender_email: "findley@aster.cx", ...proven_human };

    expect(
      is_official_sender(trust_source_for_display(source, " Findley@Aster.CX ")),
    ).toBe(true);
  });
});

describe("is_aster_trusted_sender", () => {
  it("trusts proven system mail from a no-reply address", () => {
    expect(
      is_aster_trusted_sender({
        ...proven_system,
        sender_email: "noreply@astermail.org",
      }),
    ).toBe(true);
  });

  it("trusts a verified internal official person address", () => {
    expect(
      is_aster_trusted_sender({
        ...proven_human,
        sender_email: "support@astermail.org",
      }),
    ).toBe(true);
  });

  it("does not trust an official address without proof", () => {
    expect(
      is_aster_trusted_sender({ sender_email: "noreply@astermail.org" }),
    ).toBe(false);
    expect(
      is_aster_trusted_sender({
        is_external: true,
        sender_verification: "verified",
        sender_email: "support@astermail.org",
      }),
    ).toBe(false);
  });

  it("does not trust a regular user even with a system origin", () => {
    expect(
      is_aster_trusted_sender({
        ...proven_system,
        sender_email: "kosei@astermail.org",
      }),
    ).toBe(false);
  });
});

describe("official support mail actions", () => {
  it("keeps spam actions on a spoofed outside message from the support address", () => {
    const spoofed = {
      sender_email: "hello@astermail.org",
      is_external: true,
      system_origin: false,
      sender_verification: "unsigned" as const,
    };

    expect(is_official_sender(spoofed)).toBe(false);
    expect(is_spam_reportable(spoofed)).toBe(true);
  });

  it("keeps spam actions when an outside message claims a system origin", () => {
    const forged = {
      sender_email: "hello@astermail.org",
      is_external: true,
      system_origin: true,
      sender_verification: "verified" as const,
    };

    expect(is_official_sender(forged)).toBe(false);
    expect(is_spam_reportable(forged)).toBe(true);
  });

  it("keeps spam actions when only the display name names the support address", () => {
    const disguised = trust_source_for_display(
      { sender_email: "someone@astermail.org", ...proven_system },
      "hello@astermail.org",
    );

    expect(is_official_sender(disguised)).toBe(false);
    expect(is_spam_reportable(disguised)).toBe(true);
  });

  it("badges internal support mail and hides spam actions", () => {
    const internal = { sender_email: "hello@astermail.org", ...proven_system };

    expect(is_official_sender(internal)).toBe(true);
    expect(is_spam_reportable(internal)).toBe(false);
  });

  it("hides spam actions wherever a verified official signature shows the badge", () => {
    const signed = { sender_email: "hello@astermail.org", ...proven_human };

    expect(is_official_sender(signed)).toBe(true);
    expect(is_spam_reportable(signed)).toBe(false);
  });

  it("keeps the existing system sender behavior", () => {
    const system = { sender_email: "noreply@astermail.org", ...proven_system };

    expect(is_official_sender(system)).toBe(true);
    expect(is_aster_trusted_sender(system)).toBe(true);
    expect(is_spam_reportable(system)).toBe(false);
  });

  it("keeps spam actions for regular in-network senders", () => {
    expect(
      is_spam_reportable({
        sender_email: "friend@astermail.org",
        ...proven_human,
      }),
    ).toBe(true);
  });
});
