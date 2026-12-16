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
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  state: "verified" as "unverified" | "verified" | "changed",
  replaced: true,
  outcome: "allowed" as "allowed" | "changed" | "failed",
  loads: 0,
  allowed: [] as unknown[],
  toasts: [] as string[],
  hold_reload: false,
  release: null as (() => void) | null,
}));

const VIEW = {
  shown: { pin_id: "bob@astermail.org" },
  safety: { email: "bob@astermail.org", groups: ["33333", "44444"] },
  identity_groups: ["abcd", "ef01"],
};

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (message: string) => {
    h.toasts.push(message);
  },
}));

vi.mock("@/components/common/contacts/contact_avatar", () => ({
  ContactAvatar: () => null,
}));

vi.mock("@/components/ui/spinner", () => ({
  Spinner: () => null,
}));

vi.mock("@/components/ui/modal", () => {
  const pass = ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  );

  return {
    Modal: ({
      is_open,
      children,
    }: {
      is_open: boolean;
      children?: React.ReactNode;
    }) => (is_open ? <div>{children}</div> : null),
    ModalBody: pass,
    ModalFooter: pass,
    ModalHeader: pass,
    ModalTitle: pass,
  };
});

vi.mock("@/services/crypto/safety_number_status", () => ({
  load_safety_number: async () => ({
    state: h.state,
    groups: ["11111", "22222"],
  }),
  mark_safety_number_verified: vi.fn(),
  clear_safety_number_verification: vi.fn(),
}));

vi.mock("@/services/crypto/retired_key_recovery", () => ({
  load_replaced_key_view: async (email: string) => {
    h.loads += 1;

    if (email !== VIEW.shown.pin_id) return null;
    if (h.hold_reload && h.loads > 1) {
      await new Promise<void>((resolve) => {
        h.release = resolve;
      });
    }

    return h.replaced ? VIEW : null;
  },
  allow_replaced_contact_keys: async (view: unknown) => {
    h.allowed.push(view);

    return h.outcome;
  },
}));

import { SafetyNumberDialog } from "./safety_number_dialog";

const EMAIL = "bob@astermail.org";

let container: HTMLDivElement;
let root: Root;

async function render_dialog(
  on_close = () => {},
  email = EMAIL,
  name = "Bob",
): Promise<void> {
  await act(async () => {
    root.render(
      <SafetyNumberDialog
        is_open
        email={email}
        name={name}
        on_close={on_close}
      />,
    );
  });
  for (let round = 0; round < 3; round += 1) {
    await act(async () => {
      await Promise.resolve();
    });
  }
}

function allow_button(): HTMLButtonElement | null {
  return container.querySelector(
    '[data-testid="safety_number_allow_replaced"]',
  );
}

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  h.state = "verified";
  h.replaced = true;
  h.outcome = "allowed";
  h.loads = 0;
  h.allowed = [];
  h.toasts = [];
  h.hold_reload = false;
  h.release = null;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function text_of(testid: string): string | null | undefined {
  return container.querySelector(`[data-testid="${testid}"]`)?.textContent;
}

describe("allowing a replaced key from the safety number", () => {
  it("shows the replaced keys and allows exactly what it showed", async () => {
    const on_close = vi.fn();

    await render_dialog(on_close);

    expect(text_of("safety_number_replaced_groups")).toBe("3333344444");
    expect(text_of("safety_number_replaced_identity")).toBe("abcdef01");

    const button = allow_button();

    expect(button?.textContent).toBe("common.safety_number_allow_replaced");

    await act(async () => {
      button?.click();
    });

    expect(h.allowed).toEqual([VIEW]);
    expect(h.toasts).toEqual(["common.safety_number_replaced_allowed"]);
    expect(on_close).toHaveBeenCalled();
  });

  for (const state of ["unverified", "changed"] as const) {
    it(`offers the step while the current number is ${state}`, async () => {
      h.state = state;
      await render_dialog();

      expect(allow_button()).not.toBeNull();
    });
  }

  it("reports changed keys and shows them again", async () => {
    const on_close = vi.fn();

    h.outcome = "changed";
    await render_dialog(on_close);
    await act(async () => {
      allow_button()?.click();
    });

    expect(h.toasts).toEqual(["common.safety_number_replaced_changed"]);
    expect(on_close).not.toHaveBeenCalled();
    expect(h.loads).toBe(2);
  });

  it("drops a late reload once the dialog shows another contact", async () => {
    h.outcome = "changed";
    h.hold_reload = true;
    await render_dialog();
    await act(async () => {
      allow_button()?.click();
    });
    await render_dialog(() => {}, "carol@astermail.org", "Carol");

    expect(h.release).not.toBeNull();

    await act(async () => {
      h.release?.();
      await Promise.resolve();
    });
    await render_dialog(() => {}, "carol@astermail.org", "Carol");

    expect(allow_button()).toBeNull();
    expect(
      container.querySelector('[data-testid="safety_number_replaced"]'),
    ).toBeNull();
  });

  it("hides the step when no served key was replaced", async () => {
    h.replaced = false;
    await render_dialog();

    expect(allow_button()).toBeNull();
    expect(container.querySelector('[data-testid="safety_number_replaced"]')).toBeNull();
  });
});
