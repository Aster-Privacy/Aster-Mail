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

import { de } from "./translations/de";

const SIGN_UP_KEYS = [
  "download_apps_sync_note",
  "custom_domain_later_note",
  "notifications_private_note",
  "recovery_codes_only_way",
  "onboarding_address_label",
  "username_taken_during_signup",
  "username_check_rate_limited",
] as const;

describe("German sign-up texts", () => {
  it.each(SIGN_UP_KEYS)("addresses the person formally in %s", (key) => {
    expect(de.auth[key]).toBeTruthy();
    expect(de.auth[key]).not.toMatch(/\b(du|dir|dich|dein\w*)\b/i);
  });
});
