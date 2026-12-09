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
import { describe, it, expect } from "vitest";

import {
  PASSWORD_MIN_LENGTH,
  get_new_password_error,
  validate_password_strength,
} from "./sanitize";

describe("get_new_password_error", () => {
  it("accepts a password that meets the sign-up rules", () => {
    expect(get_new_password_error("Mountain7river", "Mountain7river")).toBe(
      null,
    );
  });

  it("rejects a mismatched confirmation first", () => {
    expect(get_new_password_error("Mountain7river", "Mountain7rive")).toBe(
      "settings.passwords_do_not_match",
    );
  });

  it("rejects a password shorter than 12 characters", () => {
    expect(get_new_password_error("Hacker12345", "Hacker12345")).toBe(
      "auth.password_error_length_register",
    );
  });

  it("accepts a password of exactly 12 characters", () => {
    expect(get_new_password_error("Hacker123456", "Hacker123456")).toBe(null);
  });

  it("rejects a password with no uppercase letter", () => {
    expect(get_new_password_error("password1234", "password1234")).toBe(
      "auth.password_error_uppercase",
    );
  });

  it("rejects a password with no lowercase letter", () => {
    expect(get_new_password_error("PASSWORD1234", "PASSWORD1234")).toBe(
      "auth.password_error_lowercase",
    );
  });

  it("rejects a password with no number", () => {
    expect(get_new_password_error("Passwordssss", "Passwordssss")).toBe(
      "auth.password_error_number",
    );
  });

  it("rejects a password longer than 128 characters", () => {
    const long_password = "Aa1" + "x".repeat(126);

    expect(get_new_password_error(long_password, long_password)).toBe(
      "settings.password_max_length",
    );
  });

  it("matches the sign-up rules for every sample", () => {
    const samples = [
      "aaaaaaaa",
      "password1",
      "PASSWORD1",
      "Password",
      "Pass1",
      "Mountain7river",
      "Hacker12345",
      "Hacker123456",
      "password1234",
    ];

    for (const sample of samples) {
      const accepted_at_sign_up = validate_password_strength(
        sample,
        PASSWORD_MIN_LENGTH,
      ).valid;

      expect(get_new_password_error(sample, sample) === null).toBe(
        accepted_at_sign_up,
      );
    }
  });
});

describe("validate_password_strength default", () => {
  it("uses the sign-up minimum for forgot and reset password", () => {
    expect(PASSWORD_MIN_LENGTH).toBe(12);
    expect(validate_password_strength("Hacker12345")).toEqual({
      valid: false,
      errors: ["length"],
    });
    expect(validate_password_strength("Hacker123456").valid).toBe(true);
  });
});
