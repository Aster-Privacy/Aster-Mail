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
import { describe, expect, it } from "vitest";

import {
  CANCEL_REASONS,
  clamp_cancel_reason_text,
  MAX_CANCEL_REASON_TEXT,
} from "./cancel_reason_step";

import { en } from "@/lib/i18n/translations/en";

describe("cancel reason placeholders", () => {
  it("gives every reason its own prompt", () => {
    const prompts = CANCEL_REASONS.map((reason) => {
      const key = `cancel_reason_placeholder_${reason}` as const;
      const prompt = en.settings[key];

      expect(prompt, `missing placeholder for ${reason}`).toBeTruthy();

      return prompt;
    });

    expect(new Set(prompts).size).toBe(CANCEL_REASONS.length);
  });
});

describe("clamp_cancel_reason_text", () => {
  it("caps the answer at the length the server accepts", () => {
    expect(clamp_cancel_reason_text("x".repeat(5000))).toHaveLength(
      MAX_CANCEL_REASON_TEXT,
    );
  });
});

const locale_modules = import.meta.glob<Record<string, unknown>>(
  "../../../lib/i18n/translations/*.ts",
  { eager: true },
);

const locale_settings = Object.entries(locale_modules)
  .filter(([path]) => !path.endsWith("/index.ts"))
  .map(([path, mod]) => {
    const table = Object.values(mod).find(
      (value) =>
        typeof value === "object" && value !== null && "settings" in value,
    ) as { settings: Record<string, string> };

    return [path, table.settings] as const;
  });

describe("cancel reasons in every language", () => {
  it("loads every language file", () => {
    expect(locale_settings.length).toBeGreaterThanOrEqual(17);
  });

  it("labels and prompts every reason in every language", () => {
    for (const [path, settings] of locale_settings) {
      for (const reason of CANCEL_REASONS) {
        expect(
          settings[`cancel_reason_${reason}`],
          `${path} ${reason}`,
        ).toBeTruthy();
        expect(
          settings[`cancel_reason_placeholder_${reason}`],
          `${path} placeholder ${reason}`,
        ).toBeTruthy();
      }
    }
  });

  it("names the catch-all choice as another reason, not something else", () => {
    expect(en.settings.cancel_reason_other).toBe("Another reason");
    expect(CANCEL_REASONS[CANCEL_REASONS.length - 1]).toBe("other");
  });

  it("offers the specific reasons people wrote in", () => {
    expect(CANCEL_REASONS).toEqual(
      expect.arrayContaining([
        "delivery_problems",
        "payment_issue",
        "no_auto_renew",
        "duplicate_account",
      ]),
    );
    expect(new Set(CANCEL_REASONS).size).toBe(CANCEL_REASONS.length);
  });
});
