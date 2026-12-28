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
import { beforeEach, describe, expect, it, vi } from "vitest";

const lookup = vi.hoisted(() => vi.fn());

vi.mock("@/services/api/keys", async (original) => ({
  ...(await original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: lookup,
}));
vi.mock("@/services/crypto/hosted_contact_route", () => ({
  forget_external_route: async () => {},
  is_external_route_blocked: async () => false,
}));

import {
  classify_recipients,
  clear_recipient_classification_cache,
} from "@/services/recipient_classification";

describe("the server says an Aster address is not on Aster", () => {
  beforeEach(() => {
    clear_recipient_classification_cache();
    lookup.mockReset();
    lookup.mockResolvedValue({ data: { internal: false } });
  });

  it.each(["astermail.org", "aster.cx", "aster.me"])(
    "still treats %s as internal",
    async (domain) => {
      const address = `person@${domain}`;
      const result = await classify_recipients([address]);

      expect(result.get(address)).toBe("internal");
      expect(lookup).not.toHaveBeenCalled();
    },
  );
});
