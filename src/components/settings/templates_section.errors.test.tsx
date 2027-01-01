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

const api = vi.hoisted(() => ({
  list_templates: vi.fn(),
  create_template: vi.fn(),
  update_template: vi.fn(),
  delete_template: vi.fn(),
}));

vi.mock("@/services/api/templates", () => api);
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("@/contexts/templates_context", () => ({
  use_templates: () => ({ reload_templates: vi.fn() }),
}));
vi.mock("@/components/ui/modal", () => ({
  Modal: ({ is_open, children }: { is_open: boolean; children?: unknown }) =>
    is_open ? <div role="dialog">{children as never}</div> : null,
  ModalHeader: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
  ModalTitle: ({ children }: { children?: unknown }) => (
    <h2>{children as never}</h2>
  ),
  ModalBody: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
  ModalFooter: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: ({
    is_open,
    title,
    on_confirm,
  }: {
    is_open: boolean;
    title: string;
    on_confirm: () => void;
  }) =>
    is_open ? (
      <button data-confirm={title} onClick={on_confirm}>
        {title}
      </button>
    ) : null,
}));

import { TemplatesSection } from "./templates_section";

import { clear_view_cache } from "@/lib/view_cache";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let host: HTMLDivElement;

beforeEach(async () => {
  vi.clearAllMocks();
  clear_view_cache();
  api.list_templates.mockResolvedValue({
    data: {
      templates: [
        {
          id: "tpl-1",
          name: "Hello",
          category: "General",
          content: "Hi there",
          sort_order: 0,
          created_at: "2026-10-01T00:00:00Z",
          updated_at: "2026-10-01T00:00:00Z",
        },
      ],
      total: 1,
    },
  });
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => root.render(<TemplatesSection />));
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

async function press(selector: string) {
  const target = host.querySelector<HTMLButtonElement>(selector);

  if (!target) throw new Error(`nothing matches ${selector}`);

  await act(async () => target.click());
}

describe("TemplatesSection errors", () => {
  it("shows a failed delete outside the add button and closes it alone", async () => {
    api.delete_template.mockResolvedValue({ error: "delete failed" });

    await press('button[aria-label="common.delete"]');
    await press('[data-confirm="settings.delete_template_title"]');

    const add_button = Array.from(host.querySelectorAll("button")).find(
      (button) => button.textContent?.includes("settings.add_template"),
    );

    expect(host.textContent).toContain("delete failed");
    expect(add_button?.textContent).toBe("settings.add_template");

    await press('button[aria-label="common.close"]');

    expect(host.textContent).not.toContain("delete failed");
    expect(host.querySelector('[role="dialog"]')).toBeNull();
  });
});
