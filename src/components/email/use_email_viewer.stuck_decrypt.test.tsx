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
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const retry = vi.hoisted(() => ({
  notify: (_ids: ReadonlySet<string>) => {},
  decrypt: vi.fn(),
}));

vi.mock("@/services/crypto/decrypt_readiness", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/decrypt_readiness")
  >()),
  on_pending_decrypt_retry: (listener: (ids: ReadonlySet<string>) => void) => {
    retry.notify = listener;
    return () => {};
  },
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: retry.decrypt,
}));

vi.mock("@/components/email/shared/build_email_from_envelope", () => ({
  process_envelope_body: async (envelope: { body_text: string }) => ({
    body_text: envelope.body_text,
    safe_html: "",
  }),
  build_preview_text: (text: string) => text,
  build_single_thread_message: (item: { id: string }) => item,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  are_keys_ready: () => true,
  on_keys_ready: (callback: () => void) => {
    callback();

    return () => {};
  },
  get_vault_from_memory: () => null,
  wait_for_keys_ready: async () => true,
}));

vi.mock("@/services/api/mail", () => ({
  get_mail_item: async () => ({
    data: {
      id: "stuck",
      item_type: "received",
      encrypted_envelope: "cipher",
      envelope_nonce: "nonce",
      created_at: "2026-12-09T10:00:00.000Z",
    },
  }),
}));

vi.mock("@/components/email/hooks/preload_cache", () => ({
  await_preloaded_email: async () => null,
  delete_preloaded_email: vi.fn(),
  get_preloaded_email: () => null,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({
    format_email_detail: () => "",
    format_exact_datetime: () => "",
    format_email_list: () => "",
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { conversation_grouping: true, mark_as_read_delay: "never" },
  }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@astermail.org" } }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: null, is_feature_locked: () => false }),
}));

vi.mock("@/components/email/email_viewer_actions", () => ({
  use_email_viewer_actions: () => ({}),
}));

vi.mock("@/services/api/request_cache", () => ({
  request_cache: { clear: vi.fn(), invalidate: vi.fn() },
}));

vi.mock("@/hooks/use_mail_stats", () => ({ adjust_stats_unread: vi.fn() }));

const { use_email_viewer } =
  await import("@/components/email/use_email_viewer");

function render_hook(on_dismiss: () => void): {
  errors: (string | null)[];
  loading: boolean[];
  root: Root;
} {
  const errors: (string | null)[] = [];
  const loading: boolean[] = [];

  function Harness() {
    const view = use_email_viewer({ email_id: "stuck", on_dismiss });

    errors.push(view.error);
    loading.push(view.is_loading);

    return null;
  }

  const container = document.createElement("div");
  let root!: Root;

  act(() => {
    root = createRoot(container);
    root.render(createElement(Harness));
  });

  return { errors, loading, root };
}

const { DEADLINE_MAX_STRETCH, VIEWER_LOAD_DEADLINE_MS } = await import(
  "@/services/load_deadline"
);
const { is_message_opening } = await import("@/lib/message_open_gate");

const BUSY_FACTOR = 3;

async function advance(ms: number): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

describe("the reading pane when a message never finishes decrypting", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    retry.decrypt
      .mockReset()
      .mockImplementation(() => new Promise<never>(() => {}));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("keeps the original deadline and error across automatic retries", async () => {
    const { RATCHET_PENDING_SENTINEL } =
      await import("@/utils/undecryptable_body");
    const envelope = { from: { name: "Sender", email: "sender@example.org" } };
    retry.decrypt.mockResolvedValue({
      ...envelope,
      body_text: RATCHET_PENDING_SENTINEL,
    });
    const { errors, loading, root } = render_hook(vi.fn());

    try {
      for (
        let elapsed = 400;
        elapsed < VIEWER_LOAD_DEADLINE_MS;
        elapsed += 400
      ) {
        await advance(400);
        act(() => retry.notify(new Set(["stuck"])));
      }
      expect(loading.at(-1)).toBe(true);
      await advance(400);
      expect(loading.at(-1)).toBe(false);
      expect(errors.at(-1)).toBe("common.failed_to_load_email");

      act(() => retry.notify(new Set(["stuck"])));
      await advance(400);
      expect(loading.at(-1)).toBe(false);
      expect(errors.at(-1)).toBe("common.failed_to_load_email");
      retry.decrypt.mockResolvedValue({ ...envelope, body_text: "Ready" });
      act(() => retry.notify(new Set(["stuck"])));
      await advance(400);
      expect(errors.at(-1)).toBeNull();
      expect(loading.at(-1)).toBe(false);
      expect(retry.decrypt.mock.calls.length).toBeGreaterThan(2);
    } finally {
      act(() => root.unmount());
    }
  });

  it("leaves the skeleton for a retryable error once the deadline passes", async () => {
    const on_dismiss = vi.fn();
    const { errors, loading, root } = render_hook(on_dismiss);

    await advance(50);
    expect(loading.at(-1)).toBe(true);

    await advance(VIEWER_LOAD_DEADLINE_MS);

    expect(loading.at(-1)).toBe(false);
    expect(errors.at(-1)).toBe("common.failed_to_load_email");
    expect(on_dismiss).not.toHaveBeenCalled();

    act(() => root.unmount());
  });

  it("holds background work until the message settles", async () => {
    let finish_decrypt = (_value: unknown): void => undefined;

    retry.decrypt.mockImplementation(
      () =>
        new Promise((resolve) => {
          finish_decrypt = resolve;
        }),
    );
    const { loading, root } = render_hook(vi.fn());

    await advance(50);
    expect(loading.at(-1)).toBe(true);
    expect(is_message_opening()).toBe(true);

    finish_decrypt({
      from: { name: "Sender", email: "sender@example.org" },
      body_text: "Ready",
    });
    await advance(400);
    expect(loading.at(-1)).toBe(false);
    expect(is_message_opening()).toBe(false);

    act(() => root.unmount());
  });

  describe("while the page is busy", () => {
    beforeEach(() => {
      vi.useFakeTimers({
        toFake: ["setTimeout", "clearTimeout", "performance"],
      });
      const fake_now = performance.now.bind(performance);

      vi.spyOn(performance, "now").mockImplementation(
        () => fake_now() * BUSY_FACTOR,
      );
    });

    it("keeps loading and shows the message when it arrives late", async () => {
      let finish_decrypt = (_value: unknown): void => undefined;

      retry.decrypt.mockImplementation(
        () =>
          new Promise((resolve) => {
            finish_decrypt = resolve;
          }),
      );
      const { errors, loading, root } = render_hook(vi.fn());

      await advance(VIEWER_LOAD_DEADLINE_MS + 1_000);
      expect(errors.at(-1)).toBeNull();
      expect(loading.at(-1)).toBe(true);

      finish_decrypt({
        from: { name: "Sender", email: "sender@example.org" },
        body_text: "Ready",
      });
      await advance(400);
      expect(loading.at(-1)).toBe(false);
      expect(errors.every((error) => error === null)).toBe(true);

      act(() => root.unmount());
    });

    it("still reports a message that never arrives", async () => {
      const { errors, loading, root } = render_hook(vi.fn());

      await advance(
        (VIEWER_LOAD_DEADLINE_MS * DEADLINE_MAX_STRETCH) / BUSY_FACTOR + 500,
      );
      expect(loading.at(-1)).toBe(false);
      expect(errors.at(-1)).toBe("common.failed_to_load_email");

      act(() => root.unmount());
    });
  });
});
