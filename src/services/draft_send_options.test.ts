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
  compose_options_from_draft,
  draft_send_options_signature,
  has_expiry_passed,
  parse_expiry_date,
  read_draft_send_options,
  to_draft_send_options,
} from "./draft_send_options";

const expires_at = "2027-03-01T10:00:00.000Z";

describe("draft send options", () => {
  it("stores the expiry as UTC text and the password as typed", () => {
    expect(
      to_draft_send_options(new Date(expires_at), " pass phrase "),
    ).toEqual({
      message_expires_at: expires_at,
      message_password: " pass phrase ",
    });
  });

  it("adds no keys when nothing is set", () => {
    expect(Object.keys(to_draft_send_options(null, null))).toEqual([]);
    expect(Object.keys(to_draft_send_options(undefined, ""))).toEqual([]);
    expect(Object.keys(compose_options_from_draft({}))).toEqual([]);
  });

  it("maps saved values to the compose fields", () => {
    expect(
      compose_options_from_draft({
        message_expires_at: expires_at,
        message_password: "swordfish",
      }),
    ).toEqual({ expires_at, expiry_password: "swordfish" });
  });

  it("does not read the lifetime of the draft as a message expiry", () => {
    const listed = { expires_at, message_password: "swordfish" };

    expect(compose_options_from_draft(listed)).toEqual({
      expiry_password: "swordfish",
    });
  });

  it.each([[12], [true], [null], [{}], [[]], [""], ["not a date"]])(
    "ignores the malformed expiry %j and keeps the password",
    (value) => {
      expect(
        read_draft_send_options({
          message_expires_at: value,
          message_password: "swordfish",
        }),
      ).toEqual({ message_password: "swordfish" });
    },
  );

  it.each([[12], [true], [null], [{}], [[]], [""]])(
    "ignores the malformed password %j and keeps the expiry",
    (value) => {
      expect(
        read_draft_send_options({
          message_expires_at: expires_at,
          message_password: value,
        }),
      ).toEqual({ message_expires_at: expires_at });
    },
  );

  it("treats the exact expiry time as passed", () => {
    const at = Date.parse(expires_at);

    expect(has_expiry_passed(expires_at, at - 1)).toBe(false);
    expect(has_expiry_passed(expires_at, at)).toBe(true);
    expect(has_expiry_passed(new Date(expires_at), at + 1)).toBe(true);
    expect(has_expiry_passed(null, at)).toBe(false);
    expect(parse_expiry_date("not a date")).toBeNull();
  });

  it("gives each combination its own signature", () => {
    const signatures = [
      {},
      { message_expires_at: expires_at },
      { message_password: "swordfish" },
      { message_password: "other" },
      { message_expires_at: expires_at, message_password: "swordfish" },
    ].map(draft_send_options_signature);

    expect(new Set(signatures).size).toBe(signatures.length);
  });
});
