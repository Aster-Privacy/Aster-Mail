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
import type { DecryptedExternalAccount } from "@/services/api/external_accounts";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const update_external_account = vi.fn();
const show_toast = vi.fn();

const i18n = { t: (key: string) => key };

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => i18n,
}));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => show_toast(...args),
}));
vi.mock("@/hooks/use_mail_stats", () => ({ invalidate_mail_stats: vi.fn() }));
const tags = {
  create_new_tag: vi.fn(),
  update_existing_tag: vi.fn(),
  state: { tags: [] },
};
const folders = { state: { folders: [] } };

vi.mock("@/hooks/use_tags", () => ({ use_tags: () => tags }));
vi.mock("@/hooks/use_folders", () => ({ use_folders: () => folders }));
vi.mock("@/services/external_folder_mirror", () => ({
  mirror_external_account_folders: vi.fn(async () => ({
    status: "ok",
    mapped: 0,
    failures: 0,
  })),
}));
vi.mock("@/services/sync_manager", () => ({
  start_sync_polling: vi.fn(),
  stop_sync_polling: vi.fn(),
  subscribe_sync_manager: () => () => undefined,
  is_syncing: () => false,
}));
vi.mock("@/services/api/external_accounts", () => ({
  list_external_accounts: vi.fn(async () => ({ data: [] })),
  create_external_account: vi.fn(),
  update_external_account: (...args: unknown[]) =>
    update_external_account(...args),
  toggle_external_account: vi.fn(),
  purge_external_account_mail: vi.fn(),
  delete_external_account: vi.fn(),
  trigger_sync: vi.fn(async () => ({ data: { success: false } })),
  get_sync_progress: vi.fn(),
  update_sync_settings: vi.fn(async () => ({ data: { success: true } })),
  update_advanced_settings: vi.fn(async () => ({ data: { success: true } })),
  get_connection_settings: vi.fn(async () => ({
    data: {
      host: "imap.gmail.com",
      port: 993,
      username: "person@gmail.com",
      use_tls: true,
      smtp_host: "smtp.gmail.com",
      smtp_port: 587,
      smtp_username: "person@gmail.com",
      has_password: true,
      has_smtp_password: true,
    },
  })),
  get_sync_settings: vi.fn(async () => ({
    data: { sync_frequency: "15m", sync_folders: ["INBOX"] },
  })),
  get_advanced_settings: vi.fn(async () => ({
    data: {
      tls_method: "auto",
      connection_timeout_seconds: 30,
      archive_sent_to_remote: false,
      delete_after_fetch: false,
    },
  })),
  test_external_connection: vi.fn(),
  test_smtp_connection: vi.fn(),
  list_account_folders: vi.fn(),
  list_oauth_folders: vi.fn(),
}));

let stored_account_json = "";

vi.mock("@/services/crypto/storage_write_key", () => ({
  get_storage_write_crypto_key: async () => ({}) as CryptoKey,
  get_storage_write_hmac_key: async () => ({}) as CryptoKey,
  verify_with_storage_lookup_keys: async () => true,
}));
vi.mock("@/services/crypto/legacy_ios_envelope", () => ({
  decrypt_with_ios_storage_keys: async () =>
    new TextEncoder().encode(stored_account_json).buffer,
}));

const { use_external_accounts } =
  await import("@/components/settings/hooks/use_external_accounts");
const { decrypt_account_data } =
  await import("@/services/api/external_accounts/crypto");

type Hook = ReturnType<typeof use_external_accounts>;

let container: HTMLDivElement;
let root: Root;
let hook: Hook;

function Probe() {
  hook = use_external_accounts();

  return null;
}

async function flush() {
  await act(async () => {
    for (let i = 0; i < 6; i++) await Promise.resolve();
  });
}

// An account added on Android without a label is stored with no
// label_name or label_color key. Decrypt it the way list_external_accounts
// does before the settings page sees it.
async function load_android_account(): Promise<DecryptedExternalAccount> {
  stored_account_json = JSON.stringify({
    email: "person@gmail.com",
    display_name: "person@gmail.com",
    created_at: "2026-12-01T00:00:00Z",
  });

  const data = await decrypt_account_data("AAAA", "AAAA");

  return {
    id: "account-id",
    account_token: "account-token",
    email: data.email,
    display_name: data.display_name,
    label_name: data.label_name,
    label_color: data.label_color,
    protocol: "imap",
    oauth_provider: null,
    is_enabled: true,
    is_verified: true,
    last_sync_at: null,
    last_sync_status: null,
    last_sync_error: null,
    needs_reauth: false,
    email_count: 0,
    created_at: "2026-12-01T00:00:00Z",
    updated_at: "2026-12-01T00:00:00Z",
  };
}

describe("use_external_accounts editing an Android account", () => {
  beforeEach(async () => {
    update_external_account.mockReset();
    update_external_account.mockResolvedValue({ data: { success: true } });
    show_toast.mockReset();

    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root.render(<Probe />);
    });
    await flush();
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it("saves an account with no label without asking for a color", async () => {
    const android_account = await load_android_account();

    await act(async () => {
      hook.handle_edit(android_account);
    });
    await flush();

    await act(async () => {
      await hook.handle_submit();
    });
    await flush();

    expect(show_toast).not.toHaveBeenCalledWith(
      "settings.label_color_invalid",
      expect.anything(),
    );
    expect(update_external_account).toHaveBeenCalledTimes(1);
    expect(update_external_account.mock.calls[0][4]).toBe("#3B82F6");
  });
});
