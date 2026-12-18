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

import { sender_logo_auth_ok } from "./sender_logo_gate";

describe("sender_logo_auth_ok", () => {
  it("allows a brand logo for mail that passed authentication", () => {
    expect(
      sender_logo_auth_ok({
        is_spam: false,
        phishing_level: "safe",
        sender_aligned: true,
        spf_result: "pass",
        dkim_result: "pass",
        dmarc_result: "pass",
      }),
    ).toBe(true);
  });

  it("allows a brand logo when no result is known", () => {
    expect(sender_logo_auth_ok({})).toBe(true);
    expect(sender_logo_auth_ok(null)).toBe(true);
  });

  it("shows letters for spam and phishing", () => {
    expect(sender_logo_auth_ok({ is_spam: true })).toBe(false);
    expect(sender_logo_auth_ok({ phishing_level: "suspicious" })).toBe(false);
    expect(sender_logo_auth_ok({ phishing_level: "dangerous" })).toBe(false);
  });

  it("shows letters when the sender is not aligned with the signing domain", () => {
    expect(sender_logo_auth_ok({ sender_aligned: false })).toBe(false);
  });

  it("shows letters when the signature is invalid", () => {
    expect(sender_logo_auth_ok({ sender_verification: "invalid" })).toBe(false);
  });

  it("shows letters when authentication failed", () => {
    expect(sender_logo_auth_ok({ dmarc_result: "fail" })).toBe(false);
    expect(sender_logo_auth_ok({ dkim_result: "fail" })).toBe(false);
    expect(
      sender_logo_auth_ok({ spf_result: "hardfail", dmarc_result: "none" }),
    ).toBe(false);
  });

  it("keeps the logo when a forwarded copy failed SPF but passed DMARC", () => {
    expect(
      sender_logo_auth_ok({
        spf_result: "fail",
        dkim_result: "pass",
        dmarc_result: "pass",
      }),
    ).toBe(true);
  });
});
