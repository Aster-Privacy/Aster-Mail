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
  build_chip_menu_props,
  contains_address,
  recipient_move_targets,
  resolve_recipient_edit,
} from "@/components/compose/recipient_chip_actions";
import {
  recipients_reducer,
  type RecipientsAction,
  type RecipientsState,
} from "@/components/compose/compose_shared_core";

const BASE: RecipientsState = {
  to: ["ana@example.com", "ben@example.com"],
  cc: ["cy@example.com"],
  bcc: [],
};

describe("resolve_recipient_edit", () => {
  it("accepts a corrected address", () => {
    expect(resolve_recipient_edit("ana@example.org", "ana@example.com")).toEqual(
      { kind: "changed", email: "ana@example.org" },
    );
  });

  it("takes the address out of a named form and trims separators", () => {
    expect(
      resolve_recipient_edit("Ana Diaz <ana@example.org>", "ana@example.com"),
    ).toEqual({ kind: "changed", email: "ana@example.org" });
    expect(resolve_recipient_edit(" ana@example.org, ", "x@example.com")).toEqual(
      { kind: "changed", email: "ana@example.org" },
    );
  });

  it("flags an invalid address instead of dropping it", () => {
    expect(resolve_recipient_edit("ana@", "ana@example.com")).toEqual({
      kind: "invalid",
    });
  });

  it("treats an empty edit as a removal and an untouched one as unchanged", () => {
    expect(resolve_recipient_edit("   ", "ana@example.com")).toEqual({
      kind: "removed",
    });
    expect(resolve_recipient_edit("ana@example.com", "ana@example.com")).toEqual(
      { kind: "unchanged" },
    );
  });
});

describe("recipient_move_targets", () => {
  it("offers the two other fields", () => {
    expect(recipient_move_targets("to")).toEqual(["cc", "bcc"]);
    expect(recipient_move_targets("cc")).toEqual(["to", "bcc"]);
    expect(recipient_move_targets("bcc")).toEqual(["to", "cc"]);
    expect(recipient_move_targets(undefined)).toEqual([]);
  });
});

describe("contains_address", () => {
  it("ignores case", () => {
    expect(contains_address(["Ana@Example.com"], "ana@example.COM")).toBe(true);
    expect(contains_address(["ana@example.com"], "ben@example.com")).toBe(false);
  });
});

describe("recipients_reducer REPLACE", () => {
  it("replaces the address in place", () => {
    const next = recipients_reducer(BASE, {
      type: "REPLACE",
      field: "to",
      from: "ana@example.com",
      email: "ana@example.org",
    });

    expect(next.to).toEqual(["ana@example.org", "ben@example.com"]);
  });

  it("drops the edited chip when the new address is already in another field", () => {
    const next = recipients_reducer(BASE, {
      type: "REPLACE",
      field: "to",
      from: "ana@example.com",
      email: "CY@example.com",
    });

    expect(next.to).toEqual(["ben@example.com"]);
    expect(next.cc).toEqual(["cy@example.com"]);
  });

  it("allows a change of case on the same chip", () => {
    const next = recipients_reducer(BASE, {
      type: "REPLACE",
      field: "to",
      from: "ana@example.com",
      email: "Ana@example.com",
    });

    expect(next.to).toEqual(["Ana@example.com", "ben@example.com"]);
  });
});

describe("recipients_reducer MOVE", () => {
  it("moves an address to another field", () => {
    const next = recipients_reducer(BASE, {
      type: "MOVE",
      from: "to",
      to: "bcc",
      email: "ben@example.com",
    });

    expect(next.to).toEqual(["ana@example.com"]);
    expect(next.bcc).toEqual(["ben@example.com"]);
  });

  it("ignores an address that is not in the source field", () => {
    const next = recipients_reducer(BASE, {
      type: "MOVE",
      from: "bcc",
      to: "to",
      email: "ana@example.com",
    });

    expect(next).toBe(BASE);
  });
});

describe("build_chip_menu_props", () => {
  it("dispatches a move and reveals the target field", () => {
    const actions: RecipientsAction[] = [];
    const revealed: string[] = [];
    const props = build_chip_menu_props(
      "to",
      (action) => actions.push(action),
      (target) => revealed.push(target),
    );

    props.on_move_recipient("ana@example.com", "cc");
    props.on_replace_recipient("ana@example.com", "ana@example.org");

    expect(actions).toEqual([
      { type: "MOVE", from: "to", to: "cc", email: "ana@example.com" },
      {
        type: "REPLACE",
        field: "to",
        from: "ana@example.com",
        email: "ana@example.org",
      },
    ]);
    expect(revealed).toEqual(["cc"]);
  });
});
