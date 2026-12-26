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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const store = vi.hoisted(() => ({
  preferred: null as string | null,
  sender_listeners: new Set<(id: string | null) => void>(),
  alias_listeners: new Set<() => void>(),
  aliases: [
    { id: "domain-a1", domain: "example.org", full_address: "me@example.org" },
    { id: "domain-a2", domain: "example.net", full_address: "hi@example.net" },
    { id: "alias-3", domain: "aster.cx", full_address: "shop@aster.cx" },
  ],
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_alias_hash_by_address: (address: string) =>
    ["@example.org", "@example.net", "@aster.me"].some((domain) =>
      address.endsWith(domain),
    )
      ? "hash"
      : null,
  get_cached_aliases: () => store.aliases,
  resolve_alias_delivery: () => null,
  subscribe_aliases: (cb: () => void) => {
    store.alias_listeners.add(cb);

    return () => store.alias_listeners.delete(cb);
  },
}));

vi.mock("@/lib/preferred_sender", async (import_original) => ({
  ...(await import_original<typeof import("@/lib/preferred_sender")>()),
  get_preferred_sender_id: () => store.preferred,
  subscribe_preferred_sender: (cb: (id: string | null) => void) => {
    store.sender_listeners.add(cb);

    return () => store.sender_listeners.delete(cb);
  },
}));

const { use_alias_row_info } = await import("@/hooks/use_alias_delivery");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function Label({ recipients }: { recipients: string[] }) {
  const { custom_domain_label } = use_alias_row_info(undefined, "", recipients);

  return <span data-testid="label">{custom_domain_label ?? "none"}</span>;
}

function render_label(recipients: string[]): string {
  act(() => {
    root!.render(<Label recipients={recipients} />);
  });

  return container!.querySelector("[data-testid=label]")!.textContent ?? "";
}

function set_preferred(id: string | null): void {
  act(() => {
    store.preferred = id;
    store.sender_listeners.forEach((cb) => cb(id));
  });
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  store.preferred = null;
});

describe("custom domain tag and the primary address", () => {
  it("tags a custom domain when no primary address is set", () => {
    expect(render_label(["news@example.org"])).toBe("example.org");
  });

  it("leaves mail to the primary address's domain untagged", () => {
    store.preferred = "domain-a1";

    expect(render_label(["news@example.org"])).toBe("none");
  });

  it("matches a primary address stored without the domain prefix", () => {
    store.preferred = "a1";

    expect(render_label(["news@example.org"])).toBe("none");
  });

  it("still tags other custom domains", () => {
    store.preferred = "domain-a1";

    expect(render_label(["hi@example.net"])).toBe("example.net");
  });

  it("tags the other domain when a message reached both", () => {
    store.preferred = "domain-a1";

    expect(render_label(["me@example.org", "hi@example.net"])).toBe(
      "example.net",
    );
  });

  it("follows a change of primary address without a reload", () => {
    expect(render_label(["news@example.org"])).toBe("example.org");

    set_preferred("domain-a1");
    expect(container!.textContent).toBe("none");

    set_preferred("domain-a2");
    expect(container!.textContent).toBe("example.org");
  });

  it("keeps tagging when the primary address is on a provider domain", () => {
    store.preferred = "alias-3";

    expect(render_label(["news@example.org"])).toBe("example.org");
  });

  it("leaves an address on a provider domain untagged", () => {
    expect(render_label(["shop@aster.me"])).toBe("none");
  });

  it("lists each provider domain once", () => {
    const source = readFileSync(
      resolve(process.cwd(), "src/hooks/use_alias_delivery.ts"),
      "utf8",
    );
    const list = source.match(
      /PROVIDER_DOMAINS = new Set\(\[([^\]]*)\]\)/,
    )?.[1];
    const domains = [...(list ?? "").matchAll(/"([^"]+)"/g)].map(
      ([, domain]) => domain,
    );

    expect(domains).toContain("aster.me");
    expect(domains).toEqual([...new Set(domains)]);
  });
});
