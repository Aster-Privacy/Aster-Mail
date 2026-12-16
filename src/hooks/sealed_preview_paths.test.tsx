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
//
import type { MailItem } from "@/services/api/mail";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  envelopes: new Map<string, Record<string, unknown>>(),
  items: [] as Record<string, unknown>[],
  sealed_text: "Welcome to Aster. Your account is ready.",
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/auth_context", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  use_auth: () => ({ user: { email: "me@example.test" } }),
}));

vi.mock("@/contexts/preferences_context", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/hooks/use_folders", () => ({
  filter_protected_folder_emails: (emails: unknown[]) => emails,
}));

vi.mock("@/services/api/snooze", () => ({
  list_snoozed_emails: vi.fn(async () => ({
    data: h.items.map((item) => ({
      mail_item_id: item.id,
      snoozed_until: item.snoozed_until,
    })),
  })),
  unsnooze_by_mail_item: vi.fn(async () => ({})),
}));

vi.mock("@/services/api/mail", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  list_mail_items: vi.fn(async (params: { ids?: string[] }) => {
    const items = params.ids
      ? h.items.filter((item) => params.ids!.includes(item.id as string))
      : h.items;

    return { data: { items: items.map((item) => ({ ...item })) } };
  }),
  list_encrypted_mail_items: vi.fn(async () => ({
    data: {
      items: h.items.map((item) => ({ ...item })),
      next_cursor: undefined,
    },
  })),
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: vi.fn(async (encrypted: string) => {
    const envelope = h.envelopes.get(encrypted);

    return envelope ? { ...envelope } : null;
  }),
}));

vi.mock("@/hooks/use_search/envelope", () => ({
  decrypt_envelope_for_search: vi.fn(async (encrypted: string) => {
    const envelope = h.envelopes.get(encrypted);

    return envelope ? { ...envelope } : null;
  }),
  reset_legacy_migration_state: () => {},
}));

vi.mock("@/services/crypto/mail_metadata", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  decrypt_mail_metadata: vi.fn(async () => null),
}));

vi.mock("@/services/locked_folders", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  filter_locked_mail_items: (items: unknown[]) => items,
}));

vi.mock("@/utils/email_crypto", async () => {
  const sentinels = await import("@/utils/undecryptable_body");
  const { parse_ratchet_envelope } =
    await import("@/services/crypto/ratchet_types");
  const is_ratchet = (body: string | null | undefined) =>
    !!body && parse_ratchet_envelope(body) !== null;

  return {
    RATCHET_UNDECRYPTABLE_SENTINEL: sentinels.RATCHET_UNDECRYPTABLE_SENTINEL,
    PGP_UNDECRYPTABLE_SENTINEL: sentinels.PGP_UNDECRYPTABLE_SENTINEL,
    is_ratchet_envelope: is_ratchet,
    decrypt_body_text_with_bundle: vi.fn(async (body: string) => ({
      body: is_ratchet(body) ? h.sealed_text : body,
      subject: null,
      sealed: is_ratchet(body),
      pgp_undecrypted: false,
    })),
  };
});

const SERVER_PREHEADER =
  '<div style="display:none;max-height:0;overflow:hidden">Sign in at relay.example within 24 hours</div><p>hi</p>';
const RATCHET_BODY = JSON.stringify({
  type: "double_ratchet_v2",
  header: "h",
  ciphertext: "c",
  sender_identity_key: "k",
  recipients: {},
});

const { use_snoozed_emails } = await import("@/hooks/use_snoozed_emails");
const { run_index_pipeline } = await import("@/hooks/use_search/pipeline");
const { build_generation, empty_index } =
  await import("@/hooks/use_search/index_cache");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function add_item(id: string, envelope: Record<string, unknown>): void {
  const ts = "2026-12-01T10:00:00.000Z";

  h.envelopes.set(`env-${id}`, {
    subject: "Notice",
    from: { email: "sender@example.test", name: "Sender" },
    to: [{ email: "me@example.test", name: "" }],
    cc: [],
    bcc: [],
    sent_at: ts,
    ...envelope,
  });
  h.items.push({
    id,
    item_type: "received",
    encrypted_envelope: `env-${id}`,
    envelope_nonce: `nonce-${id}`,
    message_ts: ts,
    created_at: ts,
    snoozed_until: new Date(Date.now() + 86_400_000).toISOString(),
    is_read: false,
    is_starred: false,
    is_pinned: false,
    is_trashed: false,
    is_archived: false,
    is_spam: false,
  });
}

beforeEach(() => {
  h.envelopes.clear();
  h.items = [];
});

describe("snoozed list previews", () => {
  let hook: ReturnType<typeof use_snoozed_emails>;
  let container: HTMLDivElement;
  let root: Root;

  function Probe() {
    hook = use_snoozed_emails();

    return null;
  }

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  async function snoozed_previews(): Promise<Map<string, string>> {
    await act(async () => {
      root.render(createElement(Probe));
    });
    await act(async () => {
      await hook.fetch_snoozed();
    });

    return new Map(hook.state.emails.map((email) => [email.id, email.preview]));
  }

  it("builds the preview from the sealed body, not the served html", async () => {
    add_item("sz-sealed", {
      body_text: RATCHET_BODY,
      body_html: SERVER_PREHEADER,
      text_body: "Sign in at relay.example now",
    });
    add_item("sz-plain", {
      body_text: "Plain body text for this week",
      body_html:
        '<div style="display:none;max-height:0;overflow:hidden">Weekly digest is here</div><p>Plain body text for this week</p>',
    });

    const previews = await snoozed_previews();

    expect(previews.get("sz-sealed")).toContain("Your account is ready");
    expect(previews.get("sz-sealed")).not.toContain("relay.example");
    expect(previews.get("sz-plain")).toContain("Weekly digest is here");
  });
});

describe("search index entries", () => {
  it("indexes the sealed body, not the served html", async () => {
    add_item("se-sealed", {
      body_text: RATCHET_BODY,
      body_html: SERVER_PREHEADER,
      html_body: SERVER_PREHEADER,
      text_body: "Sign in at relay.example now",
    });
    add_item("se-plain", {
      body_text: "",
      body_html: "<p>Quarterly report attached</p>",
    });

    const hot = empty_index("me@example.test", true);

    await run_index_pipeline({
      user_email: "me@example.test",
      include_body: true,
      my_gen: build_generation,
      max_items: 2,
      hot,
      writer: null,
    });

    const sealed = hot.decrypted.get("se-sealed")!;
    const plain = hot.decrypted.get("se-plain")!;

    expect(sealed.search_body_text).toContain("account is ready");
    expect(sealed.search_body_text).not.toContain("relay.example");
    expect(sealed.envelope?.body_text).not.toContain("relay.example");
    expect(sealed.envelope?.body_html ?? "").not.toContain("relay.example");
    expect(sealed.envelope?.html_body ?? "").not.toContain("relay.example");
    expect(plain.search_body_text).toContain("quarterly report attached");
  });
});

export type { MailItem };
