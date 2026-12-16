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
import type { DecryptedFolder } from "@/hooks/use_folders";
import type { TranslationKey } from "@/lib/i18n/types";

import { describe, expect, it } from "vitest";

import {
  summarize_action,
  summarize_actions,
  summarize_condition,
  summarize_conditions,
  type RuleSummaryContext,
} from "@/components/mail_rules/rule_summary";
import { en_translate } from "@/tests/en_translate";

const receipts: DecryptedFolder = {
  id: "t_receipts",
  folder_token: "t_receipts",
  name: "Receipts",
  is_system: false,
  is_locked: false,
  folder_type: "folder",
  is_password_protected: false,
  password_set: false,
  sort_order: 0,
  created_at: "",
  updated_at: "",
};

const ctx: RuleSummaryContext = {
  t: (key: TranslationKey, params?: Record<string, string | number>) =>
    en_translate(key, params),
  folders: [receipts],
  tags: [
    { tag_token: "tag_work", name: "Work" },
    { tag_token: "tag_home", name: "Home" },
  ],
};

describe("summarize_conditions", () => {
  it("joins all-of conditions with and", () => {
    expect(
      summarize_conditions(
        [
          { type: "from", operator: "contains", value: "news@shop.example" },
          { type: "subject", operator: "contains", value: "sale" },
        ],
        "all",
        ctx,
      ),
    ).toBe('From contains "news@shop.example" and Subject contains "sale"');
  });

  it("joins any-of conditions with or", () => {
    expect(
      summarize_conditions(
        [
          { type: "from", operator: "contains", value: "a" },
          { type: "has_attachment", value: true },
        ],
        "any",
        ctx,
      ),
    ).toBe('From contains "a" or Has attachment');
  });

  it("wraps nested groups and negations", () => {
    expect(
      summarize_conditions(
        [
          {
            type: "or",
            conditions: [
              { type: "subject", operator: "contains", value: "x" },
              { type: "subject", operator: "contains", value: "y" },
            ],
          },
          {
            type: "not",
            condition: { type: "from", operator: "contains", value: "boss" },
          },
        ],
        "all",
        ctx,
      ),
    ).toBe(
      '(Subject contains "x" or Subject contains "y") and not From contains "boss"',
    );
  });

  it("says when there are no conditions", () => {
    expect(summarize_conditions([], "all", ctx)).toBe("No conditions");
  });

  it("marks an empty value instead of printing empty quotes", () => {
    expect(
      summarize_condition(
        { type: "subject", operator: "contains", value: "  " },
        ctx,
      ),
    ).toBe("Subject contains (no value)");
  });

  it("states a false yes-or-no field", () => {
    expect(
      summarize_condition({ type: "has_attachment", value: false }, ctx),
    ).toBe("Has attachment: no");
  });

  it("uses the singular for one day", () => {
    expect(
      summarize_condition(
        { type: "date_received", operator: "older_than_days", value: 1 },
        ctx,
      ),
    ).toBe("Older than 1 day");
    expect(
      summarize_condition(
        { type: "date_received", operator: "newer_than_days", value: 7 },
        ctx,
      ),
    ).toBe("Received in the last 7 days");
  });
});

describe("summarize_actions", () => {
  it("names the target folder and labels", () => {
    expect(
      summarize_actions(
        [
          { type: "move_to", folder_token: "t_receipts" },
          { type: "apply_labels", label_tokens: ["tag_work", "tag_home"] },
          { type: "mark_as", state: "read" },
        ],
        ctx,
      ),
    ).toBe("Move to Receipts, Add labels Work, Home, Mark as read");
  });

  it("marks a missing folder", () => {
    expect(
      summarize_action({ type: "move_to", folder_token: "t_gone" }, ctx),
    ).toBe("Move to (no value)");
  });

  it("says when there are no actions", () => {
    expect(summarize_actions([], ctx)).toBe("No actions");
  });

  it("shows the forward address", () => {
    expect(
      summarize_action({ type: "forward", to: " me@example.com " }, ctx),
    ).toBe("Forward to me@example.com");
  });
});
