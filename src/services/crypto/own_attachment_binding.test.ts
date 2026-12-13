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
import { beforeEach, describe, expect, it } from "vitest";

import {
  attachment_binding_field,
  is_bound_own_meta,
  new_attachment_binding,
  note_item_attachment_binding,
  reset_item_attachment_bindings,
  sent_attachment_fields,
} from "./own_attachment_binding";

beforeEach(() => {
  reset_item_attachment_bindings();
});

describe("own attachment binding", () => {
  it("creates a fresh random binding each time", () => {
    const first = new_attachment_binding();

    expect(first.length).toBeGreaterThanOrEqual(22);
    expect(new_attachment_binding()).not.toBe(first);
  });

  it("adds the binding to the envelope only when one exists", () => {
    expect(attachment_binding_field("b-1")).toEqual({
      attachment_binding: "b-1",
    });
    expect(attachment_binding_field(undefined)).toEqual({});
  });

  it("marks only generated attachments with a binding as own", () => {
    expect(
      sent_attachment_fields({ client_generated: true }, { binding: "b" }),
    ).toEqual({ origin: "own", binding: "b" });
    expect(sent_attachment_fields({}, { binding: "b" })).toEqual({
      origin: "attached",
    });
    expect(sent_attachment_fields({ client_generated: true }, {})).toEqual({
      origin: "attached",
    });
    expect(
      sent_attachment_fields(
        { client_generated: true },
        { origin: "imported", binding: "b" },
      ),
    ).toEqual({ origin: "imported" });
  });

  it("matches own metadata only against the binding of the shown message", () => {
    note_item_attachment_binding("item-1", { attachment_binding: "b-1" });
    note_item_attachment_binding("item-2", { attachment_binding: "b-2" });

    expect(is_bound_own_meta({ origin: "own", binding: "b-1" }, "item-1")).toBe(
      true,
    );
    expect(is_bound_own_meta({ origin: "own", binding: "b-1" }, "item-2")).toBe(
      false,
    );
    expect(
      is_bound_own_meta({ origin: "attached", binding: "b-1" }, "item-1"),
    ).toBe(false);
    expect(is_bound_own_meta({ origin: "own" }, "item-1")).toBe(false);
    expect(is_bound_own_meta({ origin: "own", binding: "b-1" }, "item-3")).toBe(
      false,
    );
  });

  it("forgets a binding when the message opens without one", () => {
    note_item_attachment_binding("item-1", { attachment_binding: "b-1" });
    note_item_attachment_binding("item-1", { subject: "reopened" });

    expect(is_bound_own_meta({ origin: "own", binding: "b-1" }, "item-1")).toBe(
      false,
    );

    note_item_attachment_binding("item-1", { attachment_binding: 7 });
    note_item_attachment_binding("item-1", null);
    expect(is_bound_own_meta({ origin: "own", binding: "b-1" }, "item-1")).toBe(
      false,
    );
  });

  it("keeps the number of remembered messages bounded", () => {
    for (let index = 0; index < 2100; index++) {
      note_item_attachment_binding(`item-${index}`, {
        attachment_binding: `b-${index}`,
      });
    }

    expect(is_bound_own_meta({ origin: "own", binding: "b-0" }, "item-0")).toBe(
      false,
    );
    expect(
      is_bound_own_meta({ origin: "own", binding: "b-2099" }, "item-2099"),
    ).toBe(true);
  });
});
