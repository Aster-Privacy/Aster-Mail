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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const layout = vi.hoisted(() => ({ inset: 0 }));

vi.mock("@/hooks/use_panel_inset", () => ({
  get_panel_inset: () => layout.inset,
  use_quick_panel_inset: () => layout.inset,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { compose_window_mode: "default" },
  }),
}));

vi.mock("@/hooks/use_draggable_modal", () => ({
  use_draggable_modal: () => ({
    handle_drag_start: () => {},
    get_position_style: () => ({}),
    has_been_moved: false,
    position: { x: 0, y: 0 },
    did_drag: () => false,
    reset: () => {},
  }),
}));

vi.mock("@/components/compose/use_compose", () => ({
  use_compose: () => ({
    subject: "Quarterly report",
    recipients: { to: ["jesper@example.com"], cc: [], bcc: [] },
    attachments: [],
    ghost_mode: {
      is_ghost_enabled: false,
      toggle_ghost_mode: () => {},
      error: null,
      ghost_expiry_days: 7,
      is_thread_locked: false,
      is_creating: false,
      set_ghost_expiry_days: () => {},
    },
    editor: { insert_html: () => {} },
    handle_close: () => {},
    handle_files_drop: () => {},
  }),
}));

vi.mock("@/components/compose/compose_shared", () => ({
  ComposeFormFields: () => <div data-testid="compose-fields" />,
  ComposeEditor: () => <div data-testid="compose-editor">draft body</div>,
  ComposeAttachments: () => null,
  ComposeErrors: () => null,
  ComposeFileInput: () => null,
  ComposeToolbar: () => null,
}));

vi.mock("@/components/compose/schedule_picker", () => ({
  SchedulePicker: () => null,
}));
vi.mock("@/components/compose/expiration_picker", () => ({
  ExpirationPicker: () => null,
}));
vi.mock("@/components/compose/template_picker", () => ({
  TemplatePicker: () => null,
}));
vi.mock("@/components/compose/signature_picker", () => ({
  SignaturePicker: () => null,
}));
vi.mock("@/components/compose/sender_selector", () => ({
  SenderSelector: () => null,
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));
vi.mock("@/components/common/icons", () => ({
  CloseIcon: () => null,
}));
vi.mock("@/components/ui/error_boundary", () => ({
  ErrorBoundary: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  ComposeErrorFallback: () => null,
}));

const MOTION_ONLY_PROPS = vi.hoisted(
  () =>
    new Set([
      "initial",
      "animate",
      "exit",
      "transition",
      "variants",
      "layout",
      "layoutId",
      "whileHover",
      "whileTap",
      "onAnimationStart",
      "onAnimationComplete",
    ]),
);

vi.mock("framer-motion", async () => {
  const { forwardRef } = await import("react");
  const cache = new Map<string, unknown>();

  return {
    motion: new Proxy(
      {},
      {
        get: (_target, key: string) => {
          if (!cache.has(key)) {
            cache.set(
              key,
              forwardRef<HTMLDivElement, { children?: React.ReactNode }>(
                ({ children, ...rest }, ref) => (
                  <div
                    ref={ref}
                    {...Object.fromEntries(
                      Object.entries(rest).filter(
                        ([prop]) => !MOTION_ONLY_PROPS.has(prop),
                      ),
                    )}
                  >
                    {children}
                  </div>
                ),
              ),
            );
          }

          return cache.get(key);
        },
      },
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => (
      <>{children}</>
    ),
  };
});

import { ComposeWindow } from "@/components/compose/compose_window";

let is_wide = true;
const media_listeners = new Set<() => void>();

function shell(): HTMLElement {
  return document.querySelector<HTMLElement>("[data-compose-root]")!;
}

describe("docked compose window", () => {
  let container: HTMLDivElement;
  let root: Root;

  const render = () =>
    act(() => {
      root.render(
        <ComposeWindow
          instance_id="test"
          is_minimized={false}
          on_close={() => {}}
          on_toggle_minimize={() => {}}
        />,
      );
    });

  beforeEach(() => {
    is_wide = true;
    layout.inset = 0;
    vi.spyOn(window, "matchMedia").mockImplementation(
      () =>
        ({
          get matches() {
            return is_wide;
          },
          addEventListener: (_type: string, listener: () => void) =>
            media_listeners.add(listener),
          removeEventListener: (_type: string, listener: () => void) =>
            media_listeners.delete(listener),
        }) as unknown as MediaQueryList,
    );
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    media_listeners.clear();
    vi.restoreAllMocks();
  });

  it("never grows taller than the browser window", () => {
    render();

    expect(shell().style.maxHeight).toBe("calc(100dvh - 16px)");
  });

  it("leaves room for an open side panel", () => {
    layout.inset = 324;
    render();

    expect(shell().style.maxWidth).toBe("calc(100vw - 372px)");
  });

  it("switches to the full screen layout when the browser gets narrow", () => {
    render();
    expect(shell().style.width).toBe("700px");

    act(() => {
      is_wide = false;
      for (const listener of Array.from(media_listeners)) listener();
    });

    expect(shell().style.width).toBe("");
  });

  it("stays docked while it is resized", () => {
    render();

    const handle = document.querySelector<HTMLElement>(
      '[aria-label="mail.resize_compose"]',
    )!;

    act(() => {
      handle.dispatchEvent(
        new PointerEvent("pointerdown", {
          bubbles: true,
          button: 0,
          clientX: 300,
          clientY: 700,
        }),
      );
    });
    act(() => {
      window.dispatchEvent(
        new PointerEvent("pointermove", { clientX: 340, clientY: 660 }),
      );
      window.dispatchEvent(new PointerEvent("pointerup"));
    });

    expect(shell().style.width).toBe("660px");
    expect(shell().style.height).toBe("560px");
    expect(shell().className).not.toContain("sm:!fixed");
    expect(shell().style.bottom).toBe("");
    expect(shell().style.right).toBe("");
  });
});
