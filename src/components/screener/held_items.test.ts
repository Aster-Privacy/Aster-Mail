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
  list_mail_items: vi.fn(),
  decrypt_mail_envelope: vi.fn(),
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: mocks.list_mail_items,
}));
vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: mocks.decrypt_mail_envelope,
}));

import { load_held_items } from "./held_items";

function item(id: string, extra: Record<string, unknown> = {}) {
  return {
    id,
    encrypted_envelope: `env-${id}`,
    envelope_nonce: "n",
    created_at: "2026-12-16T09:00:00Z",
    dkim_result: "pass",
    ...extra,
  };
}

function envelope(subject: string) {
  return {
    subject,
    body_text: "Flights to Lisbon from 49 euros",
    from: { name: "Northwind Travel", email: "deals@northwind.example" },
    to: [],
    cc: [],
    bcc: [],
    sent_at: "2026-12-16T08:00:00Z",
  };
}

afterEach(() => {
  vi.clearAllMocks();
});

describe("load_held_items", () => {
  it("does not ask the server for no ids", async () => {
    expect(await load_held_items([])).toEqual([]);
    expect(mocks.list_mail_items).not.toHaveBeenCalled();
  });

  it("decrypts each item on the device", async () => {
    mocks.list_mail_items.mockResolvedValue({ data: { items: [item("m1")] } });
    mocks.decrypt_mail_envelope.mockResolvedValue(envelope("Your trip"));

    const [first] = await load_held_items(["m1"]);

    expect(mocks.decrypt_mail_envelope).toHaveBeenCalledWith(
      "env-m1",
      "n",
      "m1",
    );
    expect(first).toMatchObject({
      id: "m1",
      subject: "Your trip",
      from_name: "Northwind Travel",
      sent_at: "2026-12-16T08:00:00Z",
      dkim_result: "pass",
    });
    expect(first.preview).toContain("Flights to Lisbon");
  });

  it("keeps a plain text body and drops the markup", async () => {
    mocks.list_mail_items.mockResolvedValue({ data: { items: [item("m1")] } });
    mocks.decrypt_mail_envelope.mockResolvedValue({
      ...envelope("Html only"),
      body_text: "",
      body_html:
        '<p>Hello <b>there</b></p><img src="https://tracker.example/p.gif">',
    });

    const [first] = await load_held_items(["m1"]);

    expect(first.body).toContain("Hello there");
    expect(first.body).not.toContain("<");
    expect(first.body).not.toContain("tracker.example");
  });

  it("skips items it cannot open", async () => {
    mocks.list_mail_items.mockResolvedValue({
      data: {
        items: [
          item("m1"),
          item("m2"),
          item("m3", { payload_unavailable: true }),
        ],
      },
    });
    mocks.decrypt_mail_envelope
      .mockRejectedValueOnce(new Error("bad"))
      .mockResolvedValueOnce(envelope("Second"));

    const loaded = await load_held_items(["m1", "m2", "m3"]);

    expect(loaded.map((entry) => entry.id)).toEqual(["m2"]);
  });

  it("returns nothing when the list request fails", async () => {
    mocks.list_mail_items.mockResolvedValue({ error: "x" });

    expect(await load_held_items(["m1"])).toEqual([]);
  });
});
