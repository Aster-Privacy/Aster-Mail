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
import { describe, it, expect, vi } from "vitest";

vi.mock("@/services/api/base_url", () => ({
  get_api_base_url: () => "https://app.astermail.org/api",
}));

import { feature_of_endpoint } from "./error_reporter";

describe("feature_of_endpoint", () => {
  it("stops before a recipient name in the path", () => {
    expect(
      feature_of_endpoint(
        "/crypto/v1/ratchet/prekey-bundle/alice?email=alice%40example.com",
      ),
    ).toBe("crypto_ratchet");
    expect(
      feature_of_endpoint("/crypto/v1/ratchet/prekey-bundle/alice/history"),
    ).toBe("crypto_ratchet");
    expect(feature_of_endpoint("/crypto/v1/ratchet/identity/alice")).toBe(
      "crypto_ratchet_identity",
    );
  });

  it("stops at an id segment", () => {
    expect(
      feature_of_endpoint(
        "/addresses/v1/domains/0b6f3c1e-1111-4a2b-9c3d-123456789abc/verify",
      ),
    ).toBe("addresses_domains");
    expect(feature_of_endpoint("/mail/v1/messages/threads")).toBe(
      "mail_messages_threads",
    );
  });
});
