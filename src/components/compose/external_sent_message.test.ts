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

import { external_sent_key } from "./external_sent_message";

import { en } from "@/lib/i18n/translations/en";

describe("external send confirmation", () => {
  it("says when the Sent copy could not be saved", () => {
    expect(
      external_sent_key({ notice: "sent_copy_missing" }, "common.email_sent"),
    ).toBe("common.sent_copy_missing");
    expect(en.common.sent_copy_missing).toBeTruthy();
  });

  it("keeps the usual confirmation otherwise", () => {
    expect(external_sent_key({}, "common.email_sent")).toBe(
      "common.email_sent",
    );
    expect(external_sent_key(undefined, "common.email_sent")).toBe(
      "common.email_sent",
    );
  });
});
