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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ExpirationPicker } from "./expiration_picker";
import { SchedulePicker } from "./schedule_picker";
import { SignaturePicker } from "./signature_picker";
import { TemplatePicker } from "./template_picker";
import { PriorityPicker } from "./compose_toolbar/priority_picker";
import { toolbar_button_class } from "./compose_toolbar/shared";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: null,
    is_feature_locked: () => false,
  }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { signature_mode: "manual" } }),
}));
vi.mock("@/contexts/signatures_context", () => {
  const signature = {
    id: "sig-1",
    name: "Work",
    content: "Dana",
    is_html: false,
    is_default: true,
    alias_id: null,
  };

  return {
    use_signatures: () => ({
      signatures: [signature],
      default_signature: signature,
      is_loading: false,
      get_formatted_signature: () => "Dana",
    }),
  };
});
vi.mock("@/contexts/templates_context", () => {
  const template = {
    id: "tpl-1",
    name: "Hello",
    content: "Hello",
    category: "general",
  };

  return {
    use_templates: () => ({
      templates: [template],
      grouped_templates: { general: [template] },
      is_loading: false,
    }),
  };
});

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("compose bar picker buttons", () => {
  it.each([
    [
      "schedule",
      <SchedulePicker
        key="schedule"
        force_picker
        on_schedule={() => {}}
        scheduled_time={null}
      />,
    ],
    [
      "expiration",
      <ExpirationPicker
        key="expiration"
        expires_at={null}
        password={null}
        on_expiration_change={() => {}}
        on_password_change={() => {}}
      />,
    ],
    [
      "signature",
      <SignaturePicker key="signature" sender={null} on_select={() => {}} />,
    ],
    ["template", <TemplatePicker key="template" on_select={() => {}} />],
    [
      "priority",
      <PriorityPicker
        key="priority"
        compose={
          {
            priority: "normal",
            set_priority: () => {},
          } as unknown as Parameters<typeof PriorityPicker>[0]["compose"]
        }
      />,
    ],
  ])("draws %s like the other toolbar buttons", (_name, picker) => {
    act(() => root.render(picker));

    const trigger = container.querySelector("button");
    const icon = trigger?.querySelector("svg");

    expect(trigger?.className).toBe(toolbar_button_class(false));
    expect(icon?.getAttribute("class")).toBe("w-5 h-5");
  });

  it.each([
    [false, 1],
    [true, 0],
  ])(
    "clears a set expiry while the picker is disabled, unless clearing is disabled too (%s)",
    (clear_disabled, expected_calls) => {
      const on_expiration_change = vi.fn();

      act(() =>
        root.render(
          <ExpirationPicker
            disabled
            clear_disabled={clear_disabled}
            expires_at={new Date(Date.now() + 86_400_000)}
            password={null}
            on_expiration_change={on_expiration_change}
            on_password_change={() => {}}
          />,
        ),
      );
      act(() =>
        container
          .querySelector<HTMLButtonElement>(
            'button[aria-label="common.clear"]',
          )!
          .click(),
      );

      expect(on_expiration_change).toHaveBeenCalledTimes(expected_calls);
    },
  );

  it("opens the template list outside the scrolling tools row", () => {
    const on_select = vi.fn();

    act(() =>
      root.render(
        <div className="overflow-x-auto" data-testid="tools">
          <TemplatePicker open_direction="up" on_select={on_select} />
        </div>,
      ),
    );
    act(() => container.querySelector("button")?.click());

    const item = Array.from(document.querySelectorAll("button")).find(
      (button) => button.textContent?.includes("Hello"),
    );

    expect(item).toBeDefined();
    expect(item!.closest('[data-testid="tools"]')).toBeNull();

    act(() => item!.click());

    expect(on_select).toHaveBeenCalledExactlyOnceWith("Hello");

    const trigger = container.querySelector("button");

    expect(trigger?.getAttribute("aria-expanded")).toBe("false");
  });

  it("does not tint the open signature button", () => {
    act(() =>
      root.render(<SignaturePicker sender={null} on_select={() => {}} />),
    );
    act(() => container.querySelector("button")?.click());

    const trigger = container.querySelector("button");

    expect(trigger?.className).toBe(toolbar_button_class(true));
    expect(trigger?.style.color).toBe("");
  });
});
