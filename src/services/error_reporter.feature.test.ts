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
import { describe, it, expect } from "vitest";

import { feature_of_endpoint, http_error_code } from "./error_reporter";

describe("feature_of_endpoint", () => {
  it("keeps contact addresses out of the feature tag", () => {
    expect(
      feature_of_endpoint("/crypto/v1/ratchet/k1n9o8p5@example.org/history"),
    ).toBe("crypto_ratchet");
    expect(feature_of_endpoint("/crypto/v1/ratchet/alice/history")).toBe(
      "crypto_ratchet",
    );
    expect(
      feature_of_endpoint("/crypto/v1/keys/pgp/bob%40example.org?fresh=1"),
    ).toBe("crypto_keys");
    expect(
      http_error_code(
        feature_of_endpoint("/crypto/v1/ratchet/alice/history"),
        429,
      ),
    ).toBe("crypto_ratchet_http_429");
  });

  it("keeps the service and resource", () => {
    expect(feature_of_endpoint("/core/v1/auth/refresh")).toBe("core_auth");
    expect(feature_of_endpoint("/sync/v1")).toBe("sync");
  });
});
