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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { compose_window_mode: "fullscreen" },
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

const compose_state = vi.hoisted(() => ({ to: [] as string[] }));

vi.mock("@/components/compose/use_compose", () => ({
  use_compose: () => ({
    subject: "",
    recipients: { to: compose_state.to, cc: [], bcc: [] },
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
    handle_close: () => {
      actions.close++;
    },
    handle_files_drop: () => {},
  }),
}));

const actions = vi.hoisted(() => ({
  send: 0,
  schedule: 0,
  attach: 0,
  close: 0,
  bcc_open: false,
}));

vi.mock("@/components/compose/compose_shared", async () => {
  const { useState } = await import("react");

  return {
    ComposeFormFields: () => {
      const [show_bcc, set_show_bcc] = useState(false);

      return (
        <div>
          <input data-compose-tab="to" data-testid="to" />
          <button
            data-compose-action="show_bcc"
            data-testid="show-bcc"
            type="button"
            onClick={() => set_show_bcc(true)}
          >
            bcc
          </button>
          {show_bcc && <input data-compose-tab="bcc" data-testid="bcc" />}
          <input data-compose-tab="subject" data-testid="subject" />
        </div>
      );
    },
    ComposeEditor: () => null,
    ComposeAttachments: () => (
      <div
        contentEditable
        suppressContentEditableWarning
        data-compose-editor=""
        data-testid="body"
        role="textbox"
        tabIndex={0}
      />
    ),
    ComposeErrors: () => null,
    ComposeFileInput: () => null,
    ComposeToolbar: () => (
      <div>
        <button
          data-compose-action="attach"
          data-testid="attach"
          type="button"
          onClick={() => actions.attach++}
        >
          attach
        </button>
        <button
          data-compose-action="schedule"
          type="button"
          onClick={() => actions.schedule++}
        >
          schedule
        </button>
        <button
          data-compose-tab="send"
          data-testid="send"
          type="button"
          onClick={() => actions.send++}
        >
          send
        </button>
      </div>
    ),
  };
});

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

function by_id(id: string): HTMLElement {
  return document.querySelector<HTMLElement>(`[data-testid="${id}"]`)!;
}

function press(key: string, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true,
    ...init,
  });

  act(() => {
    (document.activeElement ?? document.body).dispatchEvent(event);
  });

  return event;
}

describe("compose window keyboard flow", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    Object.assign(actions, {
      send: 0,
      schedule: 0,
      attach: 0,
      close: 0,
    });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root.render(
        <ComposeWindow
          instance_id="one"
          is_minimized={false}
          on_close={() => {}}
          on_toggle_minimize={() => {}}
        />,
      );
    });
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("moves To, subject, body, Send on Tab and reverses on Shift+Tab", () => {
    act(() => by_id("to").focus());

    for (const id of ["subject", "body", "send"]) {
      expect(press("Tab").defaultPrevented).toBe(true);
      expect(document.activeElement).toBe(by_id(id));
    }

    for (const id of ["body", "subject", "to"]) {
      press("Tab", { shiftKey: true });
      expect(document.activeElement).toBe(by_id(id));
    }
  });

  it("keeps the Bcc toggle reachable after Send", () => {
    act(() => by_id("send").focus());
    press("Tab");

    expect(document.activeElement).toBe(by_id("show-bcc"));
  });

  it("leaves Tab alone when the editor already handled it", () => {
    const body = by_id("body");
    const handled = (e: Event) => e.preventDefault();

    body.addEventListener("keydown", handled);
    act(() => body.focus());
    press("Tab");

    expect(document.activeElement).toBe(body);
    body.removeEventListener("keydown", handled);
  });

  it("opens and focuses Bcc with mod+Shift+B", async () => {
    act(() => by_id("to").focus());
    press("B", { ctrlKey: true, shiftKey: true });
    await act(() => new Promise((resolve) => setTimeout(resolve, 10)));

    expect(document.activeElement).toBe(by_id("bcc"));
    press("Tab");
    expect(document.activeElement).toBe(by_id("subject"));
  });

  it("runs send, schedule, attach and close from the keyboard", async () => {
    act(() => by_id("subject").focus());
    press("Enter", { ctrlKey: true, shiftKey: true });
    press("a", { metaKey: true, shiftKey: true });
    press("Enter", { ctrlKey: true });
    await act(() => new Promise((resolve) => setTimeout(resolve, 10)));
    press("Escape");

    expect(actions).toMatchObject({
      send: 1,
      schedule: 1,
      attach: 1,
      close: 1,
    });
  });
});
