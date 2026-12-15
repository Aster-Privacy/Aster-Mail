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
  needed: true,
  allowed: [] as string[],
  toasts: [] as string[],
}));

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
  needs_replaced_key_recovery: async () => h.needed,
  allow_replaced_contact_keys: async (email: string) => {
    h.allowed.push(email);

    return "allowed";
  },
}));

import { SafetyNumberDialog } from "./safety_number_dialog";

const EMAIL = "bob@astermail.org";

let container: HTMLDivElement;
let root: Root;

async function render_dialog(on_close = () => {}): Promise<void> {
  await act(async () => {
    root.render(
      <SafetyNumberDialog
        is_open
        email={EMAIL}
        name="Bob"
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
  h.needed = true;
  h.allowed = [];
  h.toasts = [];
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("allowing a replaced key from the safety number", () => {
  it("offers the step for a verified contact whose key was replaced", async () => {
    const on_close = vi.fn();

    await render_dialog(on_close);

    const button = allow_button();

    expect(button?.textContent).toBe("common.safety_number_allow_replaced");

    await act(async () => {
      button?.click();
    });

    expect(h.allowed).toEqual([EMAIL]);
    expect(h.toasts).toEqual(["common.safety_number_replaced_allowed"]);
    expect(on_close).toHaveBeenCalled();
  });

  for (const state of ["unverified", "changed"] as const) {
    it(`hides the step while the safety number is ${state}`, async () => {
      h.state = state;
      await render_dialog();

      expect(allow_button()).toBeNull();
      expect(h.allowed).toEqual([]);
    });
  }

  it("hides the step when no key needs it", async () => {
    h.needed = false;
    await render_dialog();

    expect(allow_button()).toBeNull();
  });
});
