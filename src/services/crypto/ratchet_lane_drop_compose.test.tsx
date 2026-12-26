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
  recipient_record: null as string | null,
  lane_key_pins: new Set<string>(),
  missing_for: new Set<string>(),
  delay_ms_for: new Map<string, number>(),
}));

vi.mock("@/services/unconfirmed_recipient_keys", () => ({
  find_late_recipients: vi.fn(async () => []),
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "owner-user",
  publish_owner_is_current: async () => true,
}));

vi.mock("./ratchet_lane_sender_pin", () => ({
  lookup_lane_key_pin: async (email: string) =>
    server.lane_key_pins.has(email) ? "pinned" : "unpinned",
  pin_lane_key: async (email: string) => {
    server.lane_key_pins.add(email);
  },
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async (url: string) => {
      if (!url.includes("/lane-key?identity=")) return { error: "unexpected" };
      const email = decodeURIComponent(url.split("email=")[1] ?? "");
      const delay = server.delay_ms_for.get(email);

      if (delay) await new Promise((r) => setTimeout(r, delay));

      return server.recipient_record && !server.missing_for.has(email)
        ? { data: { record: server.recipient_record } }
        : { error: "not found", code: "NOT_FOUND", status: 404 };
    },
    put: async () => ({ data: { success: true } }),
  },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      params?.email ? `${key}:${params.email}` : key,
  }),
}));

vi.mock("@/services/recipient_classification", () => ({
  is_internal_recipient: (email: string) => email.endsWith("@astermail.org"),
  use_recipient_classification: () => 0,
}));

vi.mock("@/services/crypto/recipient_identity_check", () => ({
  get_recipient_identity_status: vi.fn(async () => "unchanged"),
  trust_recipient_identity: vi.fn(async () => "trusted"),
}));

vi.mock("@/services/key_trust_consent", () => ({
  confirm_internal_key_trust: vi.fn(async () => "trusted"),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/services/crypto/handshake_keys/downgrade_marker", () => ({
  accept_handshake_change: vi.fn(async () => true),
  forget_handshake_downgrade: vi.fn(async () => {}),
  handshake_change_kind: () => undefined,
  restore_handshake_downgrade: vi.fn(async () => false),
}));

import { clear_vault_from_memory } from "./memory_key_store";
import { LANE_KEY_LIFETIME_SECONDS } from "./ratchet_lane_key";
import { seal_lane_with_heal } from "./ratchet_send_io";
import {
  clear_ratchet_verification_status,
  has_lane_drop,
  note_peer_alias,
} from "./ratchet_verification_status";
import vectors from "./recovery_lane_keyed_vectors.json";

import { RecipientIdentityNotice } from "@/components/compose/recipient_identity_notice";
import {
  stage_lane_row_viewport,
  type LaneRowViewport,
} from "@/tests/lane_row_viewport";

const inputs = vectors.inputs;
const expected = vectors.expected;
const NOW = inputs.not_after - LANE_KEY_LIFETIME_SECONDS;
const PEER = "peer@astermail.org";
const PLUS = "peer+x@astermail.org";
const sender = {
  identity_jwk: inputs.sender_identity_jwk,
  identity_public: inputs.sender_identity_public,
};

function seal(peer: string) {
  return seal_lane_with_heal(
    inputs.plaintext,
    inputs.conversation_id,
    sender,
    peer,
    { identity_public: inputs.recipient_identity_public },
    inputs.transcript,
  );
}

const mounted: Array<{ root: Root; container: HTMLDivElement }> = [];

async function mount_compose(recipients: string[], is_sending = false) {
  const container = document.createElement("div");

  document.body.appendChild(container);
  const root = createRoot(container);

  await act(async () => {
    root.render(
      <RecipientIdentityNotice
        is_sending={is_sending}
        recipients={recipients}
      />,
    );
  });
  const entry = { root, container };

  mounted.push(entry);

  return entry;
}

async function start_send(
  entry: { root: Root; container: HTMLDivElement },
  recipients: string[],
) {
  await act(async () => {
    entry.root.render(
      <RecipientIdentityNotice is_sending recipients={recipients} />,
    );
  });
}

async function end_send(
  entry: { root: Root; container: HTMLDivElement },
  recipients: string[],
) {
  await act(async () => {
    entry.root.render(
      <RecipientIdentityNotice is_sending={false} recipients={recipients} />,
    );
  });
}

let viewport: LaneRowViewport;

function lane_row_text(container: HTMLElement) {
  return container.textContent ?? "";
}

function unmount(entry: { root: Root; container: HTMLDivElement }) {
  act(() => entry.root.unmount());
  entry.container.remove();
  mounted.splice(mounted.indexOf(entry), 1);
}

function use_fake_clock() {
  vi.useFakeTimers({
    now: NOW * 1000,
    toFake: ["Date", "setTimeout", "clearTimeout"],
  });
}

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

const MISSING = "mail.recipient_lane_key_missing";

function same_contact() {
  note_peer_alias(PEER, "contact-peer");
  note_peer_alias(PLUS, "contact-peer");
  server.lane_key_pins.add(PEER);
  server.lane_key_pins.add(PLUS);
  server.missing_for.add(PLUS);
}

async function flush_react() {
  for (let i = 0; i < 5; i += 1) {
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
  }
}

beforeEach(() => {
  clear_vault_from_memory();
  clear_ratchet_verification_status();
  server.recipient_record = null;
  server.lane_key_pins.clear();
  server.missing_for.clear();
  server.delay_ms_for.clear();
  vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });
  server.recipient_record = expected.record;
  viewport = stage_lane_row_viewport();
});

afterEach(() => {
  for (const entry of mounted.splice(0)) {
    act(() => entry.root.unmount());
    entry.container.remove();
  }
  vi.useRealTimers();
  viewport.restore();
});

describe("a missing lane key while the compose that raised it is open", () => {
  it("keeps the drop when another address of the contact has its key", async () => {
    same_contact();

    const compose = await mount_compose([PLUS, PEER]);

    expect(await seal(PLUS)).toBeUndefined();
    await flush_react();
    expect(lane_row_text(compose.container)).toContain(MISSING);

    expect((await seal(PEER))?.v).toBe(2);
    await flush_react();

    expect(has_lane_drop(PLUS)).toBe(true);
    expect(has_lane_drop(PEER)).toBe(true);
    unmount(compose);

    const next_compose = await mount_compose([PEER]);

    await flush_react();
    expect(lane_row_text(next_compose.container)).toContain(MISSING);
  });

  it("keeps the drop when the keyed answer arrives late", async () => {
    same_contact();
    server.delay_ms_for.set(PEER, 150);

    const compose = await mount_compose([PLUS, PEER]);
    const g = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
    const prior = g.IS_REACT_ACT_ENVIRONMENT;

    g.IS_REACT_ACT_ENVIRONMENT = false;
    try {
      await Promise.all([seal(PLUS), seal(PEER)]);
      await new Promise((r) => setTimeout(r, 100));
    } finally {
      g.IS_REACT_ACT_ENVIRONMENT = prior;
    }

    expect(has_lane_drop(PLUS)).toBe(true);
    await flush_react();
    expect(lane_row_text(compose.container)).toContain(MISSING);
  });

  it("keeps the drop however long a sending compose shows it", async () => {
    use_fake_clock();
    same_contact();
    server.delay_ms_for.set(PEER, 10_000);

    const compose = await mount_compose([PLUS, PEER], true);

    expect(await seal(PLUS)).toBeUndefined();
    await advance(0);
    expect(lane_row_text(compose.container)).toContain(MISSING);

    const keyed = seal(PEER);

    await advance(10_000);
    expect((await keyed)?.v).toBe(2);

    expect(has_lane_drop(PLUS)).toBe(true);
  });

  it("keeps a drop that only flashed in the closing compose", async () => {
    server.lane_key_pins.add(PEER);
    server.missing_for.add(PEER);

    const compose = await mount_compose([PEER]);

    expect(await seal(PEER)).toBeUndefined();
    await flush_react();
    expect(lane_row_text(compose.container)).toContain(MISSING);
    unmount(compose);

    server.missing_for.delete(PEER);
    clear_vault_from_memory();
    expect((await seal(PEER))?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);

    const later = await mount_compose([PEER]);

    await flush_react();
    expect(lane_row_text(later.container)).toContain(MISSING);
  });

  it("keeps the drop when no compose is open", async () => {
    server.lane_key_pins.add(PEER);
    server.missing_for.add(PEER);

    expect(await seal(PEER)).toBeUndefined();
    server.missing_for.delete(PEER);
    clear_vault_from_memory();
    expect((await seal(PEER))?.v).toBe(2);

    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("keeps the drop when the compose that showed it closed without sending", async () => {
    use_fake_clock();
    server.lane_key_pins.add(PEER);
    server.missing_for.add(PEER);

    expect(await seal(PEER)).toBeUndefined();

    const compose = await mount_compose([PEER]);

    await advance(2_500);
    expect(lane_row_text(compose.container)).toContain(MISSING);
    unmount(compose);

    server.missing_for.delete(PEER);
    clear_vault_from_memory();
    expect((await seal(PEER))?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("clears the drop after the compose that showed it sends and the key returns", async () => {
    use_fake_clock();
    server.lane_key_pins.add(PEER);
    server.missing_for.add(PEER);

    expect(await seal(PEER)).toBeUndefined();

    const compose = await mount_compose([PEER]);

    await advance(0);
    expect(lane_row_text(compose.container)).toContain(MISSING);
    await advance(2_500);
    await start_send(compose, [PEER]);

    server.missing_for.delete(PEER);
    clear_vault_from_memory();
    expect((await seal(PEER))?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(false);
    await end_send(compose, [PEER]);
    unmount(compose);

    const later = await mount_compose([PEER]);

    await advance(0);
    expect(lane_row_text(later.container)).not.toContain(MISSING);
  });
});

describe("a send that ends without sealing to the recipient", () => {
  async function seen_then_send_ends() {
    server.lane_key_pins.add(PEER);
    server.missing_for.add(PEER);
    expect(await seal(PEER)).toBeUndefined();

    const compose = await mount_compose([PEER]);

    await advance(0);
    expect(lane_row_text(compose.container)).toContain(MISSING);
    await advance(2_500);
    await start_send(compose, [PEER]);
    await end_send(compose, [PEER]);

    return compose;
  }

  it("keeps the drop when another compose sends and seals with the key", async () => {
    use_fake_clock();
    const shown = await seen_then_send_ends();
    const other = await mount_compose([PEER]);

    await advance(0);
    await start_send(other, [PEER]);
    server.missing_for.delete(PEER);
    clear_vault_from_memory();
    expect((await seal(PEER))?.v).toBe(2);

    expect(has_lane_drop(PEER)).toBe(true);
    expect(lane_row_text(shown.container)).toContain(MISSING);
  });

  it("keeps the drop when a later seal comes from no compose", async () => {
    use_fake_clock();
    await seen_then_send_ends();

    server.missing_for.delete(PEER);
    clear_vault_from_memory();
    expect((await seal(PEER))?.v).toBe(2);

    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("keeps the drop when the sending compose closes before the seal", async () => {
    use_fake_clock();
    server.lane_key_pins.add(PEER);
    server.missing_for.add(PEER);
    expect(await seal(PEER)).toBeUndefined();

    const compose = await mount_compose([PEER]);

    await advance(2_500);
    await start_send(compose, [PEER]);
    unmount(compose);

    server.missing_for.delete(PEER);
    clear_vault_from_memory();
    expect((await seal(PEER))?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("clears the drop when the same compose sends again and seals", async () => {
    use_fake_clock();
    const compose = await seen_then_send_ends();

    await start_send(compose, [PEER]);
    server.missing_for.delete(PEER);
    clear_vault_from_memory();
    expect((await seal(PEER))?.v).toBe(2);

    expect(has_lane_drop(PEER)).toBe(false);
  });
});

describe("a missing lane key shown in a compose other than the one that sends", () => {
  it("keeps the drop when the only compose showing it is hidden", async () => {
    use_fake_clock();
    same_contact();
    server.delay_ms_for.set(PEER, 10_000);

    const covered = await mount_compose([PEER]);

    covered.container.style.display = "none";

    const sending = await mount_compose([PLUS, PEER], true);

    expect(await seal(PLUS)).toBeUndefined();
    await advance(0);
    expect(lane_row_text(sending.container)).toContain(MISSING);
    expect(lane_row_text(covered.container)).toContain(MISSING);

    const keyed = seal(PEER);

    await advance(10_000);
    expect((await keyed)?.v).toBe(2);
    expect(has_lane_drop(PLUS)).toBe(true);
    expect(has_lane_drop(PEER)).toBe(true);
    unmount(sending);

    const next = await mount_compose([PEER]);

    await advance(0);
    expect(lane_row_text(next.container)).toContain(MISSING);
  });

  it("keeps the drop when a visible idle compose saw it and another compose sends", async () => {
    use_fake_clock();
    server.lane_key_pins.add(PEER);
    server.missing_for.add(PEER);

    expect(await seal(PEER)).toBeUndefined();

    const idle = await mount_compose([PEER]);

    await advance(2_500);
    expect(lane_row_text(idle.container)).toContain(MISSING);

    const other = await mount_compose([PEER]);

    await advance(0);
    await start_send(other, [PEER]);
    server.missing_for.delete(PEER);
    clear_vault_from_memory();
    expect((await seal(PEER))?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
    expect(lane_row_text(idle.container)).toContain(MISSING);
  });
});

describe("normal sends", () => {
  it("adds no notice for an unpinned contact with no lane key", async () => {
    server.missing_for.add(PEER);

    const compose = await mount_compose([PEER]);

    await seal(PEER).catch(() => undefined);

    await flush_react();
    expect(has_lane_drop(PEER)).toBe(false);
    expect(lane_row_text(compose.container)).toBe("");
  });

  it("adds no notice for a pinned contact whose key is served", async () => {
    server.lane_key_pins.add(PEER);

    const compose = await mount_compose([PEER]);

    expect((await seal(PEER))?.v).toBe(2);
    await flush_react();
    expect(has_lane_drop(PEER)).toBe(false);
    expect(lane_row_text(compose.container)).toBe("");
  });
});
