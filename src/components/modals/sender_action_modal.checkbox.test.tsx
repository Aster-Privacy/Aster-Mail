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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

const auth = vi.hoisted(() => ({ value: { vault: {} } }));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => auth.value,
}));

vi.mock("@/lib/overlay_layer_stack", () => ({
  use_escape_layer: () => {},
}));

vi.mock("@/components/ui/favicon_or_initial", () => ({
  FaviconOrInitial: () => null,
}));

vi.mock("@/services/bulk_mail_scan", () => ({
  DECRYPT_YIELD_CHUNK: 25,
  decrypt_items_metadata_for_action: async () => {},
  scan_received_items: vi.fn(async () => ({
    failed: false,
    items: [
      {
        id: "a",
        labels: [],
        metadata: {},
        encrypted_envelope: "first@example.com",
        envelope_nonce: "",
      },
      {
        id: "b",
        labels: [],
        metadata: {},
        encrypted_envelope: "second@example.com",
        envelope_nonce: "",
      },
    ],
  })),
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: async (encrypted: string) => ({
    from: { name: encrypted, email: encrypted },
  }),
}));

const { SenderActionModal } =
  await import("@/components/modals/sender_action_modal");

let container: HTMLDivElement;
let root: Root;

async function flush() {
  for (let i = 0; i < 10; i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
}

async function render_modal() {
  await act(async () => {
    root.render(
      <SenderActionModal is_open action_type="delete" on_close={() => {}} />,
    );
  });
  await flush();
}

function sender_rows() {
  return Array.from(document.querySelectorAll("button")).filter((button) =>
    button.textContent?.includes("@example.com"),
  );
}

function checkbox(label: string) {
  return document.querySelector<HTMLInputElement>(
    `input[type=checkbox][aria-label="${label}"]`,
  )!;
}

function click(target: HTMLElement) {
  act(() => target.click());
}

function checked_inputs() {
  return Array.from(
    document.querySelectorAll<HTMLInputElement>("input[type=checkbox]"),
  ).filter((input) => input.checked).length;
}

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("SenderActionModal checkboxes", () => {
  it("clears previous senders and selections when the next scan is empty", async () => {
    await render_modal();
    click(checkbox("first@example.com"));
    expect(checked_inputs()).toBe(1);

    const { scan_received_items } = await import("@/services/bulk_mail_scan");

    vi.mocked(scan_received_items).mockResolvedValueOnce({
      items: [],
      failed: false,
      reached_cap: false,
    });
    auth.value = { vault: {} };
    await render_modal();
    expect(sender_rows()).toHaveLength(0);
    expect(checked_inputs()).toBe(0);
    expect(checkbox("common.select_all").disabled).toBe(true);
  });

  it("selects a sender once when the checkbox square itself is clicked", async () => {
    await render_modal();
    const [row] = sender_rows();

    expect(row).toBeDefined();
    const input = checkbox("first@example.com");
    const square = input.closest("label")!.querySelector<HTMLElement>(
      ".aster_checkbox_box",
    )!;

    click(square);
    expect(input.checked).toBe(true);
    expect(row.getAttribute("aria-pressed")).toBe("true");
    expect(checkbox("common.select_all").indeterminate).toBe(true);
    expect(checked_inputs()).toBe(1);
    click(square);
    expect(checked_inputs()).toBe(0);
  });

  it("selects a sender when the row is clicked", async () => {
    await render_modal();
    const [row] = sender_rows();

    click(row.querySelector("p")!);

    expect(checked_inputs()).toBe(1);
  });

  it("lets a click on the checkbox input toggle it without the row", async () => {
    await render_modal();
    const [row] = sender_rows();
    const input = checkbox("first@example.com");

    expect(row.contains(input)).toBe(false);
    click(input);
    expect(input.checked).toBe(true);
    expect(checked_inputs()).toBe(1);
  });

  it("selects every sender when the select-all checkbox square is clicked", async () => {
    await render_modal();
    const input = checkbox("common.select_all");
    const square = input.closest("label")!.querySelector<HTMLElement>(
      ".aster_checkbox_box",
    )!;

    click(square);
    expect(input.indeterminate).toBe(false);
    expect(checked_inputs()).toBe(3);
    click(square);
    expect(checked_inputs()).toBe(0);
  });
});
