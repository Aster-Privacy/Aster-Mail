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

const mocks = vi.hoisted(() => ({
  find_missing: vi.fn(),
  recall: vi.fn(),
  clear: vi.fn(),
}));

vi.mock("./draft_options_record", () => ({
  find_missing_draft_options: mocks.find_missing,
  recall_draft_options: mocks.recall,
  clear_draft_options: mocks.clear,
}));

import {
  clear_confirmed_entries,
  confirm_missing_draft_options,
  is_same_draft_content,
  needs_draft_options_check,
  set_draft_options_prompt_handler,
} from "./draft_options_consent";

const NONE = { expiry: false, password: false };
const BOTH = { expiry: true, password: true };
const PASSWORD_ONLY = { expiry: false, password: true };
const send = {
  draft_id: "d1",
  expires_at: null,
  expiry_password: null,
  owner: "account-a",
};
const prompt = vi.fn();

beforeEach(() => {
  mocks.find_missing.mockReset();
  mocks.find_missing.mockResolvedValue(BOTH);
  mocks.recall.mockReset();
  mocks.recall.mockReturnValue({ missing: NONE, is_complete: false });
  mocks.clear.mockReset();
  prompt.mockReset();
  prompt.mockResolvedValue(true);
  set_draft_options_prompt_handler(prompt);
});

afterEach(() => {
  set_draft_options_prompt_handler(null);
  vi.useRealTimers();
});

describe("sending a draft with recorded options", () => {
  it("does not ask when nothing is missing", async () => {
    mocks.find_missing.mockResolvedValue(NONE);

    expect(await confirm_missing_draft_options(send)).toBe(true);
    expect(prompt).not.toHaveBeenCalled();
    expect(mocks.clear).not.toHaveBeenCalled();
  });

  it("keeps the record and reports the answer once the person agrees", async () => {
    const on_agreed = vi.fn();

    expect(await confirm_missing_draft_options({ ...send, on_agreed })).toBe(
      true,
    );
    expect(prompt).toHaveBeenCalledWith(BOTH);
    expect(on_agreed).toHaveBeenCalledWith(BOTH);
    expect(mocks.clear).not.toHaveBeenCalled();
  });

  it("keeps the record when the person cancels", async () => {
    prompt.mockResolvedValue(false);

    expect(await confirm_missing_draft_options(send)).toBe(false);
    expect(mocks.clear).not.toHaveBeenCalled();
  });

  it("asks only about options this window did not know", async () => {
    const on_agreed = vi.fn();

    await confirm_missing_draft_options({
      ...send,
      known: { expiry: true, password: false },
      on_agreed,
    });

    expect(prompt).toHaveBeenCalledWith(PASSWORD_ONLY);
    expect(on_agreed).toHaveBeenCalledWith(PASSWORD_ONLY);
  });

  it("does not send when it cannot ask", async () => {
    set_draft_options_prompt_handler(null);

    expect(await confirm_missing_draft_options(send)).toBe(false);
  });

  it("goes by the finished lookup, not by what was missing at open", async () => {
    mocks.find_missing.mockResolvedValue(NONE);
    mocks.recall.mockReturnValue({ missing: BOTH, is_complete: false });

    expect(await confirm_missing_draft_options(send)).toBe(true);
    expect(prompt).not.toHaveBeenCalled();
  });

  describe.each([
    ["fails", () => Promise.resolve(null)],
    ["does not answer", () => new Promise(() => undefined)],
  ])("when the lookup %s", (_label, lookup) => {
    async function confirm(known = NONE) {
      vi.useFakeTimers();
      mocks.find_missing.mockImplementation(lookup);
      const result = confirm_missing_draft_options({ ...send, known });

      await vi.advanceTimersByTimeAsync(1500);

      return result;
    }

    it("sends an ordinary draft without asking", async () => {
      expect(await confirm()).toBe(true);
      expect(prompt).not.toHaveBeenCalled();
    });

    it("asks when something was missing at open", async () => {
      mocks.recall.mockReturnValue({
        missing: PASSWORD_ONLY,
        is_complete: false,
      });
      prompt.mockResolvedValue(false);

      expect(await confirm()).toBe(false);
      expect(prompt).toHaveBeenCalledWith(PASSWORD_ONLY);
      expect(mocks.recall).toHaveBeenCalledWith(
        "d1",
        { expires_at: null, expiry_password: null },
        "account-a",
      );
    });

    it("does not ask about options this window knew", async () => {
      mocks.recall.mockReturnValue({
        missing: PASSWORD_ONLY,
        is_complete: false,
      });

      expect(await confirm(PASSWORD_ONLY)).toBe(true);
      expect(prompt).not.toHaveBeenCalled();
    });
  });
});

describe("whether a send has to wait for the lookup", () => {
  it.each([
    ["nothing is missing", NONE, true, NONE, false],
    ["the session has no full answer", NONE, false, NONE, true],
    ["something is missing", PASSWORD_ONLY, true, NONE, true],
    ["this window knew what is missing", PASSWORD_ONLY, true, BOTH, false],
  ])("when %s", (_label, missing, is_complete, known, expected) => {
    mocks.recall.mockReturnValue({ missing, is_complete });

    expect(needs_draft_options_check({ ...send, known })).toBe(expected);
  });

  it("reports the lookup as finished before it asks", async () => {
    const steps: string[] = [];

    prompt.mockImplementation(async () => {
      steps.push("prompt");

      return true;
    });
    await confirm_missing_draft_options({
      ...send,
      on_checking: (is_checking) => steps.push(`checking ${is_checking}`),
    });

    expect(steps).toEqual(["checking true", "checking false", "prompt"]);
  });

  it("reports the lookup as finished when it never answers", async () => {
    vi.useFakeTimers();
    mocks.find_missing.mockReturnValue(new Promise(() => undefined));
    const on_checking = vi.fn();
    const result = confirm_missing_draft_options({ ...send, on_checking });

    await vi.advanceTimersByTimeAsync(1500);
    await result;

    expect(on_checking.mock.calls).toEqual([[true], [false]]);
  });
});

it("compares draft content item by item", () => {
  const files: unknown[] = [];

  expect(is_same_draft_content(["a", files], ["a", files])).toBe(true);
  expect(is_same_draft_content(["a", files], ["a", []])).toBe(false);
  expect(is_same_draft_content(["a"], ["b"])).toBe(false);
  expect(is_same_draft_content(["a"], ["a", undefined])).toBe(false);
});

describe("sending a draft with unresolved options", () => {
  const EXPIRY_ONLY = { expiry: true, password: false };

  beforeEach(() => {
    mocks.find_missing.mockResolvedValue(NONE);
    mocks.recall.mockReturnValue({ missing: NONE, is_complete: true });
  });

  it.each([
    ["expiry_unusable", EXPIRY_ONLY],
    ["password_missing", PASSWORD_ONLY],
    ["options_unavailable", BOTH],
    ["newer_entry", BOTH],
  ])("asks about %s although nothing is recorded", async (entry, kinds) => {
    const held = { ...send, unresolved: [entry] };

    prompt.mockResolvedValue(false);

    expect(needs_draft_options_check(held)).toBe(true);
    expect(await confirm_missing_draft_options(held)).toBe(false);
    expect(prompt).toHaveBeenCalledWith(kinds);
  });

  it("asks although the window knew of the option", async () => {
    await confirm_missing_draft_options({
      ...send,
      known: BOTH,
      unresolved: ["password_missing"],
    });

    expect(prompt).toHaveBeenCalledWith(PASSWORD_ONLY);
  });

  it("asks without a lookup when the draft was never saved", async () => {
    expect(
      await confirm_missing_draft_options({
        ...send,
        draft_id: "",
        unresolved: ["options_unavailable"],
      }),
    ).toBe(true);
    expect(mocks.find_missing).not.toHaveBeenCalled();
    expect(prompt).toHaveBeenCalledWith(BOTH);
  });

  it.each([
    ["alone", ["attachments_missing"], { ...NONE, attachments: true }],
    [
      "with a missing password",
      ["attachments_missing", "password_missing"],
      { ...PASSWORD_ONLY, attachments: true },
    ],
  ])("asks once about missing files %s", async (_label, unresolved, asked) => {
    const held = { ...send, known: BOTH, unresolved };

    prompt.mockResolvedValue(false);

    expect(needs_draft_options_check(held)).toBe(true);
    expect(await confirm_missing_draft_options(held)).toBe(false);
    expect(prompt.mock.calls).toEqual([[asked]]);

    prompt.mockResolvedValue(true);

    expect(await confirm_missing_draft_options(held)).toBe(true);
  });

  it("passes the missing files on to the question", async () => {
    const missing_files = { names: ["report.pdf"], count: 1 };

    prompt.mockResolvedValue(true);
    await confirm_missing_draft_options({
      ...send,
      known: BOTH,
      unresolved: ["attachments_missing"],
      missing_files,
    });

    expect(prompt.mock.calls).toEqual([
      [{ ...NONE, attachments: true, missing_files }],
    ]);
  });

  it("clears missing files only when the question named them", () => {
    const clear = vi.fn();

    clear_confirmed_entries({ ...send, unresolved: ["newer_entry"] }, clear);
    expect(clear.mock.calls).toEqual([[]]);

    clear.mockClear();
    clear_confirmed_entries(
      { ...send, unresolved: ["attachments_missing"] },
      clear,
    );
    expect(clear.mock.calls).toEqual([[], ["attachments_missing"]]);
  });

  it("does not hold an empty list", () => {
    expect(needs_draft_options_check({ ...send, unresolved: [] })).toBe(false);
  });
});
