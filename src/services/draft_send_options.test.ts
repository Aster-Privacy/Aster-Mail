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
  draft_schedule_time,
  draft_send_options_signature,
  has_expiry_passed,
  has_missing_attachments,
  parse_expiry_date,
  read_draft_send_options,
  to_draft_send_options,
  unresolved_draft_options,
  unresolved_option_kinds,
  with_draft_controls,
  with_unresolved_entry,
  without_unresolved_options,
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

describe("carried draft fields", () => {
  const carried = {
    draft_options: {
      other: 1,
      unresolved: ["expiry_unusable", "password_missing", "newer_entry"],
    },
    unknown_fields: { extra: "kept" },
  };

  it("clears only the entry of the option that was set or removed", () => {
    expect(
      without_unresolved_options(carried, "expiry_unusable").draft_options,
    ).toEqual({ other: 1, unresolved: ["password_missing", "newer_entry"] });
    expect(
      without_unresolved_options(carried, "password_missing").draft_options,
    ).toEqual({ other: 1, unresolved: ["expiry_unusable", "newer_entry"] });
  });

  it("clears every entry on confirmation and keeps the rest", () => {
    expect(without_unresolved_options(carried)).toEqual({
      draft_options: { other: 1 },
      unknown_fields: { extra: "kept" },
    });
  });

  it("clears missing files only when they are named", () => {
    const held = {
      draft_options: {
        other: 1,
        unresolved: ["options_unavailable", "attachments_missing", "newer"],
      },
    };

    expect(without_unresolved_options(held).draft_options).toEqual({
      other: 1,
      unresolved: ["attachments_missing"],
    });
    expect(
      without_unresolved_options(held, "expiry_unusable").draft_options,
    ).toEqual(held.draft_options);
    expect(
      without_unresolved_options(held, "attachments_missing").draft_options,
    ).toEqual({ other: 1, unresolved: ["options_unavailable", "newer"] });
  });

  it("does not count missing files as an expiry or a password", () => {
    expect(unresolved_option_kinds(["attachments_missing"])).toEqual({
      expiry: false,
      password: false,
    });
    expect(
      unresolved_option_kinds(["attachments_missing", "password_missing"]),
    ).toEqual({ expiry: false, password: true });
    expect(has_missing_attachments(["attachments_missing"])).toBe(true);
    expect(has_missing_attachments(["newer_entry"])).toBe(false);
  });

  it("asks about both options for an entry it does not know", () => {
    const both = { expiry: true, password: true };

    expect(unresolved_option_kinds([])).toEqual({
      expiry: false,
      password: false,
    });
    expect(unresolved_option_kinds(["expiry_unusable"])).toEqual({
      expiry: true,
      password: false,
    });
    expect(unresolved_option_kinds(["password_missing"])).toEqual({
      expiry: false,
      password: true,
    });
    expect(unresolved_option_kinds(["options_unavailable"])).toEqual(both);
    expect(unresolved_option_kinds(["newer_entry"])).toEqual(both);
    expect(unresolved_option_kinds([null])).toEqual(both);
  });

  it("adds an entry once and keeps the others", () => {
    const added = with_unresolved_entry(carried, "attachments_missing");

    expect(unresolved_draft_options(added)).toEqual([
      ...unresolved_draft_options(carried),
      "attachments_missing",
    ]);
    expect(added.unknown_fields).toEqual(carried.unknown_fields);
    expect(with_unresolved_entry(added, "attachments_missing")).toBe(added);
    expect(with_unresolved_entry({}, "attachments_missing")).toEqual({
      draft_options: { unresolved: ["attachments_missing"] },
    });
  });

  it("writes the controls and drops them once they are off", () => {
    const scheduled_at = new Date(expires_at);
    const set = with_draft_controls(carried, { force_pgp: true, scheduled_at });

    expect(set).toEqual({
      draft_options: {
        ...carried.draft_options,
        force_pgp: true,
        scheduled_at: expires_at,
      },
      unknown_fields: { extra: "kept" },
    });
    expect(draft_schedule_time(set)).toEqual(scheduled_at);
    expect(
      with_draft_controls(set, { force_pgp: false, scheduled_at: null }),
    ).toEqual(carried);
    expect(
      with_draft_controls(null, { force_pgp: false, scheduled_at: null }),
    ).toEqual({});
  });
});
