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
  clear_pending_address_change,
  extend_pending_address_change,
  read_pending_address_change,
  save_pending_address_change,
} from "./pending_address_change";

const { encrypt, decrypt } = vi.hoisted(() => ({
  encrypt: vi.fn<(text: string) => Promise<string>>(),
  decrypt: vi.fn<(text: string) => Promise<string>>(),
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  secure_encrypt: encrypt,
  secure_decrypt: decrypt,
}));

const key = "aster_pending_address_change";

function request() {
  return {
    current_address: "first@example.org",
    local_part: "second",
    domain: "example.org",
    expires_at: new Date(Date.now() + 600_000).toISOString(),
  };
}

describe("resuming an address change", () => {
  beforeEach(() => {
    encrypt.mockReset().mockResolvedValue("protected-record");
    decrypt.mockReset().mockImplementation(async () => encrypt.mock.calls[0][0]);
  });

  afterEach(clear_pending_address_change);

  it("protects only the address fields and resumes for the same account", async () => {
    const change = request();
    const input = { ...change, extra: "transient" };

    await save_pending_address_change(input);
    expect(JSON.parse(encrypt.mock.calls[0][0])).toEqual(change);
    expect(sessionStorage.getItem(key)).toContain("protected-record");
    expect(sessionStorage.getItem(key)).not.toContain(change.domain);
    expect(await read_pending_address_change("other@example.org")).toBeNull();
    expect(await read_pending_address_change("FIRST@example.org")).toEqual(
      change,
    );
    expect(decrypt).toHaveBeenCalledWith("protected-record");
  });

  it("extends the saved expiry and removes expired records", async () => {
    const change = request();
    const expires_at = new Date(Date.now() + 900_000).toISOString();

    await save_pending_address_change(change);
    await extend_pending_address_change(change.current_address, expires_at);
    expect(JSON.parse(encrypt.mock.calls[1][0])).toEqual({
      ...change,
      expires_at,
    });
    decrypt.mockResolvedValue(
      JSON.stringify({ ...change, expires_at: "invalid" }),
    );
    expect(await read_pending_address_change(change.current_address)).toBeNull();
    expect(sessionStorage.getItem(key)).toBeNull();
  });

  it("discards a legacy clear record without resuming it", async () => {
    const change = request();

    sessionStorage.setItem(key, JSON.stringify(change));
    expect(await read_pending_address_change(change.current_address)).toBeNull();
    expect(sessionStorage.getItem(key)).toBeNull();
  });

  it("keeps a failed write in this tab only until the session is cleared", async () => {
    const change = request();

    encrypt.mockRejectedValue(new Error("Unavailable"));
    await save_pending_address_change(change);
    expect(sessionStorage.getItem(key)).not.toContain(change.local_part);
    expect(await read_pending_address_change(change.current_address)).toEqual(
      change,
    );
    sessionStorage.removeItem(key);
    expect(await read_pending_address_change(change.current_address)).toBeNull();
  });

  it("does not revive a canceled change after encryption finishes", async () => {
    let finish!: (value: string) => void;

    encrypt.mockReturnValue(
      new Promise<string>((resolve) => {
        finish = resolve;
      }),
    );
    const saving = save_pending_address_change(request());

    clear_pending_address_change();
    finish("late");
    await saving;
    expect(sessionStorage.getItem(key)).toBeNull();
  });

  it("discards a late read after the session is cleared", async () => {
    const change = request();

    await save_pending_address_change(change);
    const reading = read_pending_address_change(change.current_address);

    sessionStorage.removeItem(key);
    expect(await reading).toBeNull();
  });
});
