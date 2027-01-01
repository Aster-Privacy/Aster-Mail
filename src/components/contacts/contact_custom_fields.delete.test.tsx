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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ t: (key: string) => key }));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));
vi.mock("@/services/api/contact_custom_fields", () => ({
  list_custom_field_definitions: async () => ({
    data: [
      {
        id: "f1",
        name: "Nickname",
        field_type: "text",
        sort_order: 0,
        created_at: "2026-01-01T00:00:00Z",
      },
    ],
  }),
  list_contact_custom_field_values: async () => ({ data: [] }),
  create_custom_field_definition: vi.fn(),
  delete_custom_field_definition: vi.fn(),
  set_contact_custom_field_value: vi.fn(),
  delete_contact_custom_field_value: vi.fn(),
}));

const { ContactCustomFields } = await import("./contact_custom_fields");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

it("names the delete button and shows it on touch and keyboard focus", async () => {
  await act(async () =>
    root.render(
      <ContactCustomFields
        contact_id="c1"
        field_values={[]}
        on_field_values_change={() => {}}
      />,
    ),
  );
  const remove = container.querySelector('button[aria-label="common.delete"]');

  expect(remove).toBeTruthy();
  expect(remove!.className).toContain("[@media(hover:none)]:opacity-100");
  expect(remove!.className).toContain("focus-visible:opacity-100");
});
