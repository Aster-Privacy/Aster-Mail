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

import { copy_of_signature, signature_address_changes } from "./save_payload";

const signature = (id: string, address_ids: string[], is_default = false) => ({
  id,
  name: id,
  content: "<b>Hi</b>",
  is_default,
  is_html: true,
  alias_id: address_ids.find((entry) => entry !== "primary") ?? null,
  address_ids,
  placement: "above" as const,
  created_at: "",
  updated_at: "",
});

const main = signature("main", [], true);
const work = signature("work", ["primary", "a1", "hidden"]);

const save = (overrides: object) =>
  signature_address_changes({
    editing: work,
    signatures: [main, work],
    selected: work.address_ids,
    make_default: false,
    multiple: true,
    ...overrides,
  });

describe("what a signature save sends", () => {
  it("sends no address fields for a content only edit", () => {
    expect(save({})).toEqual({});
    expect(save({ selected: ["hidden", "a1", "primary"] })).toEqual({});
  });

  it("sends the whole list when the selection changes", () => {
    expect(save({ selected: ["primary", "hidden", "a2"] })).toEqual({
      alias_id: "hidden",
      address_ids: ["primary", "hidden", "a2"],
    });
  });

  it("sends only the single address to an older server", () => {
    expect(save({ selected: ["a2"], multiple: false })).toEqual({
      alias_id: "a2",
    });
    expect(save({ selected: work.address_ids, multiple: false })).toEqual({});
  });

  it("asks to become the default without clearing addresses", () => {
    expect(save({ make_default: true })).toEqual({ is_default: true });
  });

  it("makes the first signature without addresses the default", () => {
    expect(save({ editing: null, signatures: [], selected: [] })).toMatchObject(
      { is_default: true, address_ids: [] },
    );
  });

  it("does not make a copy the default when one exists", () => {
    expect(save({ editing: null, selected: [] })).toMatchObject({
      is_default: false,
    });
  });

  it("copies content and format but no addresses", () => {
    expect(copy_of_signature(work, "work (copy)")).toEqual({
      name: "work (copy)",
      content: "<b>Hi</b>",
      is_html: true,
      placement: "above",
    });
  });
});
