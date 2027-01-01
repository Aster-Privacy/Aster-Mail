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

import { recovery_error_message } from "./recovery_error";

const t = (key: string) => key;

describe("recovery_error_message", () => {
  it("tells the user the backup is older than the account keys", () => {
    expect(
      recovery_error_message(
        {
          error: "conflict",
          status: 409,
          server_code: "RECOVERY_VAULT_DOWNGRADE",
        } as never,
        t as never,
      ),
    ).toBe("auth.recovery_backup_older");
  });

  it.each(["NETWORK_ERROR", "TIMEOUT_ERROR"])(
    "asks to check the connection on %s",
    (code) => {
      expect(
        recovery_error_message({ error: "offline", code } as never, t as never),
      ).toBe("errors.network");
    },
  );

  it("keeps the general message for an unknown refusal", () => {
    expect(
      recovery_error_message(
        { error: "conflict", status: 409, server_code: "SOMETHING_ELSE" } as never,
        t as never,
      ),
    ).toBe("auth.recovery_failed");
  });
});
