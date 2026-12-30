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
import type { SenderTrust } from "@/lib/sender_trust";
import type { DecryptedEmailAlias } from "@/services/api/aliases";
import type { DecryptedThreadMessage } from "@/types/thread";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const probe = vi.hoisted(() => ({
  alias: null as unknown,
  listeners: new Set<() => void>(),
  preferences: {} as Record<string, unknown>,
  contact: "",
  update_alias: vi.fn(),
  update_domain_address: vi.fn(),
  toast: vi.fn(),
  emit: vi.fn(),
  patched: vi.fn(),
  own_ghost: true,
}));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  find_message_alias: () => probe.alias,
  get_cached_ghost_aliases: () =>
    probe.own_ghost ? [{ full_address: GHOST }] : [],
  patch_cached_alias: (_id: string, change: object) => {
    probe.alias = { ...(probe.alias as object), ...change };
    probe.listeners.forEach((listener) => listener());
  },
  subscribe_aliases: (listener: () => void) => {
    probe.listeners.add(listener);

    return () => probe.listeners.delete(listener);
  },
}));
vi.mock("@/hooks/mail_events", () => ({
  emit_alias_patched: probe.patched,
  emit_aliases_changed: probe.emit,
}));
vi.mock("@/lib/sender_trust_store", () => ({
  saved_contact_name: () => probe.contact,
}));
vi.mock("@/services/api/aliases", () => ({
  MAX_ALIAS_WEBSITES: 10,
  update_alias: probe.update_alias,
}));
vi.mock("@/services/api/domains", () => ({
  update_domain_address: probe.update_domain_address,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: probe.toast }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: probe.preferences }),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, values?: Record<string, string>) =>
      [key, ...Object.values(values ?? {})].join("|"),
  }),
}));

const { AliasSenderNotice } = await import("./alias_sender_notice");

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ALIAS: DecryptedEmailAlias = {
  id: "a1",
  local_part: "shop",
  domain: "example.com",
  full_address: "shop@example.com",
  alias_address_hash: "h1",
  is_enabled: true,
  is_random: false,
  websites: ["https://bookshop.example"],
  created_at: "",
  updated_at: "",
};

const WATCHED = { watched_aliases: ["shop@example.com"] };
const GHOST = "amber.birchk3m7q2wd@realiased.me";

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  probe.alias = ALIAS;
  probe.preferences = WATCHED;
  probe.contact = "";
  probe.listeners.clear();
  for (const mock of [
    probe.update_alias,
    probe.update_domain_address,
    probe.toast,
    probe.emit,
    probe.patched,
  ]) {
    mock.mockReset();
  }
  probe.update_alias.mockResolvedValue({ data: { success: true } });
  probe.update_domain_address.mockResolvedValue({ data: { success: true } });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function render(
  message: Partial<DecryptedThreadMessage> = {},
  trust: Partial<SenderTrust> = {},
  auth_warning_shown = false,
  is_unsolicited = false,
): HTMLElement | null {
  act(() =>
    root.render(
      <AliasSenderNotice
        auth_warning_shown={auth_warning_shown}
        is_unsolicited={is_unsolicited}
        message={
          {
            id: "m1",
            item_type: "received",
            sender_email: "x@offers.example",
            ...message,
          } as DecryptedThreadMessage
        }
        trust={
          {
            address: "x@offers.example",
            auth_state: "authenticated",
            warning: null,
            ...trust,
          } as SenderTrust
        }
      />,
    ),
  );

  return container.querySelector("[data-alias-sender]");
}

function button(key: string): HTMLButtonElement | undefined {
  return [...container.querySelectorAll("button")].find((entry) =>
    entry.textContent?.includes(key),
  );
}

async function press(key: string): Promise<void> {
  await act(async () => button(key)!.click());
}

describe("AliasSenderNotice", () => {
  it("shows a quiet note for one unexpected sender", () => {
    const notice = render();

    expect(notice?.dataset.aliasSender).toBe("unexpected");
    expect(notice?.dataset.statusAlert).toBe("neutral");
    expect(notice?.textContent).toContain("offers.example");
    expect(notice?.textContent).toContain("shop@example.com");
    expect(notice?.textContent).not.toContain("alias_sender_leaked_title");
    expect(button("alias_sender_disable")).toBe(undefined);
    expect(button("alias_sender_approve")).toBeDefined();
  });

  it("warns when the message is also spam", () => {
    const notice = render({ is_spam: true });

    expect(notice?.dataset.statusAlert).toBe("warning");
    expect(notice?.textContent).toContain("alias_sender_leaked_title");
    expect(button("alias_sender_disable")).toBeDefined();
    expect(button("alias_sender_approve")).toBe(undefined);
  });

  it("does not stack a second coloured warning", () => {
    for (const [trust, auth_warning_shown] of [
      [{ warning: { kind: "brand_name", claimed: "Bank" } }, false],
      [{ auth_state: "failed" }, true],
    ] as [Partial<SenderTrust>, boolean][]) {
      const notice = render({}, trust, auth_warning_shown);

      expect(notice?.dataset.aliasSender).toBe("suspicious");
      expect(notice?.dataset.statusAlert).toBe("neutral");
    }
  });

  it("warns about a failed check and never offers to approve that sender", () => {
    const notice = render({}, { auth_state: "failed" });

    expect(notice?.dataset.statusAlert).toBe("warning");
    expect(button("alias_sender_disable")).toBeDefined();
    expect(button("alias_sender_approve")).toBe(undefined);
  });

  it("stays quiet when there is nothing to compare or to say", () => {
    expect(render({}, { address: "x@mail.bookshop.example" })).toBe(null);
    expect(render({ item_type: "sent" })).toBe(null);
    probe.contact = "Saved person";
    expect(render()).toBe(null);
    probe.contact = "";
    probe.preferences = { ...WATCHED, show_alias_indicators: false };
    expect(render()).toBe(null);
    probe.preferences = {};
    expect(render()).toBe(null);
    probe.preferences = WATCHED;
    for (const alias of [null, { ...ALIAS, is_enabled: false }]) {
      probe.alias = alias;
      expect(render()).toBe(null);
    }
  });

  it("remembers an approved sender and disappears", async () => {
    render();
    await press("alias_sender_approve");

    expect(probe.update_alias).toHaveBeenCalledWith("a1", {
      websites: ["https://bookshop.example", "https://offers.example"],
    });
    expect(probe.patched).toHaveBeenCalledWith({
      id: "a1",
      change: {
        websites: ["https://bookshop.example", "https://offers.example"],
      },
    });
    expect(probe.emit).not.toHaveBeenCalled();
    expect(container.querySelector("[data-alias-sender]")).toBe(null);
  });

  it("turns off an alias on a custom domain", async () => {
    probe.alias = { ...ALIAS, id: "domain-d7", domain_id: "dom1" };
    render({ is_spam: true });
    await press("alias_sender_disable");

    expect(probe.update_domain_address).toHaveBeenCalledWith("dom1", "d7", {
      is_enabled: false,
    });
    expect(probe.update_alias).not.toHaveBeenCalled();
    expect(container.querySelector("[data-alias-sender]")).toBe(null);
  });

  it("keeps the notice and says so when saving fails", async () => {
    probe.update_alias.mockResolvedValue({ error: "offline" });
    render();
    await press("alias_sender_approve");

    expect(probe.toast).toHaveBeenCalledWith(
      "common.failed_update_alias_websites",
      "error",
    );
    expect(probe.emit).not.toHaveBeenCalled();
    expect(container.querySelector("[data-alias-sender]")).not.toBe(null);
    expect(button("alias_sender_approve")!.disabled).toBe(false);
  });

  it("never offers to turn off an address the alias list keeps on", () => {
    for (const kept of [
      { is_retained_primary: true },
      { downgrade_grace_expires_at: "2027-01-01T00:00:00Z" },
    ]) {
      probe.alias = { ...ALIAS, ...kept };
      expect(render({ is_spam: true })).not.toBe(null);
      expect(button("alias_sender_disable")).toBe(undefined);
    }
  });

  it("stays quiet when the saved websites could not be read", () => {
    probe.alias = { ...ALIAS, websites: undefined, websites_unreadable: true };
    expect(render()).toBe(null);
  });

  it("offers no approval for a sender that was not verified", () => {
    expect(render({}, { auth_state: "unverified" })).not.toBe(null);
    expect(button("alias_sender_approve")).toBe(undefined);
  });

  it("does not save past the website limit", async () => {
    probe.alias = {
      ...ALIAS,
      websites: Array.from(
        { length: 10 },
        (_, i) => `https://bookshop.example/${i}`,
      ),
    };
    render();
    await press("alias_sender_approve");

    expect(probe.update_alias).not.toHaveBeenCalled();
    expect(probe.toast).toHaveBeenCalledWith(
      "common.alias_websites_limit_reached",
      "error",
    );
  });

  it("asks about the first sender when no website is saved yet", async () => {
    probe.alias = { ...ALIAS, websites: undefined };
    expect(render()).not.toBe(null);
    await press("alias_sender_approve");

    expect(probe.update_alias).toHaveBeenCalledWith("a1", {
      websites: ["https://offers.example"],
    });
  });

  it("notes mail to a ghost alias nobody was written from", () => {
    probe.alias = null;
    probe.preferences = {};
    const message = { to_recipients: [{ name: "", email: GHOST }] };

    const notice = render(message, {}, false, true);

    expect(notice?.textContent).toContain("alias_sender_ghost");
    expect(notice?.textContent).toContain(GHOST);
    expect(container.querySelectorAll("button")).toHaveLength(0);
    expect(render(message)).toBe(null);
  });

  it("does not claim a ghost alias that belongs to someone else", () => {
    probe.own_ghost = false;
    probe.alias = null;
    probe.preferences = {};
    const message = { to_recipients: [{ name: "", email: GHOST }] };

    expect(render(message, {}, false, true)).toBe(null);
    probe.own_ghost = true;
  });

  it("does not take a ghost alias among several recipients for its own", () => {
    probe.alias = null;
    const to_recipients = [
      { name: "", email: GHOST },
      { name: "", email: "me@example.com" },
    ];

    expect(render({ to_recipients }, {}, false, true)).toBe(null);
  });

  it("offers no approval for a mailbox provider used by everyone", () => {
    expect(render({}, { address: "someone@gmail.com" })).not.toBe(null);
    expect(button("alias_sender_approve")).toBe(undefined);
  });
});
