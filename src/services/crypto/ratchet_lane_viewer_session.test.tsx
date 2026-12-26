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
  arm_lane_drop,
  clear_ratchet_verification_status,
  forget_lane_drop_viewer,
  has_lane_drop,
  hold_lane_arms,
  mark_lane_drop_seen,
  note_lane_drop,
  settle_lane_drop,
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
const MISSING = "mail.recipient_lane_key_missing";
const sender = {
  identity_jwk: inputs.sender_identity_jwk,
  identity_public: inputs.sender_identity_public,
};

type Mounted = { root: Root; container: HTMLDivElement };

const mounted: Mounted[] = [];
let viewport: LaneRowViewport;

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

function render_notice(
  entry: Mounted,
  lane_viewer: string | undefined,
  is_sending: boolean,
) {
  return act(async () => {
    entry.root.render(
      <RecipientIdentityNotice
        is_sending={is_sending}
        lane_viewer={lane_viewer}
        recipients={[PEER]}
      />,
    );
  });
}

async function open_session(
  lane_viewer: string | undefined,
  is_sending = false,
) {
  const container = document.createElement("div");

  document.body.appendChild(container);
  const entry = { root: createRoot(container), container };

  mounted.push(entry);
  await render_notice(entry, lane_viewer, is_sending);

  return entry;
}

function close_session(entry: Mounted) {
  act(() => entry.root.unmount());
  entry.container.remove();
  mounted.splice(mounted.indexOf(entry), 1);
}

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

async function drop_lane_key() {
  server.lane_key_pins.add(PEER);
  server.missing_for.add(PEER);
  expect(await seal(PEER)).toBeUndefined();
  expect(has_lane_drop(PEER)).toBe(true);
}

async function restore_lane_key_and_seal() {
  server.missing_for.delete(PEER);
  clear_vault_from_memory();
  expect((await seal(PEER))?.v).toBe(2);
}

async function see_drop_and_close(lane_viewer: string | undefined) {
  const session = await open_session(lane_viewer);

  await advance(2_500);
  expect(session.container.textContent ?? "").toContain(MISSING);
  close_session(session);
}

beforeEach(() => {
  clear_vault_from_memory();
  clear_ratchet_verification_status();
  server.lane_key_pins.clear();
  server.missing_for.clear();
  server.delay_ms_for.clear();
  server.recipient_record = expected.record;
  vi.useFakeTimers({
    now: NOW * 1000,
    toFake: ["Date", "setTimeout", "clearTimeout"],
  });
  viewport = stage_lane_row_viewport();
});

afterEach(() => {
  for (const entry of mounted.splice(0)) {
    act(() => entry.root.unmount());
    entry.container.remove();
  }
  clear_ratchet_verification_status();
  vi.useRealTimers();
  viewport.restore();
});

describe("lane notice viewer reused across compose sessions", () => {
  it("keeps the drop when a reopened session sends without seeing it", async () => {
    await drop_lane_key();
    await see_drop_and_close(":modal-viewer:");

    viewport.set_focus(false);
    await open_session(":modal-viewer:", true);
    await restore_lane_key_and_seal();

    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("clears the drop when the reopened session sees it again before sending", async () => {
    await drop_lane_key();
    await see_drop_and_close(":modal-viewer:");

    const session = await open_session(":modal-viewer:");

    await advance(2_500);
    await render_notice(session, ":modal-viewer:", true);
    await restore_lane_key_and_seal();

    expect(has_lane_drop(PEER)).toBe(false);
  });

  it("clears the drop when the notice closes while its held send seals", async () => {
    await drop_lane_key();

    const session = await open_session(":modal-viewer:");

    await advance(2_500);
    const release = hold_lane_arms(":modal-viewer:");

    await render_notice(session, ":modal-viewer:", true);
    close_session(session);
    await restore_lane_key_and_seal();
    release();

    expect(has_lane_drop(PEER)).toBe(false);
  });

  it("keeps the drop with a fresh viewer per session", async () => {
    await drop_lane_key();
    await see_drop_and_close(":session-one:");

    viewport.set_focus(false);
    await open_session(":session-two:", true);
    await restore_lane_key_and_seal();

    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("keeps the drop when the notice uses its own viewer", async () => {
    await drop_lane_key();
    await see_drop_and_close(undefined);

    viewport.set_focus(false);
    await open_session(undefined, true);
    await restore_lane_key_and_seal();

    expect(has_lane_drop(PEER)).toBe(true);
  });
});

describe("forget_lane_drop_viewer", () => {
  it("drops the viewer's seen mark so a later arm is refused", () => {
    note_lane_drop(PEER);
    mark_lane_drop_seen(PEER, "v1");
    mark_lane_drop_seen(PEER, "v2");
    forget_lane_drop_viewer("v1");

    arm_lane_drop(PEER, "v1");
    settle_lane_drop(PEER);
    expect(has_lane_drop(PEER)).toBe(true);

    arm_lane_drop(PEER, "v2");
    settle_lane_drop(PEER);
    expect(has_lane_drop(PEER)).toBe(false);
  });

  it("keeps an arm taken before the viewer was forgotten", () => {
    note_lane_drop(PEER);
    mark_lane_drop_seen(PEER, "v1");
    arm_lane_drop(PEER, "v1");
    forget_lane_drop_viewer("v1");

    settle_lane_drop(PEER);
    expect(has_lane_drop(PEER)).toBe(false);
  });
});
