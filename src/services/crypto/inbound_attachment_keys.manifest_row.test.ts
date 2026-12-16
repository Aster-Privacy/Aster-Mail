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
import { beforeEach, describe, expect, it } from "vitest";

import {
  clear_attachment_keys,
  is_attachment_row_listed,
  is_manifest_listed_row,
  is_sealed_manifest_row,
  register_attachment_entry,
  register_envelope_attachment_keys,
  register_sealed_attachment_manifest,
} from "./inbound_attachment_keys";

beforeEach(() => {
  clear_attachment_keys();
});

describe("manifest listed attachment rows", () => {
  it("accepts a row the message's own key list names", () => {
    register_envelope_attachment_keys("mail_1", {
      attachment_keys: [{ seq: 0, key: "key_zero" }],
    });

    expect(is_manifest_listed_row("mail_1", 0)).toBe(true);
  });

  it("refuses a row the key list does not name", () => {
    register_envelope_attachment_keys("mail_1", {
      attachment_keys: [{ seq: 0, key: "key_zero" }],
    });

    expect(is_manifest_listed_row("mail_1", 1)).toBe(false);
  });

  it("refuses every row of a message that carries no key list", () => {
    register_envelope_attachment_keys("mail_1", { subject: "Planning" });
    register_attachment_entry("mail_1", 0, { key: "key_zero" });

    expect(is_attachment_row_listed("mail_1", 0)).toBe(true);
    expect(is_manifest_listed_row("mail_1", 0)).toBe(false);
    expect(is_manifest_listed_row("mail_2", 0)).toBe(false);
  });
});

describe("sealed manifest attachment rows", () => {
  it("refuses a row only the delivered key list names", () => {
    register_envelope_attachment_keys("mail_1", {
      attachment_keys: [{ seq: 0, key: "key_zero" }],
    });

    expect(is_manifest_listed_row("mail_1", 0)).toBe(true);
    expect(is_sealed_manifest_row("mail_1", 0)).toBe(false);
  });

  it("accepts a row the sealed manifest names", () => {
    register_envelope_attachment_keys("mail_1", {
      attachment_keys: [{ seq: 0, key: "key_zero" }],
    });
    register_sealed_attachment_manifest("mail_1", [
      { seq: 0, key: "key_sealed" },
    ]);

    expect(is_sealed_manifest_row("mail_1", 0)).toBe(true);
    expect(is_sealed_manifest_row("mail_1", 1)).toBe(false);
  });

  it("keeps the sealed rows when a later copy has no manifest", () => {
    register_sealed_attachment_manifest("mail_1", [
      { seq: 0, key: "key_sealed" },
    ]);
    register_sealed_attachment_manifest("mail_1", undefined);

    expect(is_sealed_manifest_row("mail_1", 0)).toBe(true);
    expect(is_sealed_manifest_row("mail_1", 1)).toBe(false);
  });
});
