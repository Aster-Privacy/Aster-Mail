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
import { describe, it, expect, vi, beforeEach } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const profiles = vi.hoisted(() => ({
  cache: new Map<string, unknown>(),
  pending: [] as Array<(value: unknown) => void>,
  hint: null as unknown,
  lockdown: false,
  pictures: true,
}));

vi.mock("@/hooks/use_lockdown_active", () => ({
  use_lockdown_active: () => profiles.lockdown,
}));

vi.mock("@/services/api/profiles", () => ({
  is_aster_email: () => true,
  get_cached_peer_profile: (email: string) => profiles.cache.get(email),
  get_peer_profile_hint: () => profiles.hint,
  fetch_peer_profile: () =>
    new Promise((resolve) => {
      profiles.pending.push(resolve);
    }),
  subscribe_profile_updates: () => () => {},
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      low_network_mode: false,
      show_profile_pictures: profiles.pictures,
    },
  }),
}));

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const { use_peer_profile } = await import("@/hooks/use_peer_profile");

function render_probe(email: string, cached_only = false) {
  const seen: Array<unknown> = [];

  function Probe({ address }: { address: string }) {
    seen.push(use_peer_profile(address, cached_only));

    return null;
  }

  const container = document.createElement("div");
  let root: Root | null = null;

  act(() => {
    root = createRoot(container);
    root.render(createElement(Probe, { address: email }));
  });

  return {
    seen,
    rerender: (next: string) => {
      act(() => {
        root?.render(createElement(Probe, { address: next }));
      });
    },
  };
}

describe("use_peer_profile", () => {
  beforeEach(() => {
    profiles.pictures = true;
    profiles.cache.clear();
    profiles.pending.length = 0;
    profiles.hint = null;
    profiles.lockdown = false;
  });

  it("reads a cached portrait without looking up an unknown sender", () => {
    profiles.cache.set("known@astermail.org", {
      profile_picture: "data:image/png;base64,AAAA",
    });
    const probe = render_probe("unknown@astermail.org", true);
    expect(probe.seen.at(-1)).toBeUndefined();
    probe.rerender("known@astermail.org");
    expect(probe.seen.at(-1)).toMatchObject({
      profile_picture: "data:image/png;base64,AAAA",
    });
    expect(profiles.pending).toHaveLength(0);
  });

  it("starts a lookup for an Aster address outside lockdown", () => {
    render_probe("peer@astermail.org");

    expect(profiles.pending.length).toBe(1);
  });

  it("starts no lookup while lockdown is active", () => {
    profiles.lockdown = true;

    const probe = render_probe("peer@astermail.org");

    probe.rerender("other@astermail.org");

    expect(profiles.pending.length).toBe(0);
    expect(probe.seen.at(-1)).toBeNull();
  });

  it("shows no stored profile while lockdown is active", () => {
    profiles.lockdown = true;
    profiles.hint = { profile_picture: "https://example.test/hint.png" };
    profiles.cache.set("peer@astermail.org", {
      profile_picture: "https://example.test/cached.png",
    });

    const probe = render_probe("peer@astermail.org");

    expect(probe.seen.every((profile) => profile === null)).toBe(true);
    expect(profiles.pending.length).toBe(0);
  });

  it("does not request a profile when pictures are disabled", () => {
    profiles.pictures = false;
    const probe = render_probe("first@astermail.org");

    expect(profiles.pending).toHaveLength(0);
    expect(probe.seen.at(-1)).toBeNull();
  });

  it("only passes inline raster profile pictures to avatars", () => {
    const inline = "data:image/png;base64,AAAA";

    profiles.cache.set("first@astermail.org", {
      profile_picture: "https://example.org/photo.png",
    });
    profiles.cache.set("second@astermail.org", { profile_picture: inline });
    const probe = render_probe("first@astermail.org");

    expect(probe.seen.at(-1)).toMatchObject({ profile_picture: null });
    probe.rerender("second@astermail.org");
    expect(probe.seen.at(-1)).toMatchObject({ profile_picture: inline });
  });

  it("does not report the previous peer's profile while the next one loads", () => {
    profiles.cache.set("first@astermail.org", {
      display_name: "First Peer",
      profile_picture: "https://example.test/first.png",
    });

    const probe = render_probe("first@astermail.org");

    expect(probe.seen.at(-1)).toMatchObject({ display_name: "First Peer" });

    probe.rerender("second@astermail.org");

    expect(probe.seen.at(-1)).toBeUndefined();
  });

  it("serves a cached profile for the new peer without waiting", () => {
    profiles.cache.set("first@astermail.org", { display_name: "First Peer" });
    profiles.cache.set("second@astermail.org", { display_name: "Second Peer" });

    const probe = render_probe("first@astermail.org");

    probe.rerender("second@astermail.org");

    expect(probe.seen.at(-1)).toMatchObject({ display_name: "Second Peer" });
  });

  it("waits while the account setting is unknown, then loads by itself", async () => {
    const { release_lockdown_hold, start_lockdown_hold } =
      await import("@/services/lockdown_pending");

    act(() => start_lockdown_hold("account-a"));
    const probe = render_probe("waiting@astermail.org");

    expect(profiles.pending).toHaveLength(0);

    act(() => release_lockdown_hold());
    await act(async () => {
      for (const answer of profiles.pending.splice(0)) {
        answer({ display_name: "Waiting Peer" });
      }
    });

    expect(probe.seen.at(-1)).toMatchObject({ display_name: "Waiting Peer" });
  });
});
