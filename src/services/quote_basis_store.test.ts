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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  clear_quote_basis,
  is_body_shown,
  is_quote_basis_settled,
  mark_body_shown,
  quote_basis_for,
  record_plain_quote_basis,
  record_quote_basis,
} from "@/services/quote_basis_store";
import { api_client } from "@/services/api/client";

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

describe("quote basis per account", () => {
  let live: string | null = null;

  beforeEach(() => {
    vi.spyOn(api_client, "get_expected_user_id").mockImplementation(() => live);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("keeps the messages of the other accounts", () => {
    live = "account_a";
    record_quote_basis("mail_a", { kind: "open" });
    live = "account_b";
    record_quote_basis("mail_b", { kind: "open" });

    clear_quote_basis("account_a");

    expect(quote_basis_for("mail_a")).toEqual({ kind: "unproven" });
    expect(quote_basis_for("mail_b")).toEqual({ kind: "open" });
  });

  it("drops a message whose account is unknown", () => {
    live = null;
    record_quote_basis("mail_c", { kind: "open" });

    clear_quote_basis("account_a");

    expect(quote_basis_for("mail_c")).toEqual({ kind: "unproven" });
  });

  it("drops every message without an account", () => {
    live = "account_a";
    record_quote_basis("mail_a", { kind: "open" });
    live = "account_b";
    record_quote_basis("mail_b", { kind: "open" });

    clear_quote_basis();

    expect(quote_basis_for("mail_a")).toEqual({ kind: "unproven" });
    expect(quote_basis_for("mail_b")).toEqual({ kind: "unproven" });
  });
});

describe("a message that is not confirmed yet", () => {
  it("becomes open once it is confirmed", () => {
    record_plain_quote_basis("mail_1", "unread");
    expect(quote_basis_for("mail_1")).toEqual({ kind: "unproven" });
    expect(is_quote_basis_settled("mail_1")).toBe(false);

    record_plain_quote_basis("mail_1", "unauthenticated");
    expect(quote_basis_for("mail_1")).toEqual({ kind: "unproven" });
    expect(is_quote_basis_settled("mail_1")).toBe(false);

    record_plain_quote_basis("mail_1", "open");
    expect(quote_basis_for("mail_1")).toEqual({ kind: "open" });
    expect(is_quote_basis_settled("mail_1")).toBe(true);
  });

  it("stays open when a later attempt cannot read it", () => {
    record_plain_quote_basis("mail_1", "open");
    record_plain_quote_basis("mail_1", "unread");

    expect(quote_basis_for("mail_1")).toEqual({ kind: "open" });
  });

  it("follows a later verdict about the sender", () => {
    record_plain_quote_basis("mail_1", "open");
    record_plain_quote_basis("mail_1", "unauthenticated");

    expect(quote_basis_for("mail_1")).toEqual({ kind: "unproven" });
  });

  it("does not open a message that was encrypted another way", () => {
    record_quote_basis("mail_1", { kind: "unproven" });
    record_plain_quote_basis("mail_1", "unread");
    record_plain_quote_basis("mail_1", "open");

    expect(quote_basis_for("mail_1")).toEqual({ kind: "unproven" });
    expect(is_quote_basis_settled("mail_1")).toBe(true);
  });
});
