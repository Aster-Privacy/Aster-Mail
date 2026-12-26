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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const LINK_ORIGIN = "https://app.link.test";
const SUPPORT_ORIGIN = "https://support.link.test";
const CHANNEL = "aster_account_link";
const FINGERPRINT = "9B16 AF79 0A6A E2F2 55D3";
const OTHER_FINGERPRINT = "0000 1111 2222 3333 4444";

function encode(length: number, value: number): string {
  return btoa(String.fromCharCode(...new Uint8Array(length).fill(value)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

const state = vi.hoisted(() => ({
  replies: [] as Array<Record<string, unknown>>,
  verify: vi.fn(),
  confirm: vi.fn(
    async (..._args: unknown[]): Promise<Record<string, unknown>> => ({
      data: {},
    }),
  ),
  seal: vi.fn(async () => new Uint8Array(8)),
  typed: "9B16 AF79 0A6A E2F2 55D3" as string | null,
  prompt: vi.fn(),
}));

vi.mock("./account_bridge_prompt", () => ({
  ask_device_fingerprint: state.prompt,
}));

vi.mock("@/services/account_manager", () => ({
  ACCOUNTS_CHANGED_EVENT: "aster:accounts_changed",
  accounts_storage_unreadable: () => false,
  get_all_accounts: async () => [
    {
      id: "acct_a",
      kind: "personal",
      refresh_token: null,
      user: {
        email: "acct_a@astermail.org",
        display_name: "acct_a",
        profile_color: null,
        profile_picture: null,
      },
    },
    {
      id: "acct_b",
      kind: "personal",
      refresh_token: "refresh_b",
      user: {
        email: "acct_b@astermail.org",
        display_name: "acct_b",
        profile_color: null,
        profile_picture: null,
      },
    },
  ],
  get_current_account_id: async () => "acct_a",
  remove_account: async () => ({ removed: true }),
  switch_account: async () => true,
  update_account_tokens: async () => undefined,
}));

vi.mock("@/contexts/auth/session_passphrase", () => ({
  clear_session_passphrase: async () => undefined,
  clear_stored_encrypted_vault: () => undefined,
  get_session_passphrase: async () => "passphrase",
  get_stored_encrypted_vault: () => "vault",
  has_stored_session_passphrase: () => true,
}));

vi.mock("@/contexts/auth/purge_local_data", () => ({
  purge_all_local_data: async () => undefined,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: async () => ({}),
    clear_auth_data: () => undefined,
  },
}));

vi.mock("@/services/api/client/helpers", () => ({
  API_BASE_URL: "https://api.link.test",
  CLIENT_PLATFORM_HEADER: "web",
  CLIENT_VAULT_LEVEL: "1",
  VAULT_LEVEL_HEADER: "X-Test-Level",
}));

vi.mock("@/services/api/devices", () => ({
  confirm_device_code: state.confirm,
  verify_device_code: state.verify,
}));

vi.mock("@/services/api/switch", () => ({
  unlink_account_device: async () => undefined,
}));

vi.mock("@/services/device_id", () => ({ get_device_id: () => null }));

vi.mock("@/services/session_timeout_service", () => ({
  clear_session_timeout_data: () => undefined,
}));

vi.mock("@/services/app_lock_store", () => ({
  clear_app_lock_config: () => undefined,
  clear_session_unlock: () => undefined,
}));

vi.mock("@/lib/support_return", () => ({
  account_link_origins: () => [LINK_ORIGIN],
  support_site_origins: () => [SUPPORT_ORIGIN],
}));

vi.mock("@/lib/crypto/device_envelope", async (original) => ({
  ...(await original<typeof import("@/lib/crypto/device_envelope")>()),
  seal_vault_key_for_device: state.seal,
}));

const fake_parent = {
  postMessage: (message: Record<string, unknown>) => {
    state.replies.push(message);
  },
};

Object.defineProperty(window, "parent", {
  configurable: true,
  value: fake_parent,
});

let remove_listeners: () => void;

afterEach(() => {
  remove_listeners();
  vi.unstubAllGlobals();
});

let next_id = 0;

async function ask(
  origin: string,
  payload: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  next_id += 1;
  const id = `preview_${next_id}`;

  window.dispatchEvent(
    new MessageEvent("message", {
      data: { channel: CHANNEL, id, ...payload },
      origin,
      source: fake_parent as unknown as Window,
    }),
  );

  await vi.waitFor(() => {
    expect(state.replies.some((reply) => reply.id === id)).toBe(true);
  });

  return state.replies.find((reply) => reply.id === id)!;
}

beforeEach(async () => {
  vi.resetModules();
  const listeners = vi.spyOn(window, "addEventListener");

  try {
    await import("./account_bridge");
  } finally {
    const registered = [...listeners.mock.calls];

    listeners.mockRestore();
    remove_listeners = () => {
      for (const [type, listener, options] of registered) {
        window.removeEventListener(type, listener, options);
      }
    };
  }
  sessionStorage.removeItem("aster_bridge_link_attempts");
  state.verify.mockReset();
  state.verify.mockResolvedValue({
    data: {
      ed25519_pk: encode(32, 1),
      mlkem_pk: encode(1184, 2),
      envelope_versions: [2],
      x25519_pk: encode(32, 3),
      machine_name: "desk",
    },
  });
  state.confirm.mockReset();
  state.confirm.mockResolvedValue({ data: {} });
  state.seal.mockClear();
  state.typed = FINGERPRINT;
  state.prompt.mockReset();
  state.prompt.mockImplementation(async () => state.typed);
});

describe("account bridge device fingerprint", () => {
  it("previews the device name without the fingerprint and without sealing", async () => {
    const reply = await ask(LINK_ORIGIN, {
      action: "link_preview",
      code: "code_one",
      account_id: "acct_a",
    });

    expect(reply).toMatchObject({ ok: true, machine_name: "desk" });
    expect(reply.fingerprint).toBeUndefined();
    expect(JSON.stringify(reply)).not.toContain("9B16");
    expect(state.seal).not.toHaveBeenCalled();
    expect(state.confirm).not.toHaveBeenCalled();
  });

  it("refuses to link when the keys no longer match the shown fingerprint", async () => {
    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_a",
      fingerprint: OTHER_FINGERPRINT,
    });

    expect(reply).toMatchObject({ ok: false, error: "fingerprint_mismatch" });
    expect(state.prompt).not.toHaveBeenCalled();
    expect(state.seal).not.toHaveBeenCalled();
    expect(state.confirm).not.toHaveBeenCalled();
  });

  it("reports a required update without opening the fingerprint prompt", async () => {
    state.verify.mockResolvedValueOnce({
      error: "Update Aster",
      server_code: "DEVICE_UPDATE_REQUIRED",
    });
    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_a",
      fingerprint: FINGERPRINT,
    });

    expect(reply).toMatchObject({ ok: false, error: "device_update_required" });
    expect(state.prompt).not.toHaveBeenCalled();
    expect(state.seal).not.toHaveBeenCalled();
    expect(state.confirm).not.toHaveBeenCalled();
  });

  it("links when the keys match the shown fingerprint", async () => {
    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_a",
      fingerprint: FINGERPRINT,
    });

    expect(reply.ok).toBe(true);
    expect(state.confirm).toHaveBeenCalledTimes(1);
  });

  it("asks the person to type the fingerprint before it seals", async () => {
    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_a",
    });

    expect(reply.ok).toBe(true);
    expect(state.prompt).toHaveBeenCalledTimes(1);
    expect(state.prompt.mock.invocationCallOrder[0]).toBeLessThan(
      state.seal.mock.invocationCallOrder[0],
    );
  });

  it("accepts the typed fingerprint in any case and spacing", async () => {
    state.typed = "9b16af790a6ae2f255d3";

    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_a",
      fingerprint: null,
    });

    expect(reply.ok).toBe(true);
  });

  it("does not trust a matching fingerprint from the page", async () => {
    state.typed = OTHER_FINGERPRINT;

    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_a",
      fingerprint: FINGERPRINT,
    });

    expect(reply).toMatchObject({ ok: false, error: "fingerprint_mismatch" });
    expect(state.seal).not.toHaveBeenCalled();
    expect(state.confirm).not.toHaveBeenCalled();
  });

  it("stops when the person cancels", async () => {
    state.typed = null;

    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_a",
    });

    expect(reply).toMatchObject({ ok: false, error: "declined" });
    expect(state.seal).not.toHaveBeenCalled();
    expect(state.confirm).not.toHaveBeenCalled();
  });

  it("does not count a cancel against the link allowance", async () => {
    state.typed = null;

    for (let attempt = 0; attempt < 4; attempt += 1) {
      const declined = await ask(LINK_ORIGIN, {
        action: "link",
        code: "code_one",
        account_id: "acct_a",
      });

      expect(declined).toMatchObject({ ok: false, error: "declined" });
    }

    state.typed = FINGERPRINT;

    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_a",
    });

    expect(reply).toMatchObject({ ok: true });
  });

  it("reports that the server wants a confirmation and sends nothing more", async () => {
    state.confirm.mockResolvedValue({
      error: "Confirm your identity to continue.",
      code: "FORBIDDEN",
      server_code: "STEP_UP_REQUIRED",
    });

    for (let attempt = 1; attempt <= 4; attempt += 1) {
      const reply = await ask(LINK_ORIGIN, {
        action: "link",
        code: "code_one",
        account_id: "acct_a",
      });

      expect(reply).toMatchObject({ ok: false, error: "step_up_required" });
      expect(state.confirm).toHaveBeenCalledTimes(attempt);
      expect(state.confirm.mock.calls[attempt - 1]).toHaveLength(2);
    }
  });

  it("reports the same answer for an account that is not the current one", async () => {
    const bodies: Record<string, unknown>[] = [];
    const json = (status: number, body: unknown) =>
      new Response(JSON.stringify(body), { status });

    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init: RequestInit) => {
        if (url.endsWith("/auth/refresh")) {
          return json(200, { csrf_token: "csrf", access_token: "access" });
        }
        if (url.endsWith("/device/code/verify")) {
          return json(200, {
            ed25519_pk: encode(32, 1),
            mlkem_pk: encode(1184, 2),
            envelope_versions: [2],
            x25519_pk: encode(32, 3),
            machine_name: "desk",
          });
        }
        bodies.push(JSON.parse(String(init.body)));

        return json(403, { code: "STEP_UP_REQUIRED" });
      }),
    );

    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_b",
    });

    expect(reply).toMatchObject({ ok: false, error: "step_up_required" });
    expect(bodies).toHaveLength(1);
    expect(Object.keys(bodies[0]).sort()).toEqual(["code", "sealed_envelope"]);
  });

  it("rejects a fingerprint that is not in the displayed format", async () => {
    const reply = await ask(LINK_ORIGIN, {
      action: "link",
      code: "code_one",
      account_id: "acct_a",
      fingerprint: "9b16af790a6ae2f255d3",
    });

    expect(reply).toMatchObject({ ok: false, error: "unsupported" });
    expect(state.verify).not.toHaveBeenCalled();
  });

  it("does not give a preview for keys it cannot fingerprint", async () => {
    state.verify.mockResolvedValue({
      data: {
        ed25519_pk: encode(32, 1),
        mlkem_pk: encode(64, 2),
        envelope_versions: [2],
        x25519_pk: encode(32, 3),
        machine_name: "desk",
      },
    });

    const reply = await ask(LINK_ORIGIN, {
      action: "link_preview",
      code: "code_one",
      account_id: "acct_a",
    });

    expect(reply.ok).toBe(false);
    expect(reply.fingerprint).toBeUndefined();
  });

  it("refuses to give the support site a preview", async () => {
    const reply = await ask(SUPPORT_ORIGIN, {
      action: "link_preview",
      code: "code_one",
      account_id: "acct_a",
    });

    expect(reply).toMatchObject({ ok: false, error: "unsupported" });
    expect(state.verify).not.toHaveBeenCalled();
  });
});
