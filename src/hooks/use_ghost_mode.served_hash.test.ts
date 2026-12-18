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
import { describe, it, expect, vi } from "vitest";

vi.mock("@/services/api/ghost_aliases", () => ({
  generate_ghost_local_part: vi.fn(() => "quiet.fern"),
  create_ghost_alias: vi.fn(),
  lookup_ghost_for_thread: vi.fn(async () => ({ data: null })),
  decrypt_ghost_alias: vi.fn(),
  list_ghost_aliases: vi.fn(async () => ({ data: { aliases: [] } })),
  decrypt_ghost_aliases: vi.fn(async () => []),
  extend_ghost_alias: vi.fn(),
  GHOST_DOMAIN: "ghost.test",
}));

vi.mock("@/services/api/aliases", () => ({
  compute_alias_hash: vi.fn(async (l: string, d: string) => `H:${l}@${d}`),
}));

vi.mock("@/stores/ghost_alias_store", () => ({
  register_ghost_email: vi.fn(),
  get_ghost_sender: vi.fn(() => null),
}));

vi.mock("@/services/api/csrf", () => ({ has_csrf_token: vi.fn(() => true) }));

vi.mock("@/services/api/client", () => ({
  api_client: { refresh_session: vi.fn(async () => {}) },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
  request_creation_token: vi.fn(),
}));

import { build_ghost_sender, served_ghost_hash } from "./use_ghost_mode";

describe("ghost sender hashes", () => {
  it("keeps a served hash for a sender built from a listed ghost alias", async () => {
    const sender = await build_ghost_sender(
      "one",
      "quiet.fern@ghost.test",
      "quiet.fern",
      "ghost.test",
      "served-hash",
    );

    expect(served_ghost_hash(sender)).toBe("served-hash");
  });

  it("keeps no served hash for a sender whose hash was computed locally", async () => {
    const sender = await build_ghost_sender(
      "two",
      "quiet.fern@ghost.test",
      "quiet.fern",
    );

    expect(sender.address_hash).toBe("H:quiet.fern@ghost.test");
    expect(served_ghost_hash(sender)).toBeUndefined();
  });

  it("reports no served hash without a sender", () => {
    expect(served_ghost_hash(null)).toBeUndefined();
    expect(served_ghost_hash(undefined)).toBeUndefined();
  });
});
