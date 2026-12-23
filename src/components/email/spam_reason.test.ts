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
import { describe, expect, it } from "vitest";

import { spam_reason_key } from "./spam_reason";

function placed(value: string) {
  return [
    { name: "X-Aster-Spam", value },
    { name: "Subject", value: "Hello" },
  ];
}

const fields = (reason: string) => `; score=1; threshold=1; reason=${reason}`;

describe("spam_reason_key", () => {
  it.each([
    [`Yes${fields("sender-marked-spam")}`, "mail.spam_tip_sender"],
    [`Yes${fields("rule")}`, "mail.spam_tip_rule"],
    [`Yes${fields("score")}`, "mail.spam_tip_filter"],
    [`No${fields("score")}`, "mail.spam_tip_moved"],
    [`No${fields("allowed-sender")}`, "mail.spam_tip_moved"],
    [`No${fields("filter-off")}`, "mail.spam_tip_moved"],
    [`Yes${fields("something-new")}`, "mail.spam_tip_general"],
    ["Yes", "mail.spam_tip_general"],
    ["", "mail.spam_tip_general"],
  ])("maps %s to %s", (value, key) => {
    expect(spam_reason_key(placed(value), "pass")).toBe(key);
  });

  it("mentions the sender checks only when they failed", () => {
    const headers = placed(`Yes${fields("score")}`);

    expect(spam_reason_key(headers, "fail")).toBe(
      "mail.spam_tip_filter_unconfirmed",
    );
    for (const result of ["none", "temperror", "missing", undefined, null]) {
      expect(spam_reason_key(headers, result)).toBe("mail.spam_tip_filter");
    }
  });

  it("stays general without a reason it can rely on", () => {
    expect(spam_reason_key(undefined)).toBe("mail.spam_tip_general");
    expect(spam_reason_key([])).toBe("mail.spam_tip_general");
    expect(
      spam_reason_key([
        { name: "Received", value: "from a by b" },
        ...placed(`Yes${fields("rule")}`),
      ]),
    ).toBe("mail.spam_tip_general");
  });
});
