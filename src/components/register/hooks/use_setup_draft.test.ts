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
import { beforeEach, expect, it, vi } from "vitest";

import {
  forget_setup_draft,
  read_setup_draft,
  save_setup_draft,
} from "./use_setup_draft";

const crypto_calls = vi.hoisted(() => ({
  device_encrypt: vi.fn(async (data: string) => `sealed:${btoa(data)}`),
  device_decrypt: vi.fn(async (data: string) => {
    if (!data.startsWith("sealed:")) throw new Error("tampered");

    return atob(data.slice(7));
  }),
}));

vi.mock("@/services/crypto/secure_storage", () => crypto_calls);

const KEY = "registration_setup_draft";
const OWNER = "lucas@aster.me";

beforeEach(() => sessionStorage.clear());

it("keeps setup choices through a refresh, encrypted and in this tab only", async () => {
  await save_setup_draft(OWNER, { chosen: ["lucas.shop@aster.me"] });

  expect(sessionStorage.getItem(KEY)).not.toContain("lucas");
  expect(localStorage.getItem(KEY)).toBeNull();
  expect(await read_setup_draft(OWNER)).toEqual({
    chosen: ["lucas.shop@aster.me"],
  });
});

it("never shows one account's choices to another account", async () => {
  await save_setup_draft(OWNER, { chosen: ["lucas.shop@aster.me"] });

  expect(await read_setup_draft("ada@aster.me")).toBeNull();
  expect(sessionStorage.getItem(KEY)).toBeNull();
});

it("drops choices that were changed outside the app", async () => {
  sessionStorage.setItem(KEY, '{"owner":"lucas@aster.me","draft":{}}');

  expect(await read_setup_draft(OWNER)).toBeNull();
  expect(sessionStorage.getItem(KEY)).toBeNull();
});

it("does not bring back choices that finish saving after setup ends", async () => {
  const saving = save_setup_draft(OWNER, { chosen: [] });

  forget_setup_draft();
  await saving;

  expect(sessionStorage.getItem(KEY)).toBeNull();
});
