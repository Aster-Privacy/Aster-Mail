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
import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  ensure_contact_email_index: vi.fn(),
  release_known_senders: vi.fn(),
}));

vi.mock("@/services/contact_email_index", async (import_original) => ({
  ...(await import_original<typeof import("@/services/contact_email_index")>()),
  ensure_contact_email_index: mocks.ensure_contact_email_index,
}));
vi.mock("@/services/api/screener", () => ({
  release_known_senders: mocks.release_known_senders,
}));

import {
  find_contact_senders,
  release_contact_senders,
} from "./release_contacts";
import { build_held_sender_view } from "./screener_model";

const NOW = new Date("2026-12-17T10:00:00Z");

function sender(id: string, address: string) {
  return build_held_sender_view(
    {
      id,
      address,
      item_ids: [],
      count: 1,
      first_held_at: "2026-12-16T09:00:00Z",
      latest_at: "2026-12-16T09:00:00Z",
      delivered_to: null,
    },
    [],
    NOW,
  );
}

const SENDERS = [
  sender("h1", "deals@northwind.example"),
  sender("h2", "Jordan.Lee@Mail.example"),
];

afterEach(() => {
  vi.clearAllMocks();
});

describe("find_contact_senders", () => {
  it("finds senders in contacts case-insensitively", () => {
    const index = new Map([["jordan.lee@mail.example", { contact_id: "c1" }]]);

    expect(find_contact_senders(SENDERS, index)).toEqual(["h2"]);
  });

  it("finds nobody in an empty index", () => {
    expect(find_contact_senders(SENDERS, new Map())).toEqual([]);
  });
});

describe("release_contact_senders", () => {
  it("sends only sender ids", async () => {
    mocks.ensure_contact_email_index.mockResolvedValue(
      new Map([["jordan.lee@mail.example", { contact_id: "c1" }]]),
    );
    mocks.release_known_senders.mockResolvedValue({
      status: "ok",
      data: { released: 1 },
    });

    expect(await release_contact_senders(SENDERS, true)).toEqual(["h2"]);
    expect(mocks.release_known_senders).toHaveBeenCalledWith(["h2"]);
    expect(
      JSON.stringify(mocks.release_known_senders.mock.calls),
    ).not.toContain("@");
  });

  it("keeps everyone when the contact index fails", async () => {
    mocks.ensure_contact_email_index.mockRejectedValue(new Error("locked"));

    expect(await release_contact_senders(SENDERS, true)).toEqual([]);
    expect(mocks.release_known_senders).not.toHaveBeenCalled();
  });

  it("keeps everyone when the server refuses", async () => {
    mocks.ensure_contact_email_index.mockResolvedValue(
      new Map([["deals@northwind.example", { contact_id: "c1" }]]),
    );
    mocks.release_known_senders.mockResolvedValue({
      status: "error",
      message: "x",
    });

    expect(await release_contact_senders(SENDERS, true)).toEqual([]);
  });

  it("skips when the contacts bypass is off", async () => {
    expect(await release_contact_senders(SENDERS, false)).toEqual([]);
    expect(mocks.ensure_contact_email_index).not.toHaveBeenCalled();
  });

  it("does not ask when nobody matches", async () => {
    mocks.ensure_contact_email_index.mockResolvedValue(new Map());

    expect(await release_contact_senders(SENDERS, true)).toEqual([]);
    expect(mocks.release_known_senders).not.toHaveBeenCalled();
  });
});
