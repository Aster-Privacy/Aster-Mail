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

import { viewer_error_code } from "./error_code";
import { en } from "@/lib/i18n/translations/en";

const messages = {
  locked_folder_message: "locked",
  unavailable_message: "unavailable",
  missing_data_message: "missing",
};

const code_for = (
  error: string | null,
  decrypt_failed = false,
  payload_unavailable = false,
) =>
  viewer_error_code({
    ...messages,
    error,
    decrypt_failed,
    payload_unavailable,
  });

describe("viewer error screen", () => {
  it("gives each failure its own code", () => {
    expect(code_for(null)).toBe("E101");
    expect(code_for("other", true)).toBe("E102");
    expect(code_for("other", false, true)).toBe("E103");
    expect(code_for("unavailable")).toBe("E103");
    expect(code_for("locked")).toBe("E104");
    expect(code_for("missing")).toBe("E105");
  });

  it("states a load failure in one sentence", () => {
    expect(en.common.failed_to_load_email).toBe("This email didn't load.");
  });
});
