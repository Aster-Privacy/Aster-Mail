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
import { describe, expect, it } from "vitest";

import {
  expected_conversation_size,
  find_unexpected_sender,
  is_unsolicited_conversation,
} from "./alias_sender_match";

const SHOP = ["https://www.bookshop.example/account"];

describe("find_unexpected_sender", () => {
  it("expects nobody when there is no usable website", () => {
    for (const websites of [undefined, [], ["not a url"]]) {
      expect(find_unexpected_sender("a@other.example", websites)?.domain).toBe(
        "other.example",
      );
    }
  });

  it("accepts any host of a saved website", () => {
    for (const address of [
      "orders@bookshop.example",
      "News@Mail.Bookshop.EXAMPLE",
    ]) {
      expect(find_unexpected_sender(address, SHOP)).toBe(null);
    }
  });

  it("reports the domain of any other sender", () => {
    expect(find_unexpected_sender("x@mail.offers.example", SHOP)).toEqual({
      domain: "offers.example",
      website: "https://offers.example",
    });
  });

  it("does not accept a domain that only contains the website name", () => {
    for (const address of [
      "x@bookshop.example.evil.test",
      "x@notbookshop.example",
    ]) {
      expect(find_unexpected_sender(address, SHOP)).not.toBe(null);
    }
  });

  it("treats two-part country suffixes as one suffix", () => {
    const websites = ["https://shop.co.uk"];

    expect(find_unexpected_sender("x@mail.shop.co.uk", websites)).toBe(null);
    expect(find_unexpected_sender("x@other.co.uk", websites)?.domain).toBe(
      "other.co.uk",
    );
  });

  it("never treats a short country suffix as one organisation", () => {
    const found = find_unexpected_sender("orders@shop.me.uk", SHOP);

    expect(found).toEqual({
      domain: "shop.me.uk",
      website: "https://shop.me.uk",
    });
    expect(find_unexpected_sender("x@other.me.uk", [found!.website!])).not.toBe(
      null,
    );
    expect(
      find_unexpected_sender("x@news.ing.nl", ["https://mijn.ing.nl"]),
    ).toBe(null);
  });

  it("never offers to approve a mailbox provider used by everyone", () => {
    expect(find_unexpected_sender("someone@gmail.com", SHOP)).toEqual({
      domain: "gmail.com",
      website: null,
    });
  });

  it("ignores a sender without a readable address", () => {
    for (const address of ["", "nobody", "@offers.example"]) {
      expect(find_unexpected_sender(address, SHOP)).toBe(null);
    }
  });
});

describe("is_unsolicited_conversation", () => {
  const received = { item_type: "received" };
  const sent = { item_type: "sent" };

  it("needs the whole conversation before saying nobody wrote", () => {
    expect(is_unsolicited_conversation([received], 1, true)).toBe(true);
    expect(is_unsolicited_conversation([received], undefined, true)).toBe(
      false,
    );
    expect(is_unsolicited_conversation([received], 2, true)).toBe(false);
    expect(is_unsolicited_conversation([received, sent], 2, true)).toBe(false);
    expect(is_unsolicited_conversation([received], 1, false)).toBe(false);
  });
});

describe("expected_conversation_size", () => {
  it("counts the larger of the thread and the group", () => {
    expect(expected_conversation_size({}, undefined)).toBe(1);
    expect(expected_conversation_size({}, ["a", "b"])).toBe(2);
    expect(
      expected_conversation_size({ thread_message_count: 3 }, ["a", "b"]),
    ).toBe(3);
  });

  it("does not guess when the thread size is unknown", () => {
    expect(expected_conversation_size(null, undefined)).toBe(undefined);
    expect(expected_conversation_size({ thread_token: "t" }, undefined)).toBe(
      undefined,
    );
  });
});
