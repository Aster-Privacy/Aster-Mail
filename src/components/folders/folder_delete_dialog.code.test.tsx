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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const hoisted = vi.hoisted(() => ({
  delete_existing_folder: vi.fn(),
  api_get: vi.fn(),
}));

vi.mock("@/hooks/use_folders", async (importOriginal) => {
  const original = await importOriginal<object>();

  return {
    ...original,
    use_folders: () => ({
      delete_existing_folder: hoisted.delete_existing_folder,
      state: {
        folders: [
          {
            id: "locked_1",
            folder_token: "tok_locked",
            name: "Private",
            is_password_protected: true,
            password_set: true,
          },
        ],
        is_loading: false,
      },
    }),
  };
});

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { get: (...args: unknown[]) => hoisted.api_get(...args) },
}));

vi.mock("@/components/settings/billing/cancel_password", () => ({
  get_cancel_password_hash: async () => "hash",
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/lib/i18n/context", () => {
  const stable_t = (k: string) => k;
  const i18n = { t: stable_t };

  return {
    use_i18n: () => i18n,
  };
});

import {
  FolderDeleteDialog,
  folder_delete_code_outcome,
} from "./folder_delete_dialog";

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function flush() {
  await act(async () => {
    await Promise.resolve();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function render() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <FolderDeleteDialog
        is_open
        folder_id="locked_1"
        folder_name="Private"
        on_close={() => {}}
      />,
    );
  });
  await flush();
}

function type_into(id: string, value: string) {
  const input = document.getElementById(id) as HTMLInputElement | null;

  expect(input).not.toBeNull();

  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    setter.call(input, value);
    input!.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function press_delete() {
  const button = Array.from(document.querySelectorAll("button")).find(
    (element) => element.textContent === "common.delete mail.folder",
  );

  expect(button).toBeTruthy();
  await act(async () => {
    button!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  await flush();
}

beforeEach(() => {
  hoisted.delete_existing_folder.mockReset();
  hoisted.api_get.mockReset();
  hoisted.api_get.mockResolvedValue({
    data: { salt: "salt", totp_required: false },
  });
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  document.body.innerHTML = "";
});

describe("locked folder delete asks for the 2FA code when the server does", () => {
  it("maps the server step-up codes", () => {
    expect(folder_delete_code_outcome("TWO_FACTOR_CODE_REQUIRED")).toBe(
      "needs_code",
    );
    expect(folder_delete_code_outcome("TOTP_REQUIRED")).toBe("needs_code");
    expect(folder_delete_code_outcome("INVALID_TWO_FACTOR_CODE")).toBe(
      "wrong_code",
    );
    expect(folder_delete_code_outcome("TOTP_CODE_REPLAYED")).toBe("wrong_code");
    expect(folder_delete_code_outcome("ACCOUNT_PASSWORD_REQUIRED")).toBeNull();
    expect(folder_delete_code_outcome(undefined)).toBeNull();
  });

  it("shows the code field and sends the code on the next try", async () => {
    hoisted.delete_existing_folder
      .mockResolvedValueOnce({
        success: false,
        code: "VALIDATION_ERROR",
        server_code: "TWO_FACTOR_CODE_REQUIRED",
      })
      .mockResolvedValueOnce({ success: true, purged_items: 0 });

    await render();

    expect(document.getElementById("folder-delete-totp-modal")).toBeNull();

    type_into("folder-delete-password-modal", "account-pass");
    await press_delete();

    expect(document.getElementById("folder-delete-totp-modal")).not.toBeNull();
    expect(document.body.textContent).toContain(
      "common.delete_folder_totp_required",
    );
    expect(document.body.textContent).not.toContain(
      "common.delete_folder_verification_failed",
    );

    type_into("folder-delete-totp-modal", "123456");
    await press_delete();

    expect(hoisted.delete_existing_folder).toHaveBeenCalledTimes(2);
    expect(hoisted.delete_existing_folder.mock.calls[1][1]).toMatchObject({
      password_hash: "hash",
      totp_code: "123456",
    });
    expect(document.body.textContent).toContain(
      "common.delete_folder_deleted_no_purge",
    );
  });

  it("clears a rejected code and says it was wrong", async () => {
    hoisted.api_get.mockResolvedValue({
      data: { salt: "salt", totp_required: true },
    });
    hoisted.delete_existing_folder.mockResolvedValueOnce({
      success: false,
      code: "VALIDATION_ERROR",
      server_code: "INVALID_TWO_FACTOR_CODE",
    });

    await render();

    type_into("folder-delete-password-modal", "account-pass");
    type_into("folder-delete-totp-modal", "000000");
    await press_delete();

    expect(
      (document.getElementById("folder-delete-totp-modal") as HTMLInputElement)
        .value,
    ).toBe("");
    expect(document.body.textContent).toContain("settings.invalid_2fa_code");
  });
});
