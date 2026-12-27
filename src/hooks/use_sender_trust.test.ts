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
import { afterEach, describe, expect, it } from "vitest";

import { sender_trust_input, trusted_sender_name } from "./use_sender_trust";

import { evaluate_sender_trust } from "@/lib/sender_trust";
import {
  clear_sender_trust_context,
  get_sender_trust_context,
  set_trust_contacts,
} from "@/lib/sender_trust_store";

const context = { own_addresses: ["me@astermail.org"], contacts: [] };

describe("sender_trust_input", () => {
  it.each(
    ["astermail.org", "aster.cx", "aster.me"].flatMap((domain) => [
      ["Mail Delivery Subsystem", `MAILER-DAEMON@${domain}`],
      ["Someone", `someone@${domain}`],
    ]),
  )(
    "marks outside mail from %s <%s> unverified until the server aligns it",
    (sender_name, sender_email) => {
      const state_of = (result: string, sender_aligned?: boolean) =>
        evaluate_sender_trust(
          sender_trust_input(
            {
              sender_name,
              sender_email,
              is_external: true,
              spf_result: "none",
              dkim_result: result,
              dmarc_result: result,
              sender_aligned,
            },
            context,
          ),
        ).auth_state;

      expect(state_of("none")).toBe("unverified");
      expect(state_of("none", false)).toBe("unverified");
      expect(state_of("pass", true)).toBe("authenticated");
    },
  );

  it("treats a message as internal only when the server marked it so", () => {
    const base = { sender_name: "Ana", sender_email: "ana@astermail.org" };

    expect(
      sender_trust_input({ ...base, is_external: false }, context).is_internal,
    ).toBe(true);
    expect(
      sender_trust_input({ ...base, is_external: true }, context).is_internal,
    ).toBe(false);
    expect(sender_trust_input(base, context).is_internal).toBe(false);
    expect(
      sender_trust_input(
        { ...base, is_external: false, sender_verification: "invalid" },
        context,
      ).is_internal,
    ).toBe(false);
  });

  it("trusts your own sent copy from an official address", () => {
    const own_context = {
      own_addresses: ["Hello@astermail.org"],
      contacts: [],
    };
    const sent = {
      sender_name: "Aster Mail",
      sender_email: "hello@astermail.org",
      is_external: true,
      item_type: "sent",
    };

    expect(sender_trust_input(sent, own_context).is_internal).toBe(true);
    expect(
      evaluate_sender_trust(sender_trust_input(sent, own_context)).warning,
    ).toBeNull();
    expect(
      evaluate_sender_trust(
        sender_trust_input({ ...sent, item_type: "received" }, own_context),
      ).warning?.kind,
    ).toBe("home_brand_name");
    expect(
      sender_trust_input(sent, { own_addresses: [], contacts: [] }).is_internal,
    ).toBe(false);
  });

  it("trusts an official address delivered inside Aster when the signature check fails", () => {
    const delivered = {
      sender_name: "Aster Mail",
      sender_email: "hello@astermail.org",
      is_external: false,
      sender_verification: "invalid",
      item_type: "received",
    };

    expect(
      evaluate_sender_trust(sender_trust_input(delivered, context)).warning,
    ).toBeNull();
    expect(
      evaluate_sender_trust(
        sender_trust_input({ ...delivered, is_external: true }, context),
      ).warning?.kind,
    ).toBe("home_brand_name");
    expect(
      evaluate_sender_trust(
        sender_trust_input(
          { ...delivered, sender_email: "aster-help@astermail.org" },
          context,
        ),
      ).warning?.kind,
    ).toBe("home_brand_name");
  });

  it("drops internal and verified status when the shown sender is rewritten", () => {
    const input = sender_trust_input(
      {
        sender_name: "Relay",
        sender_email: "relay@forwarder.example",
        display_sender_email: "ceo@bank.example",
        is_external: false,
        sender_verified: true,
        sender_verified_domain: "forwarder.example",
      },
      context,
    );

    expect(input.email).toBe("ceo@bank.example");
    expect(input.is_internal).toBe(false);
    expect(input.sender_verified).toBe(false);
    expect(input.sender_verified_domain).toBeUndefined();
  });

  it("does not lend the carrier's authentication to a rewritten sender", () => {
    const relayed = {
      sender_name: "Bank",
      sender_email: "relay@forwarder.example",
      display_sender_email: "ceo@bank.example",
      is_external: true,
    };
    const passed = sender_trust_input(
      {
        ...relayed,
        spf_result: "pass",
        dkim_result: "pass",
        dmarc_result: "pass",
        sender_aligned: true,
      },
      context,
    );

    expect(passed.sender_aligned).toBeUndefined();
    expect(passed.dmarc_result).toBeUndefined();
    expect(evaluate_sender_trust(passed).auth_state).toBe("unknown");

    const legacy = sender_trust_input(
      { ...relayed, dkim_result: "pass", dmarc_result: "pass" },
      context,
    );

    expect(evaluate_sender_trust(legacy).auth_state).toBe("unknown");

    const signed = sender_trust_input(
      {
        ...relayed,
        spf_result: "pass",
        dkim_result: "pass",
        dmarc_result: "none",
      },
      context,
    );

    expect(signed.sender_aligned).toBe(false);
    expect(evaluate_sender_trust(signed).auth_state).not.toBe("unknown");

    const unsigned = sender_trust_input(
      {
        ...relayed,
        spf_result: "pass",
        dkim_result: "fail",
        dmarc_result: "none",
      },
      context,
    );

    expect(unsigned.sender_aligned).toBe(false);
    expect(evaluate_sender_trust(unsigned).auth_state).not.toBe("unknown");

    const spf_only = sender_trust_input(
      { ...relayed, spf_result: "fail", dkim_result: "", dmarc_result: "" },
      context,
    );

    expect(spf_only.sender_aligned).toBe(false);
    expect(evaluate_sender_trust(spf_only).auth_state).not.toBe("unknown");

    const failed = sender_trust_input(
      {
        ...relayed,
        spf_result: "fail",
        dkim_result: "fail",
        dmarc_result: "fail",
        sender_aligned: false,
      },
      context,
    );

    expect(failed.sender_aligned).toBe(false);
    expect(evaluate_sender_trust(failed).auth_state).toBe("failed");

    const direct = sender_trust_input(
      {
        sender_name: "Bank",
        sender_email: "ceo@bank.example",
        is_external: true,
        spf_result: "pass",
        dkim_result: "pass",
        dmarc_result: "pass",
        sender_aligned: true,
      },
      context,
    );

    expect(direct.sender_aligned).toBe(true);
    expect(evaluate_sender_trust(direct).auth_state).toBe("authenticated");
  });

  it("reads a verified domain as verified when no flag is carried", () => {
    const message = {
      sender_name: "Shop",
      sender_email: "news@shop.example",
      is_external: true,
    };

    expect(
      sender_trust_input(
        { ...message, sender_verified_domain: "shop.example" },
        context,
      ).sender_verified,
    ).toBe(true);
    expect(sender_trust_input(message, context).sender_verified).toBe(false);
    expect(
      sender_trust_input(
        {
          ...message,
          sender_verified: false,
          sender_verified_domain: "shop.example",
        },
        context,
      ).sender_verified,
    ).toBe(false);
  });

  it("ignores a served verified flag on an internal message that is not sender-bound", () => {
    const served = {
      sender_name: "Ana",
      sender_email: "ana@astermail.org",
      is_external: false,
      sender_verified: true,
      sender_verified_domain: "astermail.org",
    };
    const unbound = sender_trust_input(
      { ...served, e2e_sender_bound: false },
      context,
    );

    expect(unbound.sender_verified).toBe(false);
    expect(unbound.sender_verified_domain).toBeUndefined();
    expect(evaluate_sender_trust(unbound).show_verified_badge).toBe(false);

    const bound = sender_trust_input(
      { ...served, e2e_sender_bound: true },
      context,
    );

    expect(bound.sender_verified).toBe(true);
    expect(bound.sender_verified_domain).toBe("astermail.org");
    expect(evaluate_sender_trust(bound).show_verified_badge).toBe(
      evaluate_sender_trust(sender_trust_input(served, context))
        .show_verified_badge,
    );
  });

  it("keeps the served verified flag where sender binding does not apply", () => {
    const served = {
      sender_name: "Ana",
      sender_email: "ana@astermail.org",
      sender_verified: true,
      sender_verified_domain: "astermail.org",
    };

    expect(
      sender_trust_input({ ...served, is_external: false }, context)
        .sender_verified,
    ).toBe(true);
    expect(
      sender_trust_input(
        { ...served, is_external: true, e2e_sender_bound: false },
        context,
      ).sender_verified,
    ).toBe(true);
    expect(
      sender_trust_input(
        {
          ...served,
          sender_email: "no-reply@astermail.org",
          is_external: false,
          e2e_sender_bound: false,
          system_origin: true,
        },
        context,
      ).sender_verified,
    ).toBe(true);
    expect(
      sender_trust_input(
        {
          ...served,
          is_external: false,
          e2e_sender_bound: false,
          sender_verification: "verified",
        },
        context,
      ).sender_verified,
    ).toBe(true);
  });

  it("does not let a system flag vouch for a member address that is not sender-bound", () => {
    const forged = sender_trust_input(
      {
        sender_name: "Robin",
        sender_email: "robin@astermail.org",
        is_external: false,
        e2e_sender_bound: false,
        sender_verified: true,
        sender_verified_domain: "astermail.org",
        system_origin: true,
        item_type: "received",
      },
      context,
    );

    expect(forged.sender_verified).toBe(false);
    expect(evaluate_sender_trust(forged).show_verified_badge).toBe(false);
  });

  it("drops verified status for a sender the client could not confirm", () => {
    const served = {
      sender_name: "Hello",
      sender_email: "no-reply@astermail.org",
      is_external: false,
      e2e_sender_bound: true,
      sender_verified: true,
      sender_verified_domain: "astermail.org",
      sender_verification: "verified" as const,
      system_origin: true,
      item_type: "received",
    };

    for (const sender_identity of ["first_contact", "unverified", "mismatch"]) {
      const result = sender_trust_input(
        { ...served, sender_identity },
        context,
      );

      expect(result.sender_verified).toBe(false);
      expect(result.sender_verified_domain).toBeUndefined();
      expect(evaluate_sender_trust(result).show_verified_badge).toBe(false);
    }

    expect(sender_trust_input(served, context).sender_verified).toBe(true);
  });

  it("keeps a first message from another account free of the unverified label", () => {
    const trust = evaluate_sender_trust(
      sender_trust_input(
        {
          sender_name: "Robin",
          sender_email: "robin@aster.me",
          is_external: false,
          e2e_sender_bound: true,
          item_type: "received",
          sender_identity: "first_contact",
        },
        context,
      ),
    );

    expect(trust.auth_state).toBe("internal");
    expect(trust.warning).toBeNull();
    expect(trust.show_verified_badge).toBe(false);
  });

  it("does not treat an unconfirmed message as your own outgoing mail", () => {
    const sent = {
      sender_name: "Me",
      sender_email: "me@astermail.org",
      is_external: true,
      item_type: "sent",
    };

    expect(sender_trust_input(sent, context).is_internal).toBe(true);
    expect(
      sender_trust_input({ ...sent, sender_identity: "unverified" }, context)
        .is_internal,
    ).toBe(false);
  });

  it("evaluates the name that is shown, not the stored one", () => {
    const input = sender_trust_input(
      { sender_name: "Stored", sender_email: "a@b.example" },
      context,
      { shown_name: "Shown" },
    );

    expect(input.name).toBe("Shown");
  });
});

describe("trusted_sender_name", () => {
  it("uses the raw name only when no trust result exists", () => {
    expect(trusted_sender_name(null, "Ana", "Unknown")).toBe("Ana");
    expect(trusted_sender_name(undefined, "", "Unknown")).toBe("Unknown");
  });

  it("never shows an address claimed inside the name", () => {
    const trust = evaluate_sender_trust({
      name: "ceo@bank.example",
      email: "attacker@evil.example",
      own_addresses: [],
      contacts: [],
    });
    const shown = trusted_sender_name(trust, "ceo@bank.example", "Unknown");

    expect(shown).not.toContain("bank.example");
    expect(shown).toBe(trust.name || trust.address);
  });

  it("falls back to the placeholder when the result has no name or address", () => {
    const trust = evaluate_sender_trust({
      name: "ceo@bank.example",
      email: "",
      own_addresses: [],
      contacts: [],
    });

    expect(trusted_sender_name(trust, "ceo@bank.example", "Unknown")).toBe(
      trust.name || trust.address || "Unknown",
    );
    expect(
      trusted_sender_name(trust, "ceo@bank.example", "Unknown"),
    ).not.toContain("bank.example");
  });
});

describe("saved contact names", () => {
  afterEach(() => clear_sender_trust_context());

  const shown_name = (sender_email: string, sender_name = "info") => {
    const trust = evaluate_sender_trust(
      sender_trust_input(
        {
          sender_name,
          sender_email,
          is_external: true,
          spf_result: "pass",
          dkim_result: "pass",
          dmarc_result: "pass",
          sender_aligned: true,
        },
        get_sender_trust_context(),
      ),
    );

    return { trust, name: trusted_sender_name(trust, sender_name, "Unknown") };
  };

  it("shows the saved first and last name for the exact address", () => {
    set_trust_contacts([
      { name: "Robin Vale", emails: ["info@robinvale.example"] },
    ]);

    expect(shown_name("INFO@robinvale.example").name).toBe("Robin Vale");
    expect(shown_name("sales@robinvale.example").name).not.toBe("Robin Vale");
  });

  it("keeps the sender's name when the contact has none", () => {
    set_trust_contacts([{ name: "", emails: ["info@robinvale.example"] }]);

    expect(shown_name("info@robinvale.example").name).toBe("info");
  });

  it("never lends the saved name to a sender that is doubted", () => {
    set_trust_contacts([
      { name: "Robin Vale", emails: ["info@robinvale.example"] },
    ]);
    const { trust } = shown_name("info@robinvale.example");

    expect(
      trusted_sender_name(
        { ...trust, show_identity_marks: false },
        "info",
        "Unknown",
      ),
    ).toBe("info");
  });
});
