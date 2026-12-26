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
import type { ApiResponse } from "@/services/api/client";

import { act, useSyncExternalStore } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PasskeySection } from "./passkey_section";
import { AccountProtectionScore } from "./account_protection_score";

import {
  SettingsCacheProvider,
  use_settings_cache,
} from "@/contexts/settings_cache_context";
import {
  list_hardware_keys,
  remove_hardware_key,
  type HardwareKeyInfo,
  type HardwareKeysListResponse,
} from "@/services/api/webauthn";
import {
  register_platform_passkey,
  register_security_key,
} from "@/services/api/passkeys";

vi.mock("@/native/invoke_bridge", () => ({ is_desktop: () => false }));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, vars?: Record<string, unknown>) =>
      vars ? `${key}:${JSON.stringify(vars)}` : key,
  }),
}));
vi.mock("@/contexts/auth_context", () => ({ use_auth: () => ({}) }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { account_security_banner_dismissed: false },
    update_preference: vi.fn(),
  }),
}));
vi.mock("@/contexts/auth/session_passphrase", () => ({
  get_session_passphrase: vi.fn(),
}));
vi.mock("@/services/api/account_key", () => ({
  get_account_key_capabilities: async () => ({ sealed_passkey_names: false }),
  peek_account_key_capabilities: () => ({ sealed_passkey_names: false }),
}));

vi.mock("@/services/api/webauthn", () => ({
  initiate_hardware_key_registration: vi.fn(),
  list_hardware_keys: vi.fn(),
  remove_hardware_key: vi.fn(),
  rename_hardware_key: vi.fn(),
}));
vi.mock("@/services/api/passkeys", () => ({
  register_platform_passkey: vi.fn(),
  register_security_key: vi.fn(),
  is_passkey_supported: () => true,
  is_platform_passkey_available: async () => true,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/components/settings/step_up_modal", () => ({
  StepUpModal: () => null,
}));
vi.mock("@/components/email/inbox/inbox_confirmation_dialog", () => ({
  ConfirmModal: ({
    show,
    on_confirm,
  }: {
    show: boolean;
    on_confirm: () => void;
  }) => (show ? <button onClick={on_confirm}>confirm-delete</button> : null),
}));

function ScoreFromCache() {
  const cache = use_settings_cache();
  const entry = useSyncExternalStore(cache.subscribe, () =>
    cache.get_entry<ApiResponse<HardwareKeysListResponse>>("passkey_list"),
  );

  return (
    <div data-testid="score">
      <AccountProtectionScore
        security_loaded
        block_remote_images={false}
        block_tracking_pixels={false}
        login_alerts_enabled={false}
        passkey_registered={(entry?.data?.data?.keys.length ?? 0) > 0}
        recovery_codes_saved={false}
        recovery_email_verified={false}
        strip_exif_on_compose={false}
        totp_enabled={false}
      />
    </div>
  );
}

const key: HardwareKeyInfo = {
  id: "key-1",
  name_encrypted: "Test passkey",
  type: "public-key",
  is_passkey: true,
  registered_at: "2026-10-07T00:00:00Z",
  last_used: null,
};

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

async function render() {
  await act(async () => {
    root.render(
      <SettingsCacheProvider>
        <ScoreFromCache />
        <PasskeySection />
      </SettingsCacheProvider>,
    );
  });
}

async function click(label: string) {
  const button = Array.from(container.querySelectorAll("button")).find(
    (candidate) => candidate.textContent === label,
  );

  expect(button, `Missing button: ${label}`).toBeDefined();
  await act(async () => button!.click());
}

function expect_score(percent: number) {
  const score = container.querySelector(
    '[data-testid="score"] button[data-percent]',
  );

  expect(score?.getAttribute("aria-label")).toContain(`"percent":${percent}`);
  expect(score?.getAttribute("data-percent")).toBe(String(percent));
}

beforeEach(() => {
  vi.resetAllMocks();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("passkey mutations update the protection score", () => {
  it.each([
    ["passkeys.add_passkey", register_platform_passkey],
    ["passkeys.add_security_key", register_security_key],
  ] as const)(
    "updates the score after %s succeeds",
    async (label, register) => {
      vi.mocked(list_hardware_keys)
        .mockResolvedValueOnce({ data: { keys: [] } })
        .mockResolvedValueOnce({ data: { keys: [key] } });
      vi.mocked(register).mockResolvedValue({
        data: { success: true, key_id: key.id },
      });
      await render();
      expect_score(0);

      await click(label);

      expect_score(25);
      expect(container.textContent).toContain(key.name_encrypted);
    },
  );

  it("updates the score immediately after deleting the last passkey", async () => {
    vi.mocked(list_hardware_keys).mockResolvedValue({ data: { keys: [key] } });
    vi.mocked(remove_hardware_key).mockResolvedValue({
      data: { success: true },
    });
    await render();
    expect_score(25);

    await click("common.delete");
    await click("confirm-delete");

    expect_score(0);
    expect(container.textContent).toContain("passkeys.no_passkeys");
    expect(list_hardware_keys).toHaveBeenCalledTimes(1);
  });

  it("preserves the score when deleting the last passkey fails", async () => {
    vi.mocked(list_hardware_keys).mockResolvedValue({ data: { keys: [key] } });
    vi.mocked(remove_hardware_key).mockResolvedValue({ error: "offline" });
    await render();

    await click("common.delete");
    await click("confirm-delete");

    expect_score(25);
    expect(container.textContent).toContain(key.name_encrypted);
  });
});
