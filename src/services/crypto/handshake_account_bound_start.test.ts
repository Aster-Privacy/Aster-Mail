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
  ACCOUNT_BOUND_START_KEY_PREFIX,
  ACCOUNT_BOUND_START_PERIOD_MS,
  is_account_bound_starting,
  note_account_bound_start,
} from "@/services/crypto/handshake_keys/account_bound_start";

const START = Date.UTC(2026, 11, 1);
const DAY = 24 * 60 * 60 * 1000;

let account = 0;
let user_id = "";

function at(offset: number) {
  vi.setSystemTime(START + offset);
}

beforeEach(() => {
  localStorage.clear();
  account += 1;
  user_id = `user-start-${account}`;
  vi.useFakeTimers({ toFake: ["Date"] });
  at(0);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("first weeks of an account bound client", () => {
  it("lasts seven days from the first attempt", () => {
    note_account_bound_start(user_id);
    at(ACCOUNT_BOUND_START_PERIOD_MS - 1);
    expect(is_account_bound_starting(user_id)).toBe(true);
    at(ACCOUNT_BOUND_START_PERIOD_MS);
    expect(is_account_bound_starting(user_id)).toBe(false);
  });

  it("starts with the first question when there was no attempt yet", () => {
    expect(is_account_bound_starting(user_id)).toBe(true);
    at(8 * DAY);
    expect(is_account_bound_starting(user_id)).toBe(false);
  });

  it("is not started again by later attempts", () => {
    note_account_bound_start(user_id);
    at(6 * DAY);
    note_account_bound_start(user_id);
    at(8 * DAY);
    expect(is_account_bound_starting(user_id)).toBe(false);
  });

  it("keeps its start when storage is cleared in the same tab", () => {
    note_account_bound_start(user_id);
    at(5 * DAY);
    localStorage.clear();
    note_account_bound_start(user_id);
    expect(localStorage.getItem(ACCOUNT_BOUND_START_KEY_PREFIX + user_id)).toBe(
      String(START),
    );
    at(8 * DAY);
    expect(is_account_bound_starting(user_id)).toBe(false);
  });

  it("stays over when the clock is moved back", () => {
    note_account_bound_start(user_id);
    at(8 * DAY);
    expect(is_account_bound_starting(user_id)).toBe(false);
    at(1 * DAY);
    expect(is_account_bound_starting(user_id)).toBe(false);
    localStorage.clear();
    expect(is_account_bound_starting(user_id)).toBe(false);
  });

  it("allows a small clock correction and ends after a large one", () => {
    at(2 * DAY);
    note_account_bound_start(user_id);
    at(1 * DAY);
    expect(is_account_bound_starting(user_id)).toBe(true);
    at(-400 * DAY);
    expect(is_account_bound_starting(user_id)).toBe(false);
  });

  it("is over when the stored value cannot be read as a time", () => {
    localStorage.setItem(ACCOUNT_BOUND_START_KEY_PREFIX + user_id, "later");
    expect(is_account_bound_starting(user_id)).toBe(false);
  });

  it("is kept for each account", () => {
    note_account_bound_start(user_id);
    at(8 * DAY);
    expect(is_account_bound_starting(`${user_id}-second`)).toBe(true);
    expect(is_account_bound_starting(user_id)).toBe(false);
  });

  it("still ends when storage is not available", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("no storage");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("no storage");
    });

    expect(is_account_bound_starting(user_id)).toBe(true);
    at(8 * DAY);
    expect(is_account_bound_starting(user_id)).toBe(false);
  });
});
