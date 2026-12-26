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
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const FOLDER_ID = "0f6a1c9e-2b4d-4c8a-9e1f-3a5b7c9d1e2f";
const PASSWORD = "correct horse battery staple";
const SERVER_MESSAGE = "Too many failed folder password attempts";

const hoisted = vi.hoisted(() => ({
  salt_b64: "",
  verify_folder_password: vi.fn(),
  change_folder_password: vi.fn(),
  remove_folder_password: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => {
  const i18n = {
    t: (key: string, params?: Record<string, string | number>) =>
      params ? `${key} ${JSON.stringify(params)}` : key,
  };

  return { use_i18n: () => i18n };
});

vi.mock("@/hooks/use_folders", () => {
  const folder = {
    id: "0f6a1c9e-2b4d-4c8a-9e1f-3a5b7c9d1e2f",
    folder_token: "folder_token_a",
    is_password_protected: true,
    password_set: true,
  };
  const api = { get_folder_by_id: () => folder };

  return { use_folders: () => api };
});

vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  emit_folders_changed: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ data: { password_salt: hoisted.salt_b64 } })),
  },
}));

vi.mock("@/services/api/folders", () => ({
  set_folder_password: vi.fn(),
  verify_folder_password: (...args: unknown[]) =>
    hoisted.verify_folder_password(...args),
  change_folder_password: (...args: unknown[]) =>
    hoisted.change_folder_password(...args),
  remove_folder_password: (...args: unknown[]) =>
    hoisted.remove_folder_password(...args),
  lock_folder_session: vi.fn(async () => ({ data: {} })),
}));

vi.mock("@/services/locked_folders", () => ({
  purge_locked_folder_local_caches: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/stored_key_readiness", () => ({
  get_stored_key_readiness: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/folder_key_pin_vault", () => ({
  current_folder_key_pin_level: () => 0,
  record_folder_key_pin: vi.fn(async () => undefined),
}));

import {
  use_protected_folder,
  type UseProtectedFolderResult,
} from "@/hooks/use_protected_folder";
import {
  array_to_base64,
  derive_password_keys,
  encrypt_folder_key,
  FOLDER_KEY_VERSION_LEGACY,
} from "@/services/crypto/folder_protection";

let container: HTMLDivElement;
let root: Root;
let hook: UseProtectedFolderResult;

function Harness() {
  hook = use_protected_folder(FOLDER_ID);

  return null;
}

function too_many_attempts(resets_at?: string) {
  return {
    error: SERVER_MESSAGE,
    code: "RATE_LIMIT_EXCEEDED",
    server_code: "RATE_LIMIT_EXCEEDED",
    status: 429,
    resets_at,
  };
}

function from_now(ms: number): string {
  return new Date(Date.now() + ms).toISOString();
}

async function open_folder(): Promise<void> {
  const salt = crypto.getRandomValues(new Uint8Array(32));
  const { encryption_key } = await derive_password_keys(PASSWORD, salt, false);
  const { encrypted, nonce } = await encrypt_folder_key(
    crypto.getRandomValues(new Uint8Array(32)),
    encryption_key,
  );

  hoisted.salt_b64 = array_to_base64(salt);
  hoisted.verify_folder_password.mockResolvedValueOnce({
    data: {
      verified: true,
      encrypted_folder_key: array_to_base64(encrypted),
      folder_key_nonce: array_to_base64(nonce),
      folder_key_version: FOLDER_KEY_VERSION_LEGACY,
      unlock_token: "token_a",
    },
  });

  let unlocked = false;

  await act(async () => {
    unlocked = await hook.unlock_folder(PASSWORD);
  });

  expect(unlocked).toBe(true);
}

const actions = [
  {
    name: "unlock",
    endpoint: hoisted.verify_folder_password,
    prepare: async () => undefined,
    run: () => hook.unlock_folder(PASSWORD),
  },
  {
    name: "change password",
    endpoint: hoisted.change_folder_password,
    prepare: open_folder,
    run: () => hook.change_password(PASSWORD, "another long passphrase"),
  },
  {
    name: "remove password",
    endpoint: hoisted.remove_folder_password,
    prepare: open_folder,
    run: () => hook.remove_password(PASSWORD),
  },
];

beforeEach(() => {
  hoisted.salt_b64 = array_to_base64(
    crypto.getRandomValues(new Uint8Array(32)),
  );
  hoisted.verify_folder_password.mockReset();
  hoisted.change_folder_password.mockReset();
  hoisted.remove_folder_password.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root.render(createElement(Harness));
  });
});

afterEach(() => {
  act(() => {
    hook.lock_folder();
    root.unmount();
  });
  container.remove();
});

describe.each(actions)(
  "too many folder password attempts on $name",
  ({ endpoint, prepare, run }) => {
    async function error_for(response: unknown): Promise<string | null> {
      await prepare();
      endpoint.mockClear();
      endpoint.mockResolvedValue(response);

      let succeeded = true;

      await act(async () => {
        succeeded = await run();
      });

      expect(succeeded).toBe(false);
      expect(endpoint).toHaveBeenCalledTimes(1);

      return hook.error;
    }

    it("says how long to wait", async () => {
      const resets_at = from_now(11.5 * 60 * 1000);

      expect(await error_for(too_many_attempts(resets_at))).toBe(
        'errors.folder_password_wait {"time":"12m"}',
      );
    });

    it("shows a plain message when there is no usable time", async () => {
      expect(await error_for(too_many_attempts())).toBe("errors.rate_limited");
    });

    it("shows a plain message when the time has passed", async () => {
      expect(await error_for(too_many_attempts(from_now(-60_000)))).toBe(
        "errors.rate_limited",
      );
    });

    it("shows a plain message when the time is unreadable", async () => {
      expect(await error_for(too_many_attempts("soon"))).toBe(
        "errors.rate_limited",
      );
    });
  },
);

describe("a wrong folder password", () => {
  it("still shows the wrong password message on unlock", async () => {
    hoisted.verify_folder_password.mockResolvedValue({
      data: { verified: false },
    });

    await act(async () => {
      await hook.unlock_folder(PASSWORD);
    });

    expect(hook.error).toBe("errors.wrong_folder_password");
  });

  it.each([
    { ...actions[1], text: "common.failed_to_change_folder_password" },
    { ...actions[2], text: "common.failed_to_remove_folder_password" },
  ])("keeps the current message on $name", async (action) => {
    await action.prepare();
    action.endpoint.mockResolvedValue({
      error: "Invalid credentials",
      code: "UNAUTHORIZED",
      server_code: "INVALID_CREDENTIALS",
      status: 401,
    });

    await act(async () => {
      await action.run();
    });

    expect(hook.error).toBe(action.text);
  });
});
