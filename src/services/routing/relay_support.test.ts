//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { afterEach, describe, expect, it, vi } from "vitest";

import { is_cdn_relay_supported } from "./tor_transport";

describe("is_cdn_relay_supported", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(["aster.me", "mail.aster.me", "MAIL.ASTER.ME", "calendar.aster.me"])(
    "does not offer the relay on %s",
    (hostname) => {
      vi.stubGlobal("window", { location: { hostname } });

      expect(is_cdn_relay_supported()).toBe(false);
    },
  );

  it.each([
    "app.astermail.org",
    "mail.astermail.org",
    "tauri.localhost",
    "localhost",
    "notaster.me",
    "mail.aster.me.evil.example",
  ])("keeps offering the relay on %s", (hostname) => {
    vi.stubGlobal("window", { location: { hostname } });

    expect(is_cdn_relay_supported()).toBe(true);
  });
});
