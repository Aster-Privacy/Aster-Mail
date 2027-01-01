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

const h = vi.hoisted(() => ({
  t: (key: string) => key,
  delete: vi.fn(),
  user: { id: "user-1", email: "reader@example.org" },
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: h.user, logout: vi.fn() }),
}));
vi.mock("@/services/api/client", () => ({ api_client: { delete: h.delete } }));
vi.mock("@/services/api/auth", () => ({
  get_user_salt: async () => ({ data: { salt: "c2FsdA==", kdf_version: 1 } }),
}));
vi.mock("@/services/api/step_up_cache", () => ({
  peek_totp_required: () => false,
}));
vi.mock("@/services/api/totp", () => ({
  classify_totp_error: () => null,
  get_totp_status: async () => ({ data: { enabled: false } }),
}));
vi.mock("@/services/crypto/auth_salt_guard", () => ({
  login_safety_error_key: () => null,
}));
vi.mock("@/services/crypto/key_manager", () => ({
  hash_email: async () => "user-hash",
  base64_to_array: () => new Uint8Array(4),
}));
vi.mock("@/services/crypto/login_proof", () => ({
  derive_current_account_proof: async () => "proof",
  read_kdf_version: () => 1,
  unpin_accounts: vi.fn(),
  user_hash_pin_key: () => "hash-key",
  user_id_pin_key: () => "id-key",
}));

const { DeleteAccountModal } = await import("./delete_account_modal");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

function type_into(id: string, value: string) {
  const input = document.getElementById(id) as HTMLInputElement;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

beforeEach(async () => {
  vi.clearAllMocks();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(
      <DeleteAccountModal is_open on_close={vi.fn()} on_deleted={vi.fn()} />,
    );
  });
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("DeleteAccountModal", () => {
  it("says how long you have to change your mind", () => {
    expect(document.body.textContent).toContain(
      "settings.delete_account_grace_note",
    );
  });

  it("clears the wrong password message when you type again", async () => {
    h.delete.mockResolvedValue({ server_code: "INVALID_CREDENTIALS" });
    type_into("delete-password", "wrong");
    type_into("delete-confirmation", "DELETE");

    const submit = Array.from(document.querySelectorAll("button")).find(
      (button) =>
        button.textContent?.trim() === "settings.delete_account_button",
    );

    await act(async () => submit!.click());
    await vi.waitFor(() =>
      expect(document.body.textContent).toContain(
        "settings.incorrect_password_error",
      ),
    );

    type_into("delete-password", "wrong again");
    expect(document.body.textContent).not.toContain(
      "settings.incorrect_password_error",
    );
  });
});
