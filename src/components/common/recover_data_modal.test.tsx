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
  toast: vi.fn(),
  recover_with_password: vi.fn(),
  recover_with_code: vi.fn(),
  recover_with_key_file: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: h.toast,
}));

vi.mock("@aster/ui", () => ({
  Button: ({
    children,
    variant: _variant,
    ...rest
  }: {
    children?: ReactNode;
    variant?: string;
    disabled?: boolean;
    onClick?: () => void;
  }) => (
    <button type="button" {...rest}>
      {children}
    </button>
  ),
}));

vi.mock("@/components/ui/spinner", () => ({
  ButtonSpinner: () => <span data-testid="button-spinner" />,
}));

vi.mock("@/components/ui/modal", () => {
  const pass = ({ children }: { children?: ReactNode }) => (
    <div>{children}</div>
  );

  return {
    Modal: ({
      is_open,
      on_close,
      children,
    }: {
      is_open: boolean;
      on_close: () => void;
      children?: ReactNode;
    }) =>
      is_open ? (
        <div data-testid="modal">
          <button
            data-testid="modal-dismiss"
            type="button"
            onClick={on_close}
          />
          {children}
        </div>
      ) : null,
    ModalHeader: pass,
    ModalTitle: pass,
    ModalDescription: pass,
    ModalBody: pass,
    ModalFooter: pass,
  };
});

vi.mock("@/services/sanitize", () => ({
  clamp_password: (value: string) => value,
}));

vi.mock("@/services/crypto/recovery_key", () => ({
  is_accepted_recovery_code: () => true,
  is_valid_recovery_code: () => true,
}));

vi.mock("@/services/crypto/restore_inactive_keys", () => ({
  KEY_FILE_MAX_BYTES: 4096,
}));

vi.mock("@/services/locked_data", () => ({
  recover_locked_data: h.recover_with_password,
  recover_locked_data_with_code: h.recover_with_code,
  recover_locked_data_with_key_file: h.recover_with_key_file,
}));

import { RecoverDataModal } from "./recover_data_modal";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const native_value_setter = Object.getOwnPropertyDescriptor(
  HTMLInputElement.prototype,
  "value",
)!.set!;

function recovery(overrides: Record<string, unknown> = {}) {
  return {
    restored_key_sets: 0,
    recovered_sent_mail: 0,
    failed: false,
    incomplete: false,
    rate_limited: false,
    wrong_password: false,
    ...overrides,
  };
}

describe("RecoverDataModal", () => {
  let container: HTMLDivElement;
  let root: Root;
  let on_close: ReturnType<typeof vi.fn<() => void>>;

  beforeEach(() => {
    h.toast.mockReset();
    h.recover_with_password.mockReset();
    h.recover_with_code.mockReset();
    h.recover_with_key_file.mockReset();
    on_close = vi.fn<() => void>();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  function render() {
    act(() =>
      root.render(
        <RecoverDataModal
          account_id="account-1"
          is_open={true}
          on_close={on_close}
        />,
      ),
    );
  }

  function button(label: string): HTMLButtonElement {
    const found = Array.from(container.querySelectorAll("button")).find(
      (candidate) => candidate.textContent === label,
    );

    if (!found) throw new Error(`missing button ${label}`);

    return found;
  }

  function type_into(selector: string, value: string) {
    const input = container.querySelector(selector) as HTMLInputElement;

    act(() => {
      native_value_setter.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  function choose_tab(label: string) {
    act(() => button(label).click());
  }

  async function press_recover() {
    await act(async () => {
      button("common.recover_data_button").click();
    });
  }

  it("fits every method tab inside the dialog", () => {
    render();

    const tabs = Array.from(container.querySelectorAll("[role=tab]"));

    expect(tabs).toHaveLength(3);
    for (const tab of tabs) {
      expect(tab.className.split(" ")).toContain("flex-1");
      expect(tab.className.split(" ")).toContain("min-w-0");
      expect(tab.className.split(" ")).not.toContain("whitespace-nowrap");
    }
  });

  it("closes with a success message when a previous password unlocks everything", async () => {
    h.recover_with_password.mockResolvedValue(
      recovery({ restored_key_sets: 2 }),
    );
    render();
    choose_tab("settings.previous_password");
    type_into("#recover_data_password", "old-password");
    await press_recover();

    expect(h.recover_with_password).toHaveBeenCalledWith(
      "account-1",
      "old-password",
    );
    expect(h.toast).toHaveBeenCalledWith(
      "common.recover_data_success",
      "success",
    );
    expect(on_close).toHaveBeenCalledTimes(1);
  });

  it("tells the user when the password typed is the current one", async () => {
    h.recover_with_password.mockResolvedValue(
      recovery({ current_password: true }),
    );
    render();
    choose_tab("settings.previous_password");
    type_into("#recover_data_password", "current-password");
    await press_recover();

    expect(h.toast).toHaveBeenCalledWith(
      "common.recover_data_current_password",
      "error",
    );
    expect(on_close).not.toHaveBeenCalled();
  });

  it("says plainly when locked items can't be recovered", () => {
    render();

    expect(container.textContent).toContain(
      "common.recover_data_unrecoverable_note",
    );
    choose_tab("settings.previous_password");
    expect(container.textContent).toContain(
      "common.recover_data_unrecoverable_note",
    );
  });

  it("says when the account has no room for the rest", async () => {
    const partial = recovery({
      restored_key_sets: 1,
      incomplete: true,
      no_room: true,
    });

    h.recover_with_password.mockResolvedValue(partial);
    render();
    choose_tab("settings.previous_password");
    type_into("#recover_data_password", "old-password");
    await press_recover();

    expect(h.toast).toHaveBeenCalledWith(
      "common.recover_data_no_room",
      "warning",
    );
    expect(on_close).not.toHaveBeenCalled();
  });

  it("stays open with a warning when a previous password unlocks only part of the data", async () => {
    h.recover_with_password.mockResolvedValue(
      recovery({ restored_key_sets: 1, incomplete: true }),
    );
    render();
    choose_tab("settings.previous_password");
    type_into("#recover_data_password", "old-password");
    await press_recover();

    expect(h.toast).toHaveBeenCalledWith(
      "common.recover_data_password_partial",
      "warning",
    );
    expect(h.toast).not.toHaveBeenCalledWith(
      "common.recover_data_success",
      "success",
    );
    expect(on_close).not.toHaveBeenCalled();
    expect(
      (container.querySelector("#recover_data_password") as HTMLInputElement)
        .value,
    ).toBe("");
  });

  it("stays open with a warning when some data fails after a partial unlock", async () => {
    h.recover_with_password.mockResolvedValue(
      recovery({ recovered_sent_mail: 3, failed: true }),
    );
    render();
    choose_tab("settings.previous_password");
    type_into("#recover_data_password", "old-password");
    await press_recover();

    expect(h.toast).toHaveBeenCalledWith(
      "common.recover_data_failed",
      "warning",
    );
    expect(on_close).not.toHaveBeenCalled();
  });

  it("can be closed again after a password recovery throws", async () => {
    h.recover_with_password.mockRejectedValue(new Error("boom"));
    render();
    choose_tab("settings.previous_password");
    type_into("#recover_data_password", "old-password");
    await press_recover();

    expect(container.querySelector("[data-testid=button-spinner]")).toBeNull();
    expect(button("common.cancel").disabled).toBe(false);
    expect(h.toast).toHaveBeenCalledWith("common.recover_data_failed", "error");
    act(() => button("common.cancel").click());
    expect(on_close).toHaveBeenCalledTimes(1);
  });

  it("can be closed again after a recovery code attempt throws", async () => {
    h.recover_with_code.mockRejectedValue(new Error("boom"));
    render();
    type_into("#recover_data_code", "ASTER-AAAA-BBBB-CCCC-DDDD");
    await press_recover();

    expect(button("common.cancel").disabled).toBe(false);
    expect(h.toast).toHaveBeenCalledWith("common.recover_data_failed", "error");
    act(() =>
      (
        container.querySelector("[data-testid=modal-dismiss]") as HTMLElement
      ).click(),
    );
    expect(on_close).toHaveBeenCalledTimes(1);
  });

  it("can be closed again after a key file import throws", async () => {
    h.recover_with_key_file.mockRejectedValue(new Error("boom"));
    render();
    choose_tab("common.recover_data_key_file_label");

    const input = container.querySelector(
      "#recover_data_key_file",
    ) as HTMLInputElement;
    const file = new File(["key"], "key.asc", { type: "text/plain" });

    act(() => {
      Object.defineProperty(input, "files", {
        configurable: true,
        value: [file],
      });
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(container.textContent).toContain("key.asc");
    await press_recover();

    expect(button("common.cancel").disabled).toBe(false);
    expect(h.toast).toHaveBeenCalledWith("common.recover_data_failed", "error");
  });
});
