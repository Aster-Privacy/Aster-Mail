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

import type { ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  default_mode: "block" as "block" | "spam",
  found: [] as { id: string }[],
  block_calls: [] as unknown[][],
  moved: [] as unknown[],
  reported: [] as string[],
}));

vi.mock("@/lib/i18n/context", async () => {
  const { en } = await import("@/lib/i18n/translations/en");

  const t = (key: string, params?: Record<string, unknown>): string => {
    const [section, name] = key.split(".");
    const table = (en as unknown as Record<string, Record<string, string>>)[
      section
    ];
    const plural_key =
      params?.count === 1 && table?.[`${name}_one`] ? `${name}_one` : name;
    const template = table?.[plural_key] ?? key;

    return template.replace(/\{\{(\w+)\}\}/g, (_, token: string) =>
      String(params?.[token] ?? ""),
    );
  };

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/components/ui/alert_dialog", () => {
  const Pass = ({ children }: { children?: ReactNode }) => <div>{children}</div>;

  return {
    AlertDialog: ({
      open,
      children,
    }: {
      open: boolean;
      children?: ReactNode;
    }) => (open ? <div role="alertdialog">{children}</div> : null),
    AlertDialogContent: Pass,
    AlertDialogHeader: Pass,
    AlertDialogFooter: Pass,
    AlertDialogTitle: ({ children }: { children?: ReactNode }) => (
      <h2>{children}</h2>
    ),
    AlertDialogDescription: Pass,
  };
});

vi.mock("@aster/ui", () => ({
  Button: ({
    children,
    disabled,
    onClick,
  }: {
    children?: ReactNode;
    disabled?: boolean;
    onClick?: () => void;
  }) => (
    <button disabled={disabled} type="button" onClick={onClick}>
      {children}
    </button>
  ),
  Checkbox: ({
    checked,
    id,
    onCheckedChange,
    ...rest
  }: {
    checked?: boolean;
    id?: string;
    onCheckedChange?: (value: boolean) => void;
    "data-testid"?: string;
  }) => (
    <input
      checked={Boolean(checked)}
      data-testid={rest["data-testid"]}
      id={id}
      type="checkbox"
      onChange={(event) => onCheckedChange?.(event.target.checked)}
    />
  ),
  Radio: ({ checked }: { checked?: boolean }) => (
    <input readOnly checked={Boolean(checked)} type="radio" />
  ),
}));

vi.mock("@/components/ui/input", () => ({
  Input: (props: Record<string, unknown>) => <input {...props} />,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/services/api/blocked_senders", () => ({
  DEFAULT_BLOCK_MODE: "block",
  get_default_block_mode: vi.fn(async () => h.default_mode),
  block_sender: vi.fn(async (...args: unknown[]) => {
    h.block_calls.push(args);

    return {
      data: {
        id: "1",
        sender_token: "tok",
        email: args[0],
        blocked_at: "",
        is_domain: args[3],
        action: "delete",
        mode: args[2],
        created_at: "",
      },
    };
  }),
}));

vi.mock("@/services/api/mail_threads", () => ({
  report_spam_sender: vi.fn(async (email: string) => {
    h.reported.push(email);

    return { data: {} };
  }),
}));

vi.mock("@/services/api/preferences", () => ({
  get_spam_settings: vi.fn(async () => ({
    data: { trash_retention_days: 30 },
  })),
}));

vi.mock("@/services/blocking/move_sender_mail", () => ({
  find_sender_mail: vi.fn(async () => ({
    items: h.found,
    complete: true,
    skipped_unreadable: 0,
  })),
  move_sender_mail_to_trash: vi.fn(async (items: { id: string }[]) => {
    h.moved.push(...items);

    return { moved_ids: items.map((item) => item.id), failed: 0 };
  }),
}));

vi.mock("@/services/bulk_mail_scan", () => ({ SCAN_ITEM_CAP: 5000 }));

vi.mock("@/hooks/mail_events", () => ({
  emit_mail_changed: vi.fn(),
  emit_mail_items_removed: vi.fn(),
}));

vi.mock("@/hooks/use_mail_stats", () => ({ invalidate_mail_stats: vi.fn() }));

import {
  BlockSenderDialogHost,
  can_offer_block,
  open_block_sender_dialog,
} from "@/components/modals/block_sender_dialog_host";

import { get_default_block_mode } from "@/services/api/blocked_senders";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

async function flush(ms = 0): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms));
  });
}

async function flush_until(check: () => boolean): Promise<void> {
  for (let attempt = 0; attempt < 100 && !check(); attempt += 1) {
    await flush(20);
  }
}

function radio(label: string): HTMLElement {
  return Array.from(
    document.querySelectorAll<HTMLElement>('[role="radio"]'),
  ).find((node) => node.textContent?.includes(label))!;
}

function checkbox(test_id: string): HTMLInputElement | null {
  return document.querySelector<HTMLInputElement>(
    `[data-testid="${test_id}"]`,
  );
}

describe("BlockSenderDialogHost", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(async () => {
    h.default_mode = "block";
    h.found = [];
    h.block_calls = [];
    h.moved = [];
    h.reported = [];
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => root.render(<BlockSenderDialogHost />));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
  });

  it("opens with Block completely, move checked, and report unchecked", async () => {
    h.found = [{ id: "m1" }, { id: "m2" }];

    void open_block_sender_dialog({ email: "News@Shop.Example" });
    await flush_until(() =>
      Boolean(document.body.textContent?.includes("Also move 2 existing")),
    );

    expect(document.querySelector("h2")?.textContent).toBe(
      "Block news@shop.example?",
    );
    expect(radio("Block completely").getAttribute("aria-checked")).toBe(
      "true",
    );
    expect(radio("Send to Spam").getAttribute("aria-checked")).toBe("false");
    expect(checkbox("block_move_existing")?.checked).toBe(true);
    expect(checkbox("block_report_spam")?.checked).toBe(false);
    expect(document.body.textContent).toContain(
      "Also move 2 existing messages from this sender to Trash",
    );
    expect(document.body.textContent).toContain(
      "You can restore them from Trash for 30 days.",
    );
    expect(document.body.textContent).toContain(
      "Messages from this sender aren't delivered. They don't appear in any folder, including Spam.",
    );
  });

  it("preselects the saved default and hides report for a domain", async () => {
    h.default_mode = "spam";

    void open_block_sender_dialog({ email: "shop.example", is_domain: true });
    await flush();

    expect(document.querySelector("h2")?.textContent).toBe(
      "Block shop.example?",
    );
    expect(radio("Send to Spam").getAttribute("aria-checked")).toBe("true");
    expect(checkbox("block_report_spam")).toBeNull();
    expect(document.body.textContent).toContain(
      "Also move existing messages from this sender to Trash",
    );
  });

  it("blocks with the chosen mode and moves existing mail to Trash", async () => {
    h.found = [{ id: "m1" }];

    const pending = open_block_sender_dialog({
      email: "news@shop.example",
      name: "News",
    });

    await flush();
    await act(async () => radio("Send to Spam").click());

    const block_button = Array.from(
      document.querySelectorAll("button"),
    ).find((node) => node.textContent === "Block")!;

    await act(async () => block_button.click());
    await flush(200);

    const entry = await pending;

    expect(entry?.mode).toBe("spam");
    expect(h.block_calls).toEqual([
      ["news@shop.example", "News", "spam", false],
    ]);
    expect(h.moved).toEqual([{ id: "m1" }]);
    expect(h.reported).toEqual([]);
  });

  it("keeps the mode you picked when the saved default loads late", async () => {
    let finish: (value: "block" | "spam") => void = () => undefined;

    vi.mocked(get_default_block_mode).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );

    void open_block_sender_dialog({ email: "news@shop.example" });
    await flush();
    await act(async () => radio("Send to Spam").click());
    await act(async () => finish("block"));
    await flush();

    expect(radio("Send to Spam").getAttribute("aria-checked")).toBe("true");
  });

  it("shows a request that arrived before the host was mounted", async () => {
    await act(async () => root.unmount());

    const pending = open_block_sender_dialog({ email: "news@shop.example" });

    root = createRoot(container);
    await act(async () => root.render(<BlockSenderDialogHost />));
    await flush();

    expect(document.querySelector("h2")?.textContent).toBe(
      "Block news@shop.example?",
    );

    await act(async () =>
      Array.from(document.querySelectorAll("button"))
        .find((node) => node.textContent === "Cancel")!
        .click(),
    );
    await flush(200);

    expect(await pending).toBeNull();
  });

  it("never offers Block for Aster system senders", () => {
    expect(can_offer_block({ email: "noreply@astermail.org" })).toBe(false);
    expect(can_offer_block({ email: "support@aster.cx" })).toBe(false);
    expect(can_offer_block({ email: "news@shop.example" })).toBe(true);
    expect(can_offer_block({ email: "shop.example", is_domain: true })).toBe(
      true,
    );
  });
});
