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
}));

vi.mock("@/services/unconfirmed_recipient_keys", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/unconfirmed_recipient_keys")
  >()),
  find_late_recipients: vi.fn(async () => []),
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "owner-user",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/crypto/ratchet_lane_sender_pin", () => ({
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
  ensure_external_key_trust: vi.fn(async () => true),
  settle_recipient_routes: vi.fn(async () => true),
}));

interface LocalSend {
  on_complete: (sent_id?: string) => void;
  on_cancel: () => void;
  on_error?: (error: string) => void;
}

const queue = vi.hoisted(() => ({
  impl: null as null | (() => Promise<{ queue_id: string } | null>),
  local: null as null | LocalSend,
}));

vi.mock("@/services/send_queue", () => ({
  queue_email: vi.fn((email: LocalSend) => {
    queue.local = email;

    return "local-id";
  }),
  queue_email_to_server: vi.fn(async () => queue.impl!()),
  cancel_send: vi.fn(),
  send_now: vi.fn(),
  cancel_server_queued_email: vi.fn(),
  send_server_queued_immediately: vi.fn(),
}));

vi.mock("@/services/reply_send_gate", () => ({
  check_reply_send: vi.fn(async () => null),
}));

vi.mock("@/services/post_quantum_consent", () => ({
  ensure_post_quantum_consent: vi.fn(async () => ({
    proceed: true,
    post_quantum_grant: undefined,
  })),
}));

vi.mock("@/services/thread_service", () => ({
  get_or_create_thread_token: vi.fn(async () => "thread-1"),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: vi.fn(async () => ({
    user: { email: "me@astermail.org" },
  })),
}));

vi.mock("@/components/compose/compose_shared_core", () => ({
  get_aster_footer: vi.fn(() => ""),
  extract_inline_images: vi.fn((html: string) => ({
    processed_html: html,
    images: [],
  })),
}));

vi.mock("@/lib/html_sanitizer", () => ({
  sanitize_outgoing_html: vi.fn((s: string) => s),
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

import { clear_vault_from_memory } from "@/services/crypto/memory_key_store";
import { LANE_KEY_LIFETIME_SECONDS } from "@/services/crypto/ratchet_lane_key";
import { seal_lane_with_heal } from "@/services/crypto/ratchet_send_io";
import {
  clear_ratchet_verification_status,
  has_lane_drop,
  LANE_ARM_HOLD_MS,
} from "@/services/crypto/ratchet_verification_status";
import vectors from "@/services/crypto/recovery_lane_keyed_vectors.json";
import { send_forward, send_reply } from "@/services/mail_actions";
import { RecipientIdentityNotice } from "@/components/compose/recipient_identity_notice";
import { ComposeForegroundContext } from "@/components/compose/compose_foreground";

const inputs = vectors.inputs;
const expected = vectors.expected;
const NOW = inputs.not_after - LANE_KEY_LIFETIME_SECONDS;
const PEER = "peer@astermail.org";
const VIEWER = "reply-a";

function seal(peer: string) {
  return seal_lane_with_heal(
    inputs.plaintext,
    inputs.conversation_id,
    {
      identity_jwk: inputs.sender_identity_jwk,
      identity_public: inputs.sender_identity_public,
    },
    peer,
    { identity_public: inputs.recipient_identity_public },
    inputs.transcript,
  );
}

interface Stage {
  covered: Set<Element>;
  ratio: number;
  focused: boolean;
  center_only: boolean;
  has_io: boolean;
  restore: () => void;
}

function stage(): Stage {
  const scope = globalThis as { IntersectionObserver?: unknown };
  const prior_io = scope.IntersectionObserver;
  const prior_rect = Element.prototype.getBoundingClientRect;
  const prior_from_point = Object.getOwnPropertyDescriptor(
    document,
    "elementFromPoint",
  );
  const prior_focus = Object.getOwnPropertyDescriptor(document, "hasFocus");
  const placed: Element[] = [];
  const state: Stage = {
    covered: new Set(),
    ratio: 1,
    focused: true,
    center_only: false,
    has_io: true,
    restore: () => {
      Element.prototype.getBoundingClientRect = prior_rect;
      scope.IntersectionObserver = prior_io;
      if (prior_from_point)
        Object.defineProperty(document, "elementFromPoint", prior_from_point);
      else delete (document as { elementFromPoint?: unknown }).elementFromPoint;
      if (prior_focus) Object.defineProperty(document, "hasFocus", prior_focus);
      else delete (document as { hasFocus?: unknown }).hasFocus;
    },
  };
  const slot = (el: Element) => {
    let i = placed.indexOf(el);

    if (i < 0) i = placed.push(el) - 1;

    return i;
  };

  Element.prototype.getBoundingClientRect = function rect(this: Element) {
    if (!this.hasAttribute("data-lane-drop")) return prior_rect.call(this);
    const left = slot(this) * 100;

    return {
      x: left,
      y: 0,
      left,
      top: 0,
      right: left + 40,
      bottom: 10,
      width: 40,
      height: 10,
      toJSON: () => ({}),
    } as DOMRect;
  };
  scope.IntersectionObserver = class {
    constructor(private readonly cb: IntersectionObserverCallback) {}
    observe(target: Element) {
      this.cb(
        [
          {
            target,
            isIntersecting: state.ratio > 0,
            intersectionRatio: state.ratio,
          } as IntersectionObserverEntry,
        ],
        this as unknown as IntersectionObserver,
      );
    }
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  };
  Object.defineProperty(document, "elementFromPoint", {
    configurable: true,
    value: (x: number, y: number) => {
      const el = placed[Math.floor(x / 100)];

      if (!el || state.covered.has(el) || !el.isConnected) return document.body;
      if (state.center_only) {
        const r = el.getBoundingClientRect();

        if (x !== r.left + r.width / 2 || y !== r.top + r.height / 2)
          return document.body;
      }

      return el.firstElementChild ?? el;
    },
  });
  Object.defineProperty(document, "hasFocus", {
    configurable: true,
    value: () => state.focused,
  });

  return state;
}

interface Mount {
  root: Root;
  container: HTMLDivElement;
  render: (p: {
    recipients?: string[];
    is_sending?: boolean;
    foreground?: boolean | null;
  }) => Promise<void>;
}

const mounted: Mount[] = [];

async function mount(
  recipients: string[],
  foreground: boolean | null = null,
): Promise<Mount> {
  const container = document.createElement("div");

  document.body.appendChild(container);
  const root = createRoot(container);
  let props = { recipients, is_sending: false, foreground };
  const entry: Mount = {
    root,
    container,
    render: async (next) => {
      props = { ...props, ...next } as typeof props;
      const notice = (
        <RecipientIdentityNotice
          is_sending={props.is_sending}
          lane_viewer={VIEWER}
          recipients={props.recipients}
        />
      );

      await act(async () => {
        root.render(
          props.foreground === null ? (
            notice
          ) : (
            <ComposeForegroundContext.Provider value={props.foreground}>
              {notice}
            </ComposeForegroundContext.Provider>
          ),
        );
      });
    },
  };

  await entry.render({});
  mounted.push(entry);

  return entry;
}

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

async function drop_peer(peer = PEER) {
  server.lane_key_pins.add(peer);
  server.missing_for.add(peer);
  expect(await seal(peer)).toBeUndefined();
}

let view: Stage;

beforeEach(() => {
  clear_vault_from_memory();
  clear_ratchet_verification_status();
  server.lane_key_pins.clear();
  server.missing_for.clear();
  server.recipient_record = expected.record;
  queue.impl = null;
  queue.local = null;
  vi.useFakeTimers({
    now: NOW * 1000,
    toFake: ["Date", "setTimeout", "clearTimeout"],
  });
  view = stage();
});

afterEach(() => {
  for (const entry of mounted.splice(0)) {
    act(() => entry.root.unmount());
    entry.container.remove();
  }
  vi.useRealTimers();
  view.restore();
});

const original = {
  sender_email: PEER,
  sender_name: "Peer",
  subject: "Hello",
  body: "hi",
  timestamp: new Date(0).toISOString(),
};

async function seen_and_sending() {
  await drop_peer();
  const a = await mount([PEER], true);

  await advance(2_500);
  await a.render({ is_sending: true });
  server.missing_for.delete(PEER);
  clear_vault_from_memory();

  return a;
}

function closing_callbacks(a: Mount) {
  const closed: { done: Promise<void> | null } = { done: null };

  return {
    closed,
    callbacks: {
      lane_viewer: VIEWER,
      on_dispatch: () => {
        closed.done = a.render({ is_sending: false });
      },
      on_complete: vi.fn(),
      on_cancel: vi.fn(),
      on_error: vi.fn(),
    },
  };
}

async function sealed_v() {
  clear_vault_from_memory();

  return (await seal(PEER))?.v;
}

describe("a reply whose composer closes before the message is sealed", () => {
  it("clears a notice the user saw when the reply seals with the key", async () => {
    const a = await seen_and_sending();
    const { closed, callbacks } = closing_callbacks(a);
    let closed_before_seal = false;
    let v: number | undefined;

    queue.impl = async () => {
      closed_before_seal = closed.done !== null;
      await closed.done;
      v = await sealed_v();

      return { queue_id: "q-reply" };
    };

    const result = await send_reply(
      { original, message: "my reply" },
      callbacks,
      5000,
    );

    expect(result.success).toBe(true);
    expect(closed_before_seal).toBe(true);
    expect(v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(false);
  });

  it("clears it when the reply waits in the local queue and seals later", async () => {
    const a = await seen_and_sending();
    const { closed, callbacks } = closing_callbacks(a);

    const result = await send_reply(
      { original, message: "my reply" },
      callbacks,
      0,
    );

    await closed.done;
    expect(result.success).toBe(true);
    expect(result.is_server_queued).toBeFalsy();
    expect(await sealed_v()).toBe(2);
    queue.local!.on_complete("sent-1");
    expect(has_lane_drop(PEER)).toBe(false);
    expect(callbacks.on_complete).toHaveBeenCalledWith("sent-1");
  });

  it("releases the notice once a queued reply has sent", async () => {
    const a = await seen_and_sending();
    const { closed, callbacks } = closing_callbacks(a);

    await send_reply({ original, message: "my reply" }, callbacks, 0);
    await closed.done;
    queue.local!.on_complete("sent-1");
    await drop_peer();
    await advance(2_500);
    server.missing_for.delete(PEER);

    expect(await sealed_v()).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("releases the notice when the reply fails to queue", async () => {
    const a = await seen_and_sending();
    const { closed, callbacks } = closing_callbacks(a);

    queue.impl = async () => {
      await closed.done;

      return null;
    };

    const result = await send_reply(
      { original, message: "my reply" },
      callbacks,
      5000,
    );

    expect(result.success).toBe(false);
    expect(await sealed_v()).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("releases the notice when a queued reply fails", async () => {
    const a = await seen_and_sending();
    const { closed, callbacks } = closing_callbacks(a);

    await send_reply({ original, message: "my reply" }, callbacks, 0);
    await closed.done;
    queue.local!.on_error!("failed");

    expect(await sealed_v()).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("releases the notice when a queued reply is canceled", async () => {
    const a = await seen_and_sending();
    const { closed, callbacks } = closing_callbacks(a);

    await send_reply({ original, message: "my reply" }, callbacks, 0);
    await closed.done;
    queue.local!.on_cancel();

    expect(await sealed_v()).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("releases the notice when a queued reply never reports back", async () => {
    const a = await seen_and_sending();
    const { closed, callbacks } = closing_callbacks(a);

    await send_reply({ original, message: "my reply" }, callbacks, 0);
    await closed.done;
    await advance(LANE_ARM_HOLD_MS);

    expect(await sealed_v()).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });
});

describe("a forward whose composer closes before the message is sealed", () => {
  it("clears a notice the user saw when the queued forward seals", async () => {
    const a = await seen_and_sending();
    const { closed, callbacks } = closing_callbacks(a);

    const result = await send_forward(
      { original, message: "fyi", recipients: [PEER] },
      { ...callbacks, on_dispatch: undefined },
      0,
    );

    await a.render({ is_sending: false });
    await closed.done;
    expect(result.success).toBe(true);
    expect(await sealed_v()).toBe(2);
    queue.local!.on_complete("sent-2");
    expect(has_lane_drop(PEER)).toBe(false);
  });
});
