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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const order = vi.hoisted(() => ({
  steps: [] as string[],
  fail: false,
}));

const stable_t = vi.hoisted(() => (k: string) => k);

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: stable_t }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: {
      plan_code: "supernova",
      limits: {
        has_instant_alias_delete: { limit: 1, used: 0, remaining: 0 },
      },
    },
  }),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/hooks/mail_events", async (import_original) => {
  const actual = await import_original<typeof import("@/hooks/mail_events")>();

  return { ...actual, emit_aliases_changed: vi.fn() };
});

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  patch_cached_alias: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  get_derived_encryption_key: () => "key",
}));

vi.mock("@/services/crypto/own_address_release", () => ({
  begin_address_release: () => {
    order.steps.push("begin");

    return { marker: order.steps.length };
  },
  release_deleted_alias: async () => {
    order.steps.push("release");
  },
  release_deleted_domain: async () => {
    order.steps.push("release");
  },
  release_deleted_domain_address: async () => {
    order.steps.push("release");
  },
}));

const old_iso = "2025-01-01T00:00:00Z";

const domain = {
  id: "domain-1",
  domain_name: "example.com",
  status: "active",
  created_at: old_iso,
};

const request = vi.hoisted(() => async () => {
  order.steps.push("request");

  return order.fail ? { error: "unavailable" } : { data: { success: true } };
});

vi.mock("@/services/api/aliases", () => ({
  list_all_aliases: vi.fn(async () => ({
    aliases: [{ id: "alias-1" }],
    max_aliases: 3,
    error: null,
  })),
  decrypt_aliases: vi.fn(async () => [
    {
      id: "alias-1",
      local_part: "shop",
      domain: "astermail.org",
      full_address: "shop@astermail.org",
      alias_address_hash: "hash",
      is_enabled: true,
      is_random: false,
      created_at: old_iso,
      updated_at: old_iso,
    },
  ]),
  update_alias: vi.fn(),
  delete_alias: vi.fn(request),
  get_alias_counts: vi.fn(async () => ({ data: null })),
  set_short_aliases_allowed: vi.fn(),
  toggle_alias_pin: vi.fn(),
}));

vi.mock("@/services/api/domains", () => ({
  list_domains: vi.fn(async () => ({
    data: { domains: [domain], max_domains: 3 },
  })),
  delete_domain: vi.fn(request),
  get_dns_records: vi.fn(),
  list_domain_addresses: vi.fn(async () => ({
    data: { addresses: [{ id: "addr-1" }], total: 1 },
  })),
  delete_domain_address: vi.fn(request),
  decrypt_domain_addresses: vi.fn(async () => [
    {
      id: "addr-1",
      domain_id: "domain-1",
      local_part: "billing",
      is_enabled: true,
      is_primary: false,
      created_at: old_iso,
    },
  ]),
}));

import { use_aliases, clear_aliases_cache } from "./use_aliases";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type Hook = ReturnType<typeof use_aliases>;

describe("address release around delete requests", () => {
  let container: HTMLDivElement;
  let root: Root;
  let latest: Hook;

  const Harness = () => {
    latest = use_aliases();

    return null;
  };

  const flush = async () => {
    for (let i = 0; i < 5; i++) {
      await act(async () => {
        await Promise.resolve();
      });
    }
  };

  const delete_alias_row = async () => {
    await act(async () => {
      latest.handle_alias_delete("alias-1");
    });
    await act(async () => {
      await latest.confirm_alias_delete();
    });
  };

  const delete_domain_address_row = async () => {
    await act(async () => {
      latest.handle_domain_addr_delete("addr-1", "domain-1");
    });
    await act(async () => {
      await latest.confirm_domain_addr_delete();
    });
  };

  const delete_whole_domain = async () => {
    await act(async () => {
      latest.handle_domain_delete("domain-1");
    });
    await act(async () => {
      await latest.confirm_domain_delete();
    });
  };

  beforeEach(async () => {
    order.steps = [];
    order.fail = false;
    clear_aliases_cache();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root.render(<Harness />);
    });
    await flush();
    order.steps = [];
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it.each([
    ["an alias", delete_alias_row],
    ["a domain address", delete_domain_address_row],
    ["a whole domain", delete_whole_domain],
  ])("starts the release of %s before the request is sent", async (_, run) => {
    await run();

    expect(order.steps).toEqual(["begin", "request", "release"]);
  });

  it.each([
    ["an alias", delete_alias_row],
    ["a domain address", delete_domain_address_row],
    ["a whole domain", delete_whole_domain],
  ])("releases nothing when deleting %s fails", async (_, run) => {
    order.fail = true;

    await run();

    expect(order.steps).not.toContain("release");
  });
});
