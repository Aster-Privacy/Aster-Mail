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
import type { MemberConsentRequest } from "@/services/api/family_org";

import { describe, expect, it } from "vitest";

import { consent_payload_hash, jsonb_text } from "./consent_payload_hash";

const DATABASE_HASH =
  "ebb37b1052e8c64ed5f51b47ea077ffd25609381a69ef849f390403c22eaea0c";

const request: MemberConsentRequest = {
  id: "request-1",
  kind: "security_policy",
  description: 'Line "one"\n\ttab \\ / café \u0001 \u007f 😀',
  admin_username: "sam",
  responded: false,
  accepted: null,
  created_at: "2026-12-20T00:00:00Z",
  payload: { require_2fa: true, zz: [], e: {}, é: [1, -2, 0.5, "a"] },
  change: {
    old: {
      require_2fa: false,
      max_sessions_per_member: null,
      require_2fa_grace_days: 7,
      allow_imap_smtp: true,
    },
    new: {
      require_2fa: true,
      max_sessions_per_member: 3,
      require_2fa_grace_days: 14,
      allow_imap_smtp: true,
    },
  },
};

describe("the hash of a consent request", () => {
  it("matches the hash the database stores", () => {
    expect(consent_payload_hash(request)).toBe(DATABASE_HASH);
  });

  it("differs when anything in the request differs", () => {
    expect(
      consent_payload_hash({ ...request, description: "Other" }),
    ).not.toBe(DATABASE_HASH);
    expect(consent_payload_hash({ ...request, change: null })).not.toBe(
      DATABASE_HASH,
    );
  });

  it("orders keys by length and then by bytes", () => {
    expect(jsonb_text({ bb: 1, a: 2, ab: 3 })).toBe(
      '{"a": 2, "ab": 3, "bb": 1}',
    );
  });

  it.each([undefined, null, [1], "text"])(
    "has no hash for a payload of %j",
    (payload) => {
      expect(consent_payload_hash({ ...request, payload })).toBeNull();
    },
  );
});
