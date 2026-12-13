//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
import type { ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const failures = vi.hoisted(() => ({ settle: false }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/ui/popover", () => ({
  Popover: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  PopoverTrigger: ({ children }: { children: ReactNode }) => <>{children}</>,
  PopoverContent: () => null,
}));
vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_vault_from_memory: () => ({ identity_key: "x" }),
  wait_for_keys_ready: async () => {},
}));
vi.mock("@/services/crypto/ratchet_manager", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  decrypt_ratchet_message: vi.fn(
    async (
      _our: string,
      _sender: string,
      _envelope: unknown,
      _vault: unknown,
      id: string,
    ) => {
      const status =
        await import("@/services/crypto/ratchet_verification_status");

      status.record_message_sender_identity(id, "verified");

      return "Thanks, see you Monday.";
    },
  ),
}));
vi.mock("@/services/crypto/sealed_message_fields", async (import_original) => {
  const actual =
    await import_original<
      typeof import("@/services/crypto/sealed_message_fields")
    >();

  return {
    ...actual,
    settle_sealed_fields: (
      ...args: Parameters<typeof actual.settle_sealed_fields>
    ) => {
      if (failures.settle) throw new Error("settle failed");

      return actual.settle_sealed_fields(...args);
    },
  };
});

const { process_envelope_body } = await import("./build_email_from_envelope");
const { OfficialBadge } = await import("@/components/email/official_badge");
const { clear_ratchet_verification_status } =
  await import("@/services/crypto/ratchet_verification_status");
const { bound_sender_identity, clear_sender_identity_bindings } =
  await import("@/services/crypto/sender_identity_binding");
const { without_reply_to } =
  await import("@/services/crypto/sealed_message_fields");
const { normalize_parsed_envelope } =
  await import("@/services/crypto/envelope");
const { is_undecryptable_body } = await import("@/utils/undecryptable_body");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const sealed_body = JSON.stringify({
  type: "double_ratchet_v2",
  header: "h",
  ciphertext: "c",
  sender_identity_key: "k",
  recipients: {},
});
const served_html =
  '<p>Your account is locked. <a href="https://served.example/login">Sign in</a></p>';

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  failures.settle = false;
  clear_ratchet_verification_status();
  clear_sender_identity_bindings();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
});

function served_envelope(raw_headers: unknown) {
  return {
    subject: "Account notice",
    from: { name: "Aster Security", email: "security@astermail.org" },
    to: [{ name: "", email: "me@astermail.org" }],
    body_text: sealed_body,
    html_body: served_html,
    raw_headers,
  } as never;
}

function shown_as_system(digest: string | undefined) {
  return {
    id: "item-1",
    sender_email: "security@astermail.org",
    system_origin: true,
    is_external: false,
    sender_identity_digest: digest,
  };
}

function badge_for(digest: string | undefined): Element | null {
  act(() => {
    root!.render(<OfficialBadge sender={shown_as_system(digest)} />);
  });

  return container!.querySelector('img[src="/official_badge.webp"]');
}

describe("sealed body that fails to settle", () => {
  it("shows the sealed body and keeps the checked sender for well-formed headers", async () => {
    const result = await process_envelope_body(
      served_envelope([{ name: "X-A", value: "1" }]),
      "me@astermail.org",
      "item-1",
    );

    expect(result.safe_html ?? "").not.toContain("served.example");
    expect(result.body_text).toContain("Thanks, see you Monday.");
    expect(
      bound_sender_identity(shown_as_system(result.sender_identity_digest)),
    ).toBe("verified");
  });

  it("drops header entries that are not name and value text", async () => {
    const envelope = served_envelope([
      { value: "no name" },
      { name: 7, value: "x" },
      null,
      { name: "Reply-To", value: "other@example.com" },
      { name: "X-A", value: "1" },
    ]);
    const result = await process_envelope_body(
      envelope,
      "me@astermail.org",
      "item-1",
    );

    expect(result.safe_html ?? "").not.toContain("served.example");
    expect((envelope as { raw_headers: unknown }).raw_headers).toEqual([
      { name: "X-A", value: "1" },
    ]);
    expect(
      bound_sender_identity(shown_as_system(result.sender_identity_digest)),
    ).toBe("verified");
  });

  it("drops header lists that are not arrays", async () => {
    const envelope = served_envelope("Reply-To: other@example.com");
    const result = await process_envelope_body(
      envelope,
      "me@astermail.org",
      "item-1",
    );

    expect(result.safe_html ?? "").not.toContain("served.example");
    expect((envelope as { raw_headers: unknown }).raw_headers).toBeUndefined();
  });

  it("returns no served content and no checked sender when settling throws", async () => {
    failures.settle = true;

    const result = await process_envelope_body(
      served_envelope([{ name: "X-A", value: "1" }]),
      "me@astermail.org",
      "item-1",
    );

    expect(result.safe_html).toBeUndefined();
    expect(result.body_text).not.toContain(sealed_body);
    expect(is_undecryptable_body(result.body_text)).toBe(true);
    expect(result.sender_identity_digest).toBeUndefined();
    expect(result.e2e_sender_bound).toBe(false);
    expect(
      bound_sender_identity(shown_as_system(result.sender_identity_digest)),
    ).not.toBe("verified");
    expect(badge_for(result.sender_identity_digest)).toBeNull();
  });

  it("clears the checked sender for the id even when a digest is replayed", async () => {
    const control = await process_envelope_body(
      served_envelope([{ name: "X-A", value: "1" }]),
      "me@astermail.org",
      "item-1",
    );

    failures.settle = true;
    await process_envelope_body(
      served_envelope([{ name: "X-A", value: "1" }]),
      "me@astermail.org",
      "item-1",
    );

    expect(
      bound_sender_identity(shown_as_system(control.sender_identity_digest)),
    ).not.toBe("verified");
    expect(badge_for(control.sender_identity_digest)).toBeNull();
  });
});

describe("header list guards", () => {
  it("filters reply-to and skips malformed entries", () => {
    expect(
      without_reply_to([
        { name: "Reply-To", value: "a@example.com" },
        { value: "x" } as never,
        { name: "Subject", value: "Hi" },
      ]),
    ).toEqual([{ name: "Subject", value: "Hi" }]);
    expect(without_reply_to("Reply-To: a" as never)).toBeUndefined();
    expect(without_reply_to(undefined)).toBeUndefined();
  });

  it("keeps only well-formed headers in an opened envelope", () => {
    const opened = normalize_parsed_envelope({
      subject: "Hi",
      raw_headers: [{ name: "X-A", value: "1" }, { value: "x" }, 5],
    });

    expect(opened.raw_headers).toEqual([{ name: "X-A", value: "1" }]);
    expect(
      normalize_parsed_envelope({ raw_headers: { name: "X" } }).raw_headers,
    ).toBeUndefined();
  });
});
