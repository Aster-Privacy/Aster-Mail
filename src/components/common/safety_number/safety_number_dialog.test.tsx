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

const h = vi.hoisted(() => ({
  load: vi.fn(),
  mark: vi.fn(),
  clear: vi.fn(),
  state: vi.fn(),
  toast: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/common/contacts/contact_avatar", () => ({
  ContactAvatar: () => null,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: h.toast }));

vi.mock("@/components/ui/spinner", () => ({
  Spinner: () => <div data-testid="spinner" />,
}));

vi.mock("@/components/ui/modal", () => {
  const Slot = ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  );

  return {
    Modal: Slot,
    ModalBody: Slot,
    ModalFooter: Slot,
    ModalHeader: Slot,
    ModalTitle: Slot,
  };
});

vi.mock("@/services/crypto/safety_number_status", () => ({
  load_safety_number: h.load,
  mark_safety_number_verified: h.mark,
  clear_safety_number_verification: h.clear,
  read_safety_number_state: h.state,
}));

import { SafetyNumberDialog } from "./safety_number_dialog";

const EMAIL = "bob@astermail.org";
const VIEW = {
  email: EMAIL,
  groups: ["12345", "67890"],
  state: "unverified",
  own_fingerprint: "aa",
  contact_fingerprint: "bb",
  unpinned_key: null,
};

let container: HTMLDivElement;
let root: Root;
const on_close = vi.fn();

async function render(name: string): Promise<void> {
  await act(async () => {
    root.render(
      <SafetyNumberDialog
        is_open
        email={EMAIL}
        name={name}
        on_close={on_close}
      />,
    );
  });
}

function query(id: string): HTMLElement | null {
  return container.querySelector(`[data-testid="${id}"]`);
}

function confirm_button(): HTMLButtonElement {
  return container.querySelector(
    "button.aster_btn_primary",
  ) as HTMLButtonElement;
}

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  h.load.mockReset();
  h.load.mockResolvedValue(VIEW);
  h.mark.mockReset();
  h.clear.mockReset();
  h.state.mockReset();
  h.state.mockResolvedValue(null);
  h.toast.mockReset();
  on_close.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("safety number dialog", () => {
  it("shows the unavailable text when the number cannot be loaded", async () => {
    h.load.mockRejectedValue(new Error("offline"));
    await render("Bob");

    expect(query("safety_number_unavailable")).not.toBeNull();
    expect(query("spinner")).toBeNull();
  });

  it("reports a failed save and lets the user try again", async () => {
    h.mark.mockRejectedValue(new Error("offline"));
    await render("Bob");
    await act(async () => confirm_button().click());

    expect(h.toast).toHaveBeenCalledWith(
      "common.safety_number_save_failed",
      "error",
    );
    expect(on_close).not.toHaveBeenCalled();
    expect(confirm_button().disabled).toBe(false);
  });

  it.each(["changed", "unchecked"])(
    "offers removal when a %s number cannot be verified",
    async (state) => {
      h.load.mockResolvedValue({ ...VIEW, state });
      h.mark.mockResolvedValue("unbound");
      h.clear.mockResolvedValue(true);
      await render("Bob");

      await act(async () => confirm_button().click());

      expect(query("safety_number_unbound")).not.toBeNull();
      expect(h.clear).not.toHaveBeenCalled();
      expect(on_close).not.toHaveBeenCalled();
      expect(confirm_button().textContent).toBe("common.safety_number_clear");

      await act(async () => confirm_button().click());

      expect(h.clear).toHaveBeenCalledWith(EMAIL);
      expect(h.mark).toHaveBeenCalledTimes(1);
      expect(on_close).toHaveBeenCalled();
    },
  );

  it("shows the address next to the display name", async () => {
    await render("Bob");

    expect(query("safety_number_email")?.textContent).toBe(EMAIL);
  });

  it("does not repeat the address when there is no name", async () => {
    await render("");

    expect(query("safety_number_email")).toBeNull();
  });
});
