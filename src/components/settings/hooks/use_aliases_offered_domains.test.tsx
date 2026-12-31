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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const server = vi.hoisted(() => ({
  counts: null as Record<string, unknown> | null,
}));

const stable_t = vi.hoisted(() => (k: string) => k);

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: stable_t }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: { plan_code: "supernova", limits: {} },
  }),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  patch_cached_alias: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  get_derived_encryption_key: () => "key",
}));

vi.mock("@/services/api/aliases", () => ({
  list_all_aliases: vi.fn(async () => ({
    aliases: [],
    max_aliases: 3,
    error: null,
  })),
  decrypt_aliases: vi.fn(async () => []),
  update_alias: vi.fn(),
  delete_alias: vi.fn(),
  get_alias_counts: vi.fn(async () => ({ data: server.counts })),
  set_short_aliases_allowed: vi.fn(),
  toggle_alias_pin: vi.fn(),
}));

vi.mock("@/services/api/domains", () => ({
  list_domains: vi.fn(async () => ({ data: { domains: [], max_domains: 3 } })),
  delete_domain: vi.fn(),
  get_dns_records: vi.fn(),
  list_domain_addresses: vi.fn(async () => ({
    data: { addresses: [], total: 0 },
  })),
  delete_domain_address: vi.fn(),
  decrypt_domain_addresses: vi.fn(async () => []),
}));

import { clear_aliases_cache, use_aliases } from "./use_aliases";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("alias domains offered by the server", () => {
  let container: HTMLDivElement;
  let root: Root;
  let latest: ReturnType<typeof use_aliases>;

  const Harness = () => {
    latest = use_aliases();

    return null;
  };

  const mount = async () => {
    root = createRoot(container);
    await act(async () => {
      root.render(<Harness />);
    });
    for (let i = 0; i < 8; i++) {
      await act(async () => {
        await Promise.resolve();
      });
    }
  };

  const counts = (offered_domains?: string[]) => ({
    count: 0,
    max: 3,
    can_create: true,
    ...(offered_domains ? { offered_domains } : {}),
  });

  beforeEach(() => {
    clear_aliases_cache();
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    clear_aliases_cache();
  });

  it("lists a new domain first when the server offers it", async () => {
    server.counts = counts(["astermail.org", "aster.cx", "aster.me"]);
    await mount();

    expect(latest.available_domains_for_aliases[0]).toBe("aster.me");
    expect(latest.available_domains_for_aliases).toContain("astermail.org");
    expect(latest.available_domains_for_aliases).toContain("aster.cx");
  });

  it("keeps the new domain after the page is opened again", async () => {
    server.counts = counts(["astermail.org", "aster.cx", "aster.me"]);
    await mount();
    act(() => root.unmount());
    server.counts = null;
    await mount();

    expect(latest.available_domains_for_aliases[0]).toBe("aster.me");
  });

  it("hides a standard domain that the server leaves out", async () => {
    server.counts = counts(["astermail.org", "aster.me"]);
    await mount();

    expect(latest.available_domains_for_aliases).toContain("astermail.org");
    expect(latest.available_domains_for_aliases).not.toContain("aster.cx");
  });

  it("keeps the current domains when the server sends no list", async () => {
    server.counts = counts();
    await mount();

    expect(latest.available_domains_for_aliases).toContain("astermail.org");
    expect(latest.available_domains_for_aliases).toContain("aster.cx");
    expect(latest.available_domains_for_aliases).not.toContain("aster.me");
  });
});
