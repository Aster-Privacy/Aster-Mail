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
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  get: vi.fn(),
  update_preference: vi.fn(),
  preferences: {
    publish_to_wkd: false,
    publish_to_keyservers: false,
    auto_discover_keys: true,
    encrypt_emails: true,
    require_encryption: true,
  } as Record<string, unknown>,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: h.preferences,
    update_preference: h.update_preference,
  }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: h.get,
    put: vi.fn(() => Promise.resolve({ data: null })),
    post: vi.fn(() => Promise.resolve({ data: null })),
  },
}));

vi.mock("@/services/crypto/ensure_pgp_key_published", () => ({
  ensure_pgp_key_published: vi.fn(() => Promise.resolve({ ok: false })),
}));

vi.mock("@/services/api/keys", () => ({
  publish_key_to_wkd: vi.fn(),
  unpublish_key_from_wkd: vi.fn(),
  publish_key_to_keyserver: vi.fn(),
  get_keyserver_publication_status: vi.fn(() =>
    Promise.resolve({ data: null }),
  ),
  clear_external_key_cache: vi.fn(),
}));

vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => ({ sender_options: [], loading: false }),
}));

vi.mock("@/services/pgp_uid_service", () => ({
  ensure_identity_key_addresses: vi.fn(),
}));

import { use_encryption } from "./use_encryption";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("use_encryption settings loaded from the server", () => {
  let container: HTMLDivElement;
  let root: Root;
  let hook: ReturnType<typeof use_encryption> | null = null;

  function Harness() {
    hook = use_encryption();

    return null;
  }

  const load = async (server: Record<string, unknown>) => {
    h.get.mockImplementation((url: string) =>
      Promise.resolve(
        url === "/settings/v1/encryption"
          ? {
              data: {
                auto_discover_keys: true,
                ipfs_storage_enabled: false,
                keyserver_urls: [],
                ...server,
              },
            }
          : { data: null, error: "offline" },
      ),
    );
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root.render(<Harness />);
    });
    await act(async () => {
      await hook!.retry_load_encryption_data();
    });
  };

  const set_calls = (name: string) =>
    h.update_preference.mock.calls.filter(([key]) => key === name);

  beforeEach(() => {
    h.get.mockReset();
    h.update_preference.mockReset();
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it("keeps encryption on when the server reports it off", async () => {
    h.preferences.encrypt_emails = true;
    h.preferences.require_encryption = true;
    await load({ encrypt_by_default: false, require_encryption: false });

    expect(set_calls("encrypt_emails")).toEqual([]);
    expect(set_calls("require_encryption")).toEqual([]);
  });

  it("turns encryption on when the server reports it on", async () => {
    h.preferences.encrypt_emails = false;
    h.preferences.require_encryption = false;
    await load({ encrypt_by_default: true, require_encryption: false });

    const calls = set_calls("encrypt_emails");

    expect(calls.length).toBeGreaterThan(0);
    expect(calls.every((call) => call[1] === true)).toBe(true);
  });

  it("leaves encryption off when both sides are off", async () => {
    h.preferences.encrypt_emails = false;
    h.preferences.require_encryption = false;
    await load({ encrypt_by_default: false, require_encryption: false });

    expect(set_calls("encrypt_emails")).toEqual([]);
  });
});
