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
import type { Action } from "@/services/api/mail_rules";

import { describe, expect, it } from "vitest";
import {
  ArrowUturnRightIcon,
  BellSlashIcon,
  BoltIcon,
  FolderIcon,
  StarIcon,
  TagIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";

import { action_icon, rule_icon, rule_icon_mirrors } from "./action_icon";

import {
  MarkReadIcon,
  MarkUnreadIcon,
} from "@/components/email/read_state_icons";

const unknown_action = { type: "from_a_newer_version" } as unknown as Action;

describe("rule_icon", () => {
  it.each<[string, Action, unknown]>([
    ["star", { type: "star" } as Action, StarIcon],
    ["delete", { type: "delete" } as Action, TrashIcon],
    ["move_to", { type: "move_to" } as Action, FolderIcon],
    ["apply_labels", { type: "apply_labels" } as Action, TagIcon],
    ["forward", { type: "forward" } as Action, ArrowUturnRightIcon],
    ["mark read", { type: "mark_as", state: "read" }, MarkReadIcon],
    ["mark unread", { type: "mark_as", state: "unread" }, MarkUnreadIcon],
    ["mute", { type: "notify", enabled: false } as Action, BellSlashIcon],
  ])("shows the %s action", (_, action, icon) => {
    expect(rule_icon([action])).toBe(icon);
  });

  it("follows the first action", () => {
    expect(
      rule_icon([{ type: "delete" } as Action, { type: "star" } as Action]),
    ).toBe(TrashIcon);
  });

  it("falls back to the general rule icon", () => {
    expect(rule_icon([])).toBe(BoltIcon);
    expect(rule_icon([unknown_action])).toBe(BoltIcon);
  });

  it("keeps the chip fallback", () => {
    expect(action_icon(unknown_action)).toBe(TagIcon);
  });
});

describe("rule_icon_mirrors", () => {
  it("mirrors only the icons that point outward", () => {
    expect(rule_icon_mirrors([{ type: "skip_inbox", value: true }])).toBe(true);
    expect(rule_icon_mirrors([{ type: "forward", to: "a@example.com" }])).toBe(
      true,
    );
    expect(rule_icon_mirrors([{ type: "star", value: true }])).toBe(false);
    expect(rule_icon_mirrors([])).toBe(false);
  });
});
