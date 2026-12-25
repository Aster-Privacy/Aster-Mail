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
import { beforeEach, describe, expect, it } from "vitest";

import {
  clear_quote_basis,
  is_body_shown,
  mark_body_shown,
  quote_basis_for,
  record_quote_basis,
} from "@/services/quote_basis_store";

const signed = { kind: "pgp", signed_by: "sam@example.com" } as const;

beforeEach(() => {
  clear_quote_basis();
});

describe("quote basis store", () => {
  it("treats a message nobody recorded as unproven", () => {
    expect(quote_basis_for("mail_1")).toEqual({ kind: "unproven" });
    expect(quote_basis_for(undefined)).toEqual({ kind: "unproven" });
  });

  it("does not go back to open once a message was encrypted", () => {
    record_quote_basis("mail_1", { kind: "open" });
    record_quote_basis("mail_1", { kind: "unproven" });
    record_quote_basis("mail_1", { kind: "open" });
    expect(quote_basis_for("mail_1")).toEqual({ kind: "unproven" });

    record_quote_basis("mail_1", signed, {
      content_tag: "a",
      sender_checked: true,
    });
    record_quote_basis("mail_1", { kind: "open" });
    record_quote_basis("mail_1", { kind: "unproven" });
    expect(quote_basis_for("mail_1")).toEqual(signed);
  });

  it("drops the signer when another body shows up under the same id", () => {
    record_quote_basis("mail_1", signed, {
      content_tag: "a",
      sender_checked: true,
    });
    record_quote_basis("mail_1", signed, {
      content_tag: "b",
      sender_checked: true,
    });
    expect(quote_basis_for("mail_1")).toEqual({ kind: "pgp", signed_by: null });
  });

  it("only updates the signer from a run that checked the sender", () => {
    record_quote_basis("mail_1", signed, {
      content_tag: "a",
      sender_checked: true,
    });
    record_quote_basis(
      "mail_1",
      { kind: "pgp", signed_by: null },
      { content_tag: "a" },
    );
    expect(quote_basis_for("mail_1")).toEqual(signed);
  });

  it("counts every view that shows a body", () => {
    const first = mark_body_shown("mail_1");
    const second = mark_body_shown("mail_1");

    first();
    first();
    expect(is_body_shown("mail_1")).toBe(true);
    second();
    expect(is_body_shown("mail_1")).toBe(false);
  });
});
