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
import { expect, it } from "vitest";

import {
  accept_preferences_snapshot,
  requires_revision,
} from "./preference_checkpoint";
import { open_record, seal_record } from "./preference_record";

it("matches the desktop record and holds the authenticated revision", async () => {
  const account = "00112233-4455-6677-8899-aabbccddeeff";
  const raw = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode("ik-1astermail-preferences-v1"),
  );
  const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
    "encrypt",
    "decrypt",
  ]);
  const iv = new Uint8Array(12).fill(7);
  const text = new TextEncoder().encode(
    JSON.stringify({ calendar_v3_only: true }),
  );
  const stored = await seal_record(key, iv, text, account, 7);
  const encoded = btoa(String.fromCharCode(...stored));

  expect(encoded).toBe(
    "QVNURVJQMDKXP+m1FFtjkVdACJgddX+EZsOKPI+PTDaMziE8a6ikBwLV3ovUdjH/8g==",
  );
  const opened = await open_record([key], iv, stored, account, 7);

  expect(new Uint8Array(opened)).toEqual(text);
  await expect(open_record([key], iv, stored, "other", 7)).rejects.toThrow();
  await expect(open_record([key], iv, stored, account, 8)).rejects.toThrow();
  await expect(
    open_record([key], iv, stored, account, undefined),
  ).rejects.toThrow();
  await expect(
    open_record([key], iv, stored.slice(8), account, 7),
  ).rejects.toThrow();
  expect(await accept_preferences_snapshot(account, 7, encoded)).toBe(true);
  expect(requires_revision(account)).toBe(true);
  expect(
    await accept_preferences_snapshot(account, 8, btoa("a".repeat(32))),
  ).toBe(false);
});
