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
import { describe, it, expect } from "vitest";

import {
  classify_rotation_failure,
  rotation_failure_i18n_key,
} from "./rotation_failure";

describe("classify_rotation_failure", () => {
  it("reports a plan restriction", () => {
    expect(classify_rotation_failure("PLAN_LIMIT_EXCEEDED", 403)).toBe(
      "plan_required",
    );
  });

  it("reports keys the server rejected", () => {
    expect(classify_rotation_failure("VALIDATION_ERROR", 400)).toBe(
      "keys_rejected",
    );
  });

  it("reports an unreachable server", () => {
    expect(classify_rotation_failure(undefined, 502)).toBe("server_unavailable");
    expect(classify_rotation_failure(undefined, 0)).toBe("server_unavailable");
  });

  it("reports local key generation failures", () => {
    expect(classify_rotation_failure("RATCHET_KEYS_FAILED", undefined)).toBe(
      "key_generation_failed",
    );
  });

  it("reports an identity key the server no longer accepts", () => {
    const reason = classify_rotation_failure("STALE_KEY_VAULT", 409);

    expect(reason).toBe("identity_out_of_date");
    expect(rotation_failure_i18n_key(reason)).toBe(
      "common.rotation_identity_out_of_date",
    );
  });

  it("falls back to the generic message for unknown failures", () => {
    const reason = classify_rotation_failure(undefined, undefined);

    expect(reason).toBeNull();
    expect(rotation_failure_i18n_key(reason)).toBeNull();
  });

  it("maps each reason to a common translation key", () => {
    expect(rotation_failure_i18n_key("plan_required")).toBe(
      "common.rotation_plan_required",
    );
    expect(rotation_failure_i18n_key("keys_rejected")).toBe(
      "common.rotation_keys_rejected",
    );
  });
});
