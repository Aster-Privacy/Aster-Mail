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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  own_key: "OWN_PUBLIC_KEY" as string | null,
  fetched: [] as string[][],
  sealed_with: [] as unknown[][],
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: vi.fn(async () => "acct-1"),
  get_current_account: vi.fn(async () => ({
    user: { id: "user-1", email: "windy@astermail.org", username: "windy" },
  })),
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: vi.fn(async () => h.own_key),
}));

vi.mock("./send_queue_recipients", () => ({
  fetch_internal_public_keys: vi.fn(async (addresses: string[]) => {
    h.fetched.push(addresses);

    return addresses.map((address) => `KEY_FOR_${address}`);
  }),
}));

vi.mock("./crypto/attachment_crypto", () => ({
  encrypt_attachments_for_send: vi.fn(async (...args: unknown[]) => {
    h.sealed_with.push(args);

    return [];
  }),
}));

import { encrypt_attachments_with_private_bcc } from "./send_private_bcc";
import { forget_own_addresses } from "./own_address_registry";

const ME = "windy@astermail.org";
const file = [{ id: "a1" }] as never;

describe("attachment keys for your own address", () => {
  beforeEach(() => {
    h.own_key = "OWN_PUBLIC_KEY";
    h.fetched = [];
    h.sealed_with = [];
    forget_own_addresses();
  });

  it("uses only the local own key for a dotted own-form address", async () => {
    await encrypt_attachments_with_private_bcc(
      file,
      { to: ["w.i.n.d.y+x@astermail.org"], cc: [], bcc: [] },
      true,
      false,
      null,
      ME,
    );

    expect(h.fetched.flat()).not.toContain("w.i.n.d.y+x@astermail.org");
    expect(h.fetched.flat()).toHaveLength(0);
    expect(h.sealed_with[0][1]).toEqual(["OWN_PUBLIC_KEY"]);
  });

  it("fails closed when the own key is unavailable", async () => {
    h.own_key = null;

    await expect(
      encrypt_attachments_with_private_bcc(
        file,
        { to: [ME], cc: [], bcc: [] },
        true,
        false,
        null,
        ME,
      ),
    ).rejects.toBeTruthy();
    expect(h.fetched).toHaveLength(0);
    expect(h.sealed_with).toHaveLength(0);
  });

  it("still fetches directory keys for other recipients", async () => {
    await encrypt_attachments_with_private_bcc(
      file,
      { to: [ME, "bo@aster.cx"], cc: [], bcc: [] },
      true,
      false,
      null,
      ME,
    );

    expect(h.fetched.flat()).toEqual(["bo@aster.cx"]);
    expect(h.sealed_with[0][1]).toEqual(["OWN_PUBLIC_KEY", "KEY_FOR_bo@aster.cx"]);
  });
});
