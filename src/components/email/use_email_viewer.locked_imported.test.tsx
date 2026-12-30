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

const decrypt_state = vi.hoisted(() => ({ envelope: null as unknown }));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: async () => decrypt_state.envelope,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => false,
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
      id: "imported-1",
      item_type: "received",
      encrypted_envelope: "cipher",
      envelope_nonce: "AAAAAAAAAAAAAAAA",
      created_at: "2026-11-02T10:00:00.000Z",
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
    preferences: { conversation_grouping: false, mark_as_read_delay: "never" },
  }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { id: "account-1", email: "me@astermail.org" } }),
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
const { read_locked_attachments } =
  await import("@/services/locked_attachment_store");

async function open_message(): Promise<{
  errors: (string | null)[];
  root: Root;
}> {
  const errors: (string | null)[] = [];

  function Harness() {
    const view = use_email_viewer({
      email_id: "imported-1",
      on_dismiss: () => {},
    });

    errors.push(view.error);

    return null;
  }

  const container = document.createElement("div");
  let root!: Root;

  await act(async () => {
    root = createRoot(container);
    root.render(createElement(Harness));
  });

  for (let i = 0; i < 10; i += 1) {
    await act(async () => {
      await Promise.resolve();
    });
  }

  return { errors, root };
}

describe("opening imported mail whose key is not available", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    localStorage.clear();
    decrypt_state.envelope = null;
  });

  it("remembers the locked message so account recovery offers Recover data", async () => {
    const { errors, root } = await open_message();

    expect(errors.at(-1)).toBe("common.failed_to_decrypt_email");
    expect(read_locked_attachments("account-1")).toBe(1);

    act(() => root.unmount());
  });
});
