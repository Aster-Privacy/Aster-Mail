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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const mocks = vi.hoisted(() => ({
  server_tags: [] as Array<Record<string, unknown>>,
  decrypts: 0,
  response: null as Promise<unknown> | null,
}));

function server_tag(name: string, index: number) {
  return {
    id: name,
    tag_token: name,
    encrypted_name: btoa(name),
    name_nonce: "AAAAAAAAAAAAAAAA",
    encrypted_color: btoa("#3b82f6"),
    color_nonce: "AAAAAAAAAAAAAAAA",
    sort_order: index,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  };
}

vi.mock("@/services/api/tags", () => ({
  list_tags: vi.fn(() => {
    mocks.response ??= Promise.resolve({
      data: {
        tags: mocks.server_tags.map((tag) => ({ ...tag })),
        total: mocks.server_tags.length,
      },
      error: null,
    });

    return mocks.response;
  }),
  create_tag: vi.fn(async (request: Record<string, unknown>) => {
    const id = String(request.tag_token);

    mocks.server_tags.push({
      ...request,
      id,
      encrypted_name: btoa("fresh"),
      encrypted_color: btoa("#10b981"),
      created_at: "2026-01-02T00:00:00Z",
      updated_at: "2026-01-02T00:00:00Z",
    });

    mocks.response = null;

    return { data: { id, tag_token: id, success: true }, error: null };
  }),
  update_tag: vi.fn(),
  delete_tag: vi.fn(),
  get_tag_counts: vi.fn(async () => ({ data: { counts: [] }, error: null })),
  add_tag_to_item: vi.fn(),
  remove_tag_from_item: vi.fn(),
  bulk_reorder_tags: vi.fn(),
  on_tag_assignments_changed: () => () => {},
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ identity_key: "identity" }),
  has_passphrase_in_memory: () => true,
  on_keys_ready: (callback: () => void) => {
    callback();

    return () => {};
  },
  on_vault_cleared: () => () => {},
}));

vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_account_context_with_fallback: async (
    _context: string,
    _key: CryptoKey,
    encrypted: Uint8Array,
  ) => {
    mocks.decrypts += 1;

    return encrypted;
  },
}));

vi.mock("@/contexts/auth_context", () => {
  const auth = { user: { id: "user-1" } };

  return { use_auth_safe: () => auth };
});

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n };
});

import { use_tags, clear_tags_cache } from "@/hooks/use_tags";
import { emit_tags_changed } from "@/hooks/mail_events";

const CONSUMERS = 6;
const EXISTING = 10;
const FIELDS = 2;

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

async function pass(ms: number): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms));
  });
}

describe("use_tags shared refresh", () => {
  let container: HTMLDivElement;
  let root: Root;
  let hooks: Array<ReturnType<typeof use_tags>>;
  let list_versions: Array<Set<unknown>>;

  function Consumer({ index }: { index: number }) {
    const tags = use_tags();

    hooks[index] = tags;
    (list_versions[index] ??= new Set()).add(tags.state.tags);

    return null;
  }

  beforeEach(async () => {
    clear_tags_cache();
    mocks.response = null;
    hooks = [];
    list_versions = [];
    mocks.server_tags = Array.from({ length: EXISTING }, (_, index) =>
      server_tag(`label-${index}`, index),
    );
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root.render(
        Array.from({ length: CONSUMERS }, (_, index) =>
          createElement(Consumer, { key: index, index }),
        ),
      );
    });
    await pass(20);
    mocks.decrypts = 0;
    list_versions = [];
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
  });

  it("decrypts the label list once after a label is created", async () => {
    await act(async () => {
      await hooks[0].create_new_tag("fresh", "#10b981");
    });
    await pass(400);

    expect(mocks.decrypts).toBeLessThanOrEqual((EXISTING + 1) * FIELDS);
    for (const hook of hooks) {
      expect(hook.state.tags.map((tag) => tag.name)).toContain("fresh");
      expect(hook.state.tags).toHaveLength(EXISTING + 1);
    }
  });

  it("keeps the same list when a refetch changes nothing", async () => {
    const before = hooks.map((hook) => hook.state.tags);

    mocks.response = null;
    act(() => emit_tags_changed());
    await pass(400);

    hooks.forEach((hook, index) => {
      expect(hook.state.tags).toBe(before[index]);
      expect(list_versions[index]?.size ?? 0).toBeLessThanOrEqual(1);
    });
  });

  it("publishes a renamed label to every list", async () => {
    mocks.server_tags[3] = {
      ...server_tag("label-3", 3),
      encrypted_name: btoa("renamed"),
      updated_at: "2026-01-03T00:00:00Z",
    };
    mocks.response = null;
    act(() => emit_tags_changed());
    await pass(400);

    for (const hook of hooks) {
      expect(hook.state.tags[3].name).toBe("renamed");
    }
  });
});
