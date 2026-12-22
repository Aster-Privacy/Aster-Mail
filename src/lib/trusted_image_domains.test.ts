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
import type { ImageDomainInput } from "./trusted_image_domains";

import { describe, expect, it } from "vitest";

import {
  decide_image_domain,
  image_domain_of,
  MAX_TRUSTED_IMAGE_DOMAINS,
  reconcile_trusted_image_domains,
  sanitize_trusted_image_domains,
} from "./trusted_image_domains";

import { evaluate_sender_trust } from "@/lib/sender_trust";

const SAFE_TRUST = evaluate_sender_trust({
  name: "Shop",
  email: "news@shop-example.com",
  dmarc_result: "pass",
  sender_aligned: true,
  is_internal: false,
  own_addresses: [],
  contacts: [],
});

type Changes = Partial<Omit<ImageDomainInput, "message">> & {
  message?: Partial<ImageDomainInput["message"]>;
};

function decide({ message, ...changes }: Changes = {}) {
  return decide_image_domain({
    message: {
      item_type: "received",
      sender_email: "news@shop-example.com",
      is_external: true,
      dmarc_result: "pass",
      sender_aligned: true,
      ...message,
    },
    sender_trust: SAFE_TRUST,
    contacts_ready: true,
    content_verdict: "safe",
    image_mode: "ask",
    lockdown_active: false,
    trusted_domains: ["shop-example.com"],
    ...changes,
  });
}

describe("image_domain_of", () => {
  it.each([
    ["news@shop-example.com", "shop-example.com"],
    ["News@Shop-Example.COM", "shop-example.com"],
    ["news@shop-example.com.", "shop-example.com"],
    ["news@mail.shop-example.com", "mail.shop-example.com"],
    ["news@b\u00fccher-example.de", "xn--bcher-example-wob.de"],
    ["news@shop-example.com.evil.test", "shop-example.com.evil.test"],
    ["news@notshop-example.com", "notshop-example.com"],
    ["news@shop-example.com..", null],
    ["shop-example.com", null],
    ["", null],
    ["news@", null],
    ["a@shop-example.com, b@evil.test", null],
    ["a@evil.test@shop-example.com", null],
    ['"news@shop-example.com" <x@evil.test>', null],
    ["someone@gmail.com", null],
    ["someone@astermail.org", null],
    ["someone@aster.cx", null],
    ["someone@co.uk", null],
    ["someone@com", null],
    ["someone@privaterelay.appleid.com", null],
  ])("maps %s to %s", (address, expected) => {
    expect(image_domain_of(address)).toBe(expected);
  });
});

describe("decide_image_domain", () => {
  it("loads images for a trusted, verified domain", () => {
    expect(decide()).toEqual({
      candidate: "shop-example.com",
      domain: "shop-example.com",
      loads_images: true,
    });
  });

  it("offers a domain that isn't trusted yet without loading", () => {
    expect(decide({ trusted_domains: [] })).toMatchObject({
      domain: "shop-example.com",
      loads_images: false,
    });
    expect(decide({ trusted_domains: undefined }).loads_images).toBe(false);
  });

  it.each([
    "x@shop-example.com.evil.test",
    "x@notshop-example.com",
    "x@mail.shop-example.com",
  ])("never matches %s", (sender_email) => {
    expect(decide({ message: { sender_email } }).loads_images).toBe(false);
  });

  it.each<[string, Changes]>([
    ["a failed DMARC result", { message: { dmarc_result: "fail" } }],
    ["no DMARC result", { message: { dmarc_result: undefined } }],
    ["an unaligned sender", { message: { sender_aligned: false } }],
    ["no alignment result", { message: { sender_aligned: undefined } }],
    [
      "an unknown origin without results",
      {
        message: {
          is_external: undefined,
          dmarc_result: undefined,
          sender_aligned: undefined,
        },
      },
    ],
    [
      "an invalid internal signature",
      {
        message: {
          is_external: false,
          sender_verification: "invalid",
          dmarc_result: undefined,
        },
      },
    ],
    [
      "a rewritten sender",
      { message: { display_sender_email: "other@shop-example.com" } },
    ],
    ["spam", { message: { is_spam: true } }],
    ["a sent message", { message: { item_type: "sent" } }],
    ["a missing sender check", { sender_trust: null }],
    [
      "a sender warning",
      {
        sender_trust: {
          ...SAFE_TRUST,
          warning: { kind: "home_brand_name" },
        } as unknown as ImageDomainInput["sender_trust"],
      },
    ],
    ["contacts that aren't loaded", { contacts_ready: false }],
    ["lockdown", { lockdown_active: true }],
    ["images set to never", { image_mode: "never" }],
  ])("doesn't offer or load with %s", (_name, changes) => {
    expect(decide(changes)).toEqual({
      candidate: null,
      domain: null,
      loads_images: false,
    });
  });

  it.each([null, "suspicious", "dangerous"] as const)(
    "waits for a safe content verdict (%s)",
    (content_verdict) => {
      expect(
        decide({
          content_verdict:
            content_verdict as ImageDomainInput["content_verdict"],
        }),
      ).toEqual({
        candidate: "shop-example.com",
        domain: null,
        loads_images: false,
      });
    },
  );

  it("accepts verified internal mail from an organization domain", () => {
    expect(
      decide({
        message: {
          is_external: false,
          dmarc_result: undefined,
          sender_aligned: undefined,
        },
      }).loads_images,
    ).toBe(true);
  });
});

describe("sanitize_trusted_image_domains", () => {
  it.each([undefined, null, "shop-example.com", {}, 4])(
    "reads %s as empty",
    (value) => {
      expect(sanitize_trusted_image_domains(value)).toEqual([]);
    },
  );

  it("normalizes, removes duplicates and drops domains that can't be trusted", () => {
    expect(
      sanitize_trusted_image_domains([
        "Shop-Example.com.",
        "shop-example.com",
        "gmail.com",
        "co.uk",
        "x@evil.test",
        "",
        7,
        null,
      ]),
    ).toEqual(["shop-example.com"]);
  });

  it("stops at the limit", () => {
    const many = Array.from(
      { length: MAX_TRUSTED_IMAGE_DOMAINS + 5 },
      (_, index) => `shop-${index}.example.net`,
    );

    expect(sanitize_trusted_image_domains(many)).toEqual(
      many.slice(0, MAX_TRUSTED_IMAGE_DOMAINS),
    );
  });
});

describe("reconcile_trusted_image_domains", () => {
  const [a, b, c] = ["a-shop.com", "b-shop.com", "c-shop.com"];

  it("keeps a removal made on another device", () => {
    expect(reconcile_trusted_image_domains([a, b], [a, b, c], [b])).toEqual([
      b,
      c,
    ]);
  });

  it("keeps a removal made on this device", () => {
    expect(reconcile_trusted_image_domains([a, b], [b], [a, b, c])).toEqual([
      b,
      c,
    ]);
  });

  it("keeps the saved list when there is no baseline", () => {
    expect(reconcile_trusted_image_domains(undefined, [a, b], [b])).toEqual([
      b,
    ]);
  });
});
