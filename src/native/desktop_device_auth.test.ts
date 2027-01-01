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
import { beforeEach, describe, expect, it, vi } from "vitest";

const invoke_mock = vi.fn();

vi.mock("@tauri-apps/api/core", () => ({
  invoke: (cmd: string, args?: Record<string, unknown>) =>
    invoke_mock(cmd, args),
}));

const post_mock = vi.fn();
const delete_mock = vi.fn();

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: (path: string, body: unknown) => post_mock(path, body),
    delete: (path: string) => delete_mock(path),
    set_dev_token: vi.fn(),
    set_csrf: vi.fn(),
    set_authenticated: vi.fn(),
  },
}));

const decrypt_vault_mock = vi.fn();

vi.mock("@/services/crypto/key_manager", () => ({
  decrypt_vault: (encrypted_vault: string, nonce: string, passphrase: string) =>
    decrypt_vault_mock(encrypted_vault, nonce, passphrase),
}));

const device_state = {
  device_id: null as string | null,
  identity: "identity-a",
};

function install_tauri(): void {
  (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__ = {};
}

beforeEach(() => {
  vi.resetModules();
  invoke_mock.mockReset();
  post_mock.mockReset();
  decrypt_vault_mock.mockReset();
  decrypt_vault_mock.mockResolvedValue({ identity_key: "identity" });
  delete_mock.mockReset();
  delete_mock.mockResolvedValue({ data: null, error: null });
  device_state.device_id = "device-1";
  device_state.identity = "identity-a";
  install_tauri();

  invoke_mock.mockImplementation(
    (cmd: string, args?: Record<string, unknown>) => {
      if (cmd === "device_get_pubkeys") {
        return Promise.resolve({
          device_id: device_state.device_id,
          ed25519_pk: device_state.identity,
          mlkem_pk: "mlkem",
          x25519_pk: "x25519",
          machine_name: "machine",
        });
      }
      if (cmd === "device_clear_session") {
        device_state.device_id = null;

        return Promise.resolve();
      }
      if (cmd === "device_clear_identity") {
        device_state.device_id = null;
        device_state.identity = "identity-b";

        return Promise.resolve();
      }
      if (cmd === "device_forget_account") {
        if (device_state.device_id === (args?.deviceId as string)) {
          device_state.device_id = null;
        }

        return Promise.resolve();
      }
      if (cmd === "device_set_id") {
        device_state.device_id = args?.deviceId as string;

        return Promise.resolve();
      }
      if (cmd === "device_unseal_vault_envelope") {
        if (args?.envelopeB64 === "broken") {
          return Promise.reject(new Error("bad envelope"));
        }

        return Promise.resolve();
      }
      if (cmd === "device_sign_challenge") return Promise.resolve("signature");
      if (cmd === "device_get_stored_passphrase") {
        return Promise.resolve("cGFzcw");
      }

      return Promise.resolve(null);
    },
  );

  post_mock.mockImplementation((path: string) => {
    if (path === "/core/v1/auth/device/challenge") {
      return Promise.resolve({
        data: { challenge_id: "challenge-1", nonce: "nonce" },
        error: null,
      });
    }
    if (path === "/core/v1/auth/device/login") {
      return Promise.resolve({
        data: {
          access_token: "token",
          csrf_token: "csrf",
          user_id: "account-1",
          encrypted_vault: "vault",
          vault_nonce: "vault-nonce",
        },
        error: null,
      });
    }

    return Promise.resolve({ data: null, error: "unexpected" });
  });
});

describe("desktop device session lifecycle", () => {
  it("signs in silently while a device session is stored", async () => {
    const module = await import("./desktop_device_auth");
    const events: string[] = [];
    const listener = () => events.push("success");

    window.addEventListener("astermail:device-login-success", listener);
    await module.init_desktop_device_auth();
    window.removeEventListener("astermail:device-login-success", listener);

    expect(events).toEqual(["success"]);
  });

  it("does not sign back in after the device session is cleared", async () => {
    const module = await import("./desktop_device_auth");

    await module.init_desktop_device_auth();
    await module.clear_device_session();

    const events: string[] = [];
    const success = () => events.push("success");
    const pairing = () => events.push("pairing");

    window.addEventListener("astermail:device-login-success", success);
    window.addEventListener("astermail:device-needs-pairing", pairing);
    await module.init_desktop_device_auth();
    window.removeEventListener("astermail:device-login-success", success);
    window.removeEventListener("astermail:device-needs-pairing", pairing);

    expect(events).toEqual(["pairing"]);
  });

  it("drops the stored passphrase when the session is cleared", async () => {
    const module = await import("./desktop_device_auth");

    await module.init_desktop_device_auth();
    await module.clear_device_session();

    expect(module.consume_pending_device_login()).toBeNull();
  });

  it("signs in with the account's own device id when one is stored", async () => {
    const module = await import("./desktop_device_auth");

    await module.init_desktop_device_auth("device-account-b");

    expect(post_mock).toHaveBeenCalledWith("/core/v1/auth/device/challenge", {
      device_id: "device-account-b",
    });
    expect(invoke_mock).toHaveBeenCalledWith("device_get_stored_passphrase", {
      deviceId: "device-account-b",
    });
    expect(module.consume_pending_device_login()?.device_id).toBe(
      "device-account-b",
    );
  });

  it("completes pairing without broadcasting a sign-in event", async () => {
    const module = await import("./desktop_device_auth");
    const events: string[] = [];
    const listener = () => events.push("success");

    window.addEventListener("astermail:device-login-success", listener);
    const result = await module.complete_device_pairing("device-2", "sealed", {
      kind: "skipped",
    });

    window.removeEventListener("astermail:device-login-success", listener);

    expect(events).toEqual([]);
    expect(result.error).toBeNull();
    expect(result.device_id).toBe("device-2");
    expect(device_state.device_id).toBe("device-2");
    expect(module.device_id_verified_for("account-1")).toBe("device-2");
    expect(result.passphrase).toBe("pass");
    expect(invoke_mock).toHaveBeenCalledWith("device_unseal_vault_envelope", {
      envelopeB64: "sealed",
      deviceId: "device-2",
      linkProof: null,
    });
    expect(decrypt_vault_mock).toHaveBeenCalledWith(
      "vault",
      "vault-nonce",
      "pass",
    );
    expect(module.consume_pending_device_login()).toBeNull();
  });

  it.each([
    { kind: "code", link_code: "ABCD2345", code: "ABCD-EFGH-JKLM-NPQR" },
    { kind: "secret", link_code: "ABCD2345", secret: "link-secret" },
  ] as const)("hands the $kind to the key store", async (verification) => {
    const module = await import("./desktop_device_auth");

    await module.complete_device_pairing("device-2", "sealed", verification);

    expect(invoke_mock).toHaveBeenCalledWith("device_unseal_vault_envelope", {
      envelopeB64: "sealed",
      deviceId: "device-2",
      linkProof: verification,
    });
  });

  it("stops before signing in and keeps stored accounts when the code is wrong", async () => {
    const fallback = invoke_mock.getMockImplementation();

    invoke_mock.mockImplementation(
      (cmd: string, args?: Record<string, unknown>) =>
        cmd === "device_unseal_vault_envelope"
          ? Promise.reject("device_link_proof_mismatch")
          : fallback?.(cmd, args),
    );
    const module = await import("./desktop_device_auth");
    const paired = vi.fn();

    window.addEventListener("astermail:device-paired", paired);
    const result = await module.complete_device_pairing("device-2", "sealed", {
      kind: "code",
      link_code: "ABCD2345",
      code: "ABCD-EFGH-JKLM-NPQR",
    });

    window.removeEventListener("astermail:device-paired", paired);

    expect(result.error).toBe(module.LINK_PROOF_MISMATCH);
    expect(result.login_response).toBeNull();
    expect(paired).not.toHaveBeenCalled();
    expect(post_mock).not.toHaveBeenCalled();
    expect(invoke_mock).not.toHaveBeenCalledWith(
      "device_forget_account",
      expect.anything(),
    );
    expect(device_state.device_id).toBe("device-1");
  });

  it("forgets the account when the passphrase does not open the vault", async () => {
    decrypt_vault_mock.mockRejectedValue(new Error("vault_decrypt_failed"));
    const module = await import("./desktop_device_auth");
    const { api_client } = await import("@/services/api/client");

    vi.mocked(api_client.set_dev_token).mockClear();

    const result = await module.complete_device_pairing("device-2", "sealed", {
      kind: "skipped",
    });

    expect(result.error).toBe("vault_decrypt_failed");
    expect(result.passphrase).toBeNull();
    expect(result.login_response).toBeNull();
    expect(invoke_mock).toHaveBeenCalledWith("device_forget_account", {
      deviceId: "device-2",
    });
    expect(device_state.device_id).toBe("device-1");
    expect(api_client.set_dev_token).not.toHaveBeenCalled();
    expect(module.device_id_verified_for("account-1")).toBeNull();
  });

  it("forgets the account when the login response carries no vault", async () => {
    post_mock.mockImplementation((path: string) =>
      Promise.resolve(
        path === "/core/v1/auth/device/challenge"
          ? { data: { challenge_id: "challenge-1", nonce: "nonce" }, error: null }
          : { data: { access_token: "token" }, error: null },
      ),
    );
    const module = await import("./desktop_device_auth");

    const result = await module.complete_device_pairing("device-2", "sealed", {
      kind: "skipped",
    });

    expect(result.error).toBe("vault_missing");
    expect(result.passphrase).toBeNull();
    expect(decrypt_vault_mock).not.toHaveBeenCalled();
    expect(invoke_mock).toHaveBeenCalledWith("device_forget_account", {
      deviceId: "device-2",
    });
  });

  it("offers every envelope version it can open when requesting a code", async () => {
    post_mock.mockResolvedValue({
      data: { code: "ABCD-1234", expires_in: 600 },
      error: null,
    });
    const module = await import("./desktop_device_auth");

    await module.request_device_code({
      device_id: null,
      ed25519_pk: "ed",
      mlkem_pk: "mlkem",
      x25519_pk: "x",
      machine_name: "machine",
    });

    expect(post_mock).toHaveBeenCalledWith("/core/v1/auth/device/code", {
      ed25519_pk: "ed",
      mlkem_pk: "mlkem",
      x25519_pk: "x",
      machine_name: "machine",
      envelope_versions: [2],
    });
  });

  it("sends the action key with the code request when it has one", async () => {
    post_mock.mockResolvedValue({
      data: { code: "ABCD-1234", expires_in: 600 },
      error: null,
    });
    const module = await import("./desktop_device_auth");

    await module.request_device_code({
      device_id: null,
      ed25519_pk: "ed",
      mlkem_pk: "mlkem",
      x25519_pk: "x",
      machine_name: "machine",
      action_pk: "action",
    });

    expect(post_mock).toHaveBeenCalledWith("/core/v1/auth/device/code", {
      ed25519_pk: "ed",
      mlkem_pk: "mlkem",
      x25519_pk: "x",
      machine_name: "machine",
      envelope_versions: [2],
      action_pk: "action",
    });
  });

  it("leaves saved devices untouched when the envelope cannot be opened", async () => {
    const module = await import("./desktop_device_auth");

    const result = await module.complete_device_pairing("device-2", "broken", {
      kind: "skipped",
    });

    expect(result.error).toBe("bad envelope");
    expect(device_state.device_id).toBe("device-1");
    expect(invoke_mock.mock.calls.map(([cmd]) => cmd)).not.toContain(
      "device_forget_account",
    );
    expect(invoke_mock).not.toHaveBeenCalledWith(
      "device_clear_session",
      undefined,
    );
  });

  it("forgets one account and lets the device pair again", async () => {
    const module = await import("./desktop_device_auth");

    await module.init_desktop_device_auth();
    await module.forget_device_account("device-1");

    expect(invoke_mock).toHaveBeenCalledWith("device_forget_account", {
      deviceId: "device-1",
    });

    const events: string[] = [];
    const pairing = () => events.push("pairing");

    window.addEventListener("astermail:device-needs-pairing", pairing);
    await module.init_desktop_device_auth();
    window.removeEventListener("astermail:device-needs-pairing", pairing);

    expect(events).toEqual(["pairing"]);
  });

  it("rotates the device identity when the identity is cleared", async () => {
    const module = await import("./desktop_device_auth");

    await module.init_desktop_device_auth();
    await module.clear_device_identity();

    const events: string[] = [];

    window.addEventListener("astermail:device-needs-pairing", ((
      event: Event,
    ) => {
      const detail = (event as CustomEvent<{ pubkeys: { ed25519_pk: string } }>)
        .detail;

      events.push(detail.pubkeys.ed25519_pk);
    }) as EventListener);
    await module.init_desktop_device_auth();

    expect(events).toEqual(["identity-b"]);
    expect(invoke_mock).toHaveBeenCalledWith(
      "device_clear_identity",
      undefined,
    );
  });
});

function fail_login_with(
  status: number | null,
  server_code?: string,
): void {
  post_mock.mockImplementation((path: string) => {
    if (path === "/core/v1/auth/device/challenge") {
      return Promise.resolve({
        data: { challenge_id: "challenge-1", nonce: "nonce" },
        error: null,
      });
    }
    if (path === "/core/v1/auth/device/login") {
      if (status === null) {
        return Promise.reject(new Error("network down"));
      }

      return Promise.resolve({
        data: null,
        error: "failed",
        status,
        server_code,
      });
    }

    return Promise.resolve({ data: null, error: "unexpected" });
  });
}

describe("device relogin decisions", () => {
  it("reports a signed in outcome when the device login succeeds", async () => {
    const module = await import("./desktop_device_auth");

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "signed_in",
    );
  });

  it("treats a 401 from the device login as a rejected pairing", async () => {
    fail_login_with(401);
    const module = await import("./desktop_device_auth");

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "rejected",
    );
  });

  it("treats a missing stored passphrase as a rejected pairing", async () => {
    const base = invoke_mock.getMockImplementation();

    invoke_mock.mockImplementation(
      (cmd: string, args?: Record<string, unknown>) => {
        if (cmd === "device_get_stored_passphrase") {
          return Promise.resolve(null);
        }

        return base?.(cmd, args);
      },
    );
    const module = await import("./desktop_device_auth");

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "rejected",
    );
  });

  it("keeps the pairing while the stored passphrase is sealed by a PIN", async () => {
    const base = invoke_mock.getMockImplementation();

    invoke_mock.mockImplementation(
      (cmd: string, args?: Record<string, unknown>) => {
        if (cmd === "device_get_stored_passphrase") {
          return Promise.reject("passphrase_pin_locked");
        }

        return base?.(cmd, args);
      },
    );
    const module = await import("./desktop_device_auth");
    const wait = vi.fn(() => Promise.resolve());

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "locked",
    );
    await expect(
      module.relogin_with_retries("device-1", () => false, wait),
    ).resolves.toBe("locked");
    expect(wait).not.toHaveBeenCalled();
    expect(
      invoke_mock.mock.calls.some(([cmd]) => cmd === "device_forget_account"),
    ).toBe(false);
  });

  it.each([429, 500, 502, 503, 403])(
    "keeps the pairing when the device login returns %i",
    async (status) => {
      fail_login_with(status);
      const module = await import("./desktop_device_auth");

      await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
        "unavailable",
      );
    },
  );

  it("keeps the pairing when the network fails", async () => {
    fail_login_with(null);
    const module = await import("./desktop_device_auth");

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "unavailable",
    );
  });

  it("keeps the pairing when the challenge request fails", async () => {
    post_mock.mockImplementation(() =>
      Promise.resolve({ data: null, error: "busy", status: 503 }),
    );
    const module = await import("./desktop_device_auth");

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "unavailable",
    );
  });

  it.each(["challenge", "login"])(
    "treats a removed device answer from the %s step as a rejected pairing",
    async (step) => {
      post_mock.mockImplementation((path: string) => {
        if (path === `/core/v1/auth/device/${step}`) {
          return Promise.resolve({
            data: null,
            error: "failed",
            status: 404,
            server_code: "DEVICE_REMOVED",
          });
        }

        return Promise.resolve({
          data: { challenge_id: "challenge-1", nonce: "nonce" },
          error: null,
        });
      });
      const module = await import("./desktop_device_auth");

      await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
        "rejected",
      );
    },
  );

  it.each([401, 403, 404, 410])(
    "keeps the pairing when the challenge request returns a bare %i",
    async (status) => {
      post_mock.mockImplementation(() =>
        Promise.resolve({ data: null, error: "failed", status }),
      );
      const module = await import("./desktop_device_auth");

      await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
        "unavailable",
      );
    },
  );

  it.each([404, 410])(
    "keeps the pairing when the device login returns a bare %i",
    async (status) => {
      fail_login_with(status);
      const module = await import("./desktop_device_auth");

      await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
        "unavailable",
      );
    },
  );

  it("forgets only after repeated rejections", async () => {
    fail_login_with(401);
    const module = await import("./desktop_device_auth");
    const wait = vi.fn(() => Promise.resolve());

    await expect(
      module.relogin_with_retries("device-1", () => false, wait),
    ).resolves.toBe("rejected");
    expect(wait).toHaveBeenCalledTimes(1);
  });

  it("asks to pair again at once when the account requires approved devices", async () => {
    fail_login_with(403, "GUARD_DEVICE_REQUIRED");
    const module = await import("./desktop_device_auth");
    const wait = vi.fn(() => Promise.resolve());

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "rejected",
    );
    post_mock.mockClear();
    await expect(
      module.relogin_with_retries("device-1", () => false, wait),
    ).resolves.toBe("rejected");
    expect(wait).not.toHaveBeenCalled();
    expect(
      post_mock.mock.calls.filter(
        ([path]) => path === "/core/v1/auth/device/login",
      ),
    ).toHaveLength(1);
  });

  it("keeps the pairing while an approved device waits to turn on", async () => {
    fail_login_with(403, "GUARD_DEVICE_PENDING");
    const module = await import("./desktop_device_auth");
    const wait = vi.fn(() => Promise.resolve());

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "guard_pending",
    );
    await expect(
      module.relogin_with_retries("device-1", () => false, wait),
    ).resolves.toBe("guard_pending");
    expect(wait).not.toHaveBeenCalled();
    expect(
      invoke_mock.mock.calls.some(([cmd]) => cmd === "device_forget_account"),
    ).toBe(false);
  });

  it("treats a plain 403 as transient", async () => {
    fail_login_with(403);
    const module = await import("./desktop_device_auth");

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "unavailable",
    );
  });

  it("never forgets when every attempt fails transiently", async () => {
    fail_login_with(429);
    const module = await import("./desktop_device_auth");
    const wait = vi.fn(() => Promise.resolve());

    await expect(
      module.relogin_with_retries("device-1", () => false, wait),
    ).resolves.toBe("unavailable");
    expect(wait).toHaveBeenCalledTimes(2);
  });

  it("does not forget when a rejection is followed by a transient error", async () => {
    let calls = 0;

    post_mock.mockImplementation((path: string) => {
      if (path === "/core/v1/auth/device/challenge") {
        return Promise.resolve({
          data: { challenge_id: "challenge-1", nonce: "nonce" },
          error: null,
        });
      }
      calls += 1;
      const status = calls % 2 === 1 ? 401 : 503;

      return Promise.resolve({ data: null, error: "failed", status });
    });
    const module = await import("./desktop_device_auth");

    await expect(
      module.relogin_with_retries(
        "device-1",
        () => false,
        () => Promise.resolve(),
      ),
    ).resolves.toBe("unavailable");
  });

  it("recovers when a later attempt succeeds", async () => {
    let calls = 0;

    post_mock.mockImplementation((path: string) => {
      if (path === "/core/v1/auth/device/challenge") {
        return Promise.resolve({
          data: { challenge_id: "challenge-1", nonce: "nonce" },
          error: null,
        });
      }
      calls += 1;
      if (calls === 1) {
        return Promise.resolve({ data: null, error: "busy", status: 429 });
      }

      return Promise.resolve({
        data: { access_token: "token", csrf_token: "csrf" },
        error: null,
      });
    });
    const module = await import("./desktop_device_auth");

    await expect(
      module.relogin_with_retries(
        "device-1",
        () => false,
        () => Promise.resolve(),
      ),
    ).resolves.toBe("signed_in");
  });

  it("stops retrying once cancelled", async () => {
    fail_login_with(503);
    const module = await import("./desktop_device_auth");

    await expect(
      module.relogin_with_retries(
        "device-1",
        () => true,
        () => Promise.resolve(),
      ),
    ).resolves.toBe("unavailable");
    expect(post_mock).not.toHaveBeenCalled();
  });
});

describe("resuming a PIN locked device login", () => {
  function seal_stored_passphrase(): void {
    const base = invoke_mock.getMockImplementation();

    invoke_mock.mockImplementation(
      (cmd: string, args?: Record<string, unknown>) => {
        if (cmd === "device_get_stored_passphrase") {
          return Promise.reject("passphrase_pin_locked");
        }

        return base?.(cmd, args);
      },
    );
  }

  function unlock_source(options: {
    locked: boolean;
    unlocks?: boolean;
    passphrase?: string | null;
  }) {
    return {
      is_locked: vi.fn(() => options.locked),
      wait_for_unlock: vi.fn(() => Promise.resolve(options.unlocks ?? true)),
      read_passphrase: vi.fn(() =>
        Promise.resolve(
          options.passphrase === undefined ? "pass" : options.passphrase,
        ),
      ),
    };
  }

  it("finishes the sign in with the unlocked passphrase instead of pairing again", async () => {
    seal_stored_passphrase();
    const module = await import("./desktop_device_auth");
    const source = unlock_source({ locked: true });

    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "locked",
    );
    const resumed = await module.resume_device_login_after_unlock(
      "account-1",
      source,
    );

    expect(source.wait_for_unlock).toHaveBeenCalledWith("account-1");
    expect(source.read_passphrase).toHaveBeenCalledWith("account-1");
    expect(resumed).toEqual({
      login_response: expect.objectContaining({
        encrypted_vault: "vault",
        vault_nonce: "vault-nonce",
      }),
      passphrase: "pass",
      device_id: "device-1",
    });
    expect(
      invoke_mock.mock.calls.some(([cmd]) => cmd === "device_forget_account"),
    ).toBe(false);
  });

  it("reads the passphrase at once when the app is already unlocked", async () => {
    seal_stored_passphrase();
    const module = await import("./desktop_device_auth");
    const source = unlock_source({ locked: false });

    await module.attempt_device_relogin("device-1");
    const resumed = await module.resume_device_login_after_unlock(
      "account-1",
      source,
    );

    expect(source.wait_for_unlock).not.toHaveBeenCalled();
    expect(resumed?.passphrase).toBe("pass");
  });

  it("gives up when the unlock is abandoned", async () => {
    seal_stored_passphrase();
    const module = await import("./desktop_device_auth");
    const source = unlock_source({ locked: true, unlocks: false });

    await module.attempt_device_relogin("device-1");

    await expect(
      module.resume_device_login_after_unlock("account-1", source),
    ).resolves.toBeNull();
    expect(source.read_passphrase).not.toHaveBeenCalled();
  });

  it("gives up when no passphrase is available after the unlock", async () => {
    seal_stored_passphrase();
    const module = await import("./desktop_device_auth");
    const source = unlock_source({ locked: true, passphrase: null });

    await module.attempt_device_relogin("device-1");

    await expect(
      module.resume_device_login_after_unlock("account-1", source),
    ).resolves.toBeNull();
  });

  it("has nothing to resume after a normal sign in", async () => {
    const module = await import("./desktop_device_auth");
    const source = unlock_source({ locked: true });

    await module.attempt_device_relogin("device-1");

    await expect(
      module.resume_device_login_after_unlock("account-1", source),
    ).resolves.toBeNull();
    expect(source.wait_for_unlock).not.toHaveBeenCalled();
  });

  it("drops the locked login once the device is forgotten", async () => {
    seal_stored_passphrase();
    const module = await import("./desktop_device_auth");
    const source = unlock_source({ locked: false });

    await module.attempt_device_relogin("device-1");
    await module.forget_device_account("device-1");

    await expect(
      module.resume_device_login_after_unlock("account-1", source),
    ).resolves.toBeNull();
  });

  it("names the locked account when the account list cannot be read", async () => {
    seal_stored_passphrase();
    const module = await import("./desktop_device_auth");

    expect(module.locked_device_login_account_id()).toBeNull();
    await module.attempt_device_relogin("device-1");
    expect(module.locked_device_login_account_id()).toBe("account-1");
  });

  it("asks for the PIN only while the passphrase is still locked", async () => {
    seal_stored_passphrase();
    const module = await import("./desktop_device_auth");
    const on_unlock_needed = vi.fn();

    await module.attempt_device_relogin("device-1");
    await module.resume_device_login_after_unlock(
      "account-1",
      unlock_source({ locked: true }),
      on_unlock_needed,
    );
    expect(on_unlock_needed).toHaveBeenCalledWith("account-1");

    on_unlock_needed.mockClear();
    await module.attempt_device_relogin("device-1");
    await module.resume_device_login_after_unlock(
      "account-1",
      unlock_source({ locked: false }),
      on_unlock_needed,
    );
    expect(on_unlock_needed).not.toHaveBeenCalled();
  });

  it("resumes only once", async () => {
    seal_stored_passphrase();
    const module = await import("./desktop_device_auth");
    const source = unlock_source({ locked: false });

    await module.attempt_device_relogin("device-1");
    await module.resume_device_login_after_unlock("account-1", source);

    await expect(
      module.resume_device_login_after_unlock("account-1", source),
    ).resolves.toBeNull();
  });
});

describe("explicit sign out flag", () => {
  it("is consumed once after a sign out", async () => {
    const module = await import("./desktop_device_auth");

    module.mark_explicit_sign_out();
    expect(module.take_explicit_sign_out()).toBe(true);
    expect(module.take_explicit_sign_out()).toBe(false);
  });

  it("is cleared when the user signs in again", async () => {
    const module = await import("./desktop_device_auth");

    module.mark_explicit_sign_out();
    module.clear_explicit_sign_out();
    expect(module.take_explicit_sign_out()).toBe(false);
  });

  it("is never set outside the desktop app", async () => {
    delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
    const module = await import("./desktop_device_auth");

    module.mark_explicit_sign_out();
    expect(module.take_explicit_sign_out()).toBe(false);
  });
});

describe("session expiry keeps the device paired", () => {
  it("keeps the pairing for a few expiries and then stops", async () => {
    const module = await import("./desktop_device_auth");
    const start = 1_000_000;

    expect(module.keep_pairing_after_session_expiry(start)).toBe(true);
    expect(module.keep_pairing_after_session_expiry(start + 1_000)).toBe(true);
    expect(module.keep_pairing_after_session_expiry(start + 2_000)).toBe(true);
    expect(module.keep_pairing_after_session_expiry(start + 3_000)).toBe(false);
  });

  it("allows another relogin once the window has passed", async () => {
    const module = await import("./desktop_device_auth");
    const start = 1_000_000;

    for (let i = 0; i < 3; i++) {
      module.keep_pairing_after_session_expiry(start + i);
    }

    expect(module.keep_pairing_after_session_expiry(start + 10 * 60_000)).toBe(
      true,
    );
  });

  it("never keeps a pairing outside the desktop app", async () => {
    delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
    const module = await import("./desktop_device_auth");

    expect(module.keep_pairing_after_session_expiry()).toBe(false);
  });

  it("leaves the device session alone when the pairing is kept", async () => {
    const module = await import("./desktop_device_auth");

    await module.release_device_after_sign_out({
      keep_pairing: true,
      keep_other_accounts: false,
      device_id: "device-1",
    });

    expect(invoke_mock.mock.calls.map((call) => call[0])).not.toContain(
      "device_clear_session",
    );
    expect(device_state.device_id).toBe("device-1");
    await expect(module.attempt_device_relogin("device-1")).resolves.toBe(
      "signed_in",
    );
  });

  it("forgets only the current account when others stay signed in", async () => {
    const module = await import("./desktop_device_auth");

    await module.release_device_after_sign_out({
      keep_pairing: false,
      keep_other_accounts: true,
      device_id: "device-1",
    });

    expect(invoke_mock).toHaveBeenCalledWith("device_forget_account", {
      deviceId: "device-1",
    });
    expect(invoke_mock.mock.calls.map((call) => call[0])).not.toContain(
      "device_clear_session",
    );
  });

  it("clears the device session when the pairing is not kept", async () => {
    const module = await import("./desktop_device_auth");

    await module.release_device_after_sign_out({
      keep_pairing: false,
      keep_other_accounts: false,
      device_id: "device-1",
    });

    expect(device_state.device_id).toBeNull();
  });

  it("keeps the pairing when another window reports a sign-out", async () => {
    const module = await import("./desktop_device_auth");

    expect(module.keep_pairing_after_sign_out("signed_out_elsewhere")).toBe(
      true,
    );
    expect(module.keep_pairing_after_sign_out("session_expired")).toBe(true);
    expect(module.keep_pairing_after_sign_out("session_ended")).toBe(true);
  });

  it("releases the pairing after inactivity or a revoked device", async () => {
    const module = await import("./desktop_device_auth");

    expect(module.keep_pairing_after_sign_out("inactivity")).toBe(false);
    expect(module.keep_pairing_after_sign_out("device_revoked")).toBe(false);
  });

  it("stops keeping the pairing after repeated sign-outs", async () => {
    const module = await import("./desktop_device_auth");
    const start = 1_000_000;

    expect(
      module.keep_pairing_after_sign_out("signed_out_elsewhere", start),
    ).toBe(true);
    expect(module.keep_pairing_after_sign_out("session_ended", start + 1)).toBe(
      true,
    );
    expect(
      module.keep_pairing_after_sign_out("session_expired", start + 2),
    ).toBe(true);
    expect(
      module.keep_pairing_after_sign_out("signed_out_elsewhere", start + 3),
    ).toBe(false);
  });
});

describe("erasing the device pairing", () => {
  it("revokes the paired device and the account's own device", async () => {
    const module = await import("./desktop_device_auth");

    const revoked = await module.revoke_paired_device(["device-2", null]);

    expect(revoked).toBe(2);
    expect(delete_mock.mock.calls.map((call) => call[0]).sort()).toEqual([
      "/core/v1/devices/device-1",
      "/core/v1/devices/device-2",
    ]);
  });

  it("does not build a request from a malformed device id", async () => {
    const module = await import("./desktop_device_auth");

    device_state.device_id = null;

    expect(await module.revoke_paired_device(["../accounts/x"])).toBe(0);
    expect(delete_mock).not.toHaveBeenCalled();
  });

  it("counts only the revocations the server accepted", async () => {
    const module = await import("./desktop_device_auth");

    delete_mock.mockResolvedValue({ data: null, error: "offline" });

    expect(await module.revoke_paired_device()).toBe(0);
  });

  it("removes the identity, the session, and the stored tokens", async () => {
    const module = await import("./desktop_device_auth");

    await module.erase_device_pairing();

    const commands = invoke_mock.mock.calls.map((call) => call[0]);

    expect(commands).toContain("device_refresh_token_clear");
    expect(commands).toContain("device_clear_identity");
    expect(device_state.device_id).toBeNull();
    expect(device_state.identity).toBe("identity-b");
  });

  it("cannot sign back in after the pairing is erased", async () => {
    const module = await import("./desktop_device_auth");

    await module.erase_device_pairing();
    post_mock.mockClear();

    const events: string[] = [];
    const listener = () => events.push("success");

    window.addEventListener("astermail:device-login-success", listener);
    await module.init_desktop_device_auth();
    window.removeEventListener("astermail:device-login-success", listener);

    expect(events).toEqual([]);
    expect(post_mock).not.toHaveBeenCalledWith(
      "/core/v1/auth/device/login",
      expect.anything(),
    );
  });

  it("still removes the identity when the token store fails", async () => {
    const module = await import("./desktop_device_auth");
    const fallback = invoke_mock.getMockImplementation();

    invoke_mock.mockImplementation(
      (cmd: string, args?: Record<string, unknown>) =>
        cmd === "device_refresh_token_clear"
          ? Promise.reject(new Error("locked"))
          : fallback?.(cmd, args),
    );

    await expect(module.erase_device_pairing()).rejects.toThrow("locked");
    expect(device_state.identity).toBe("identity-b");
  });

  it("does nothing outside the desktop app", async () => {
    delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
    const module = await import("./desktop_device_auth");

    expect(await module.revoke_paired_device(["device-2"])).toBe(0);
    await module.erase_device_pairing();

    expect(invoke_mock).not.toHaveBeenCalled();
    expect(delete_mock).not.toHaveBeenCalled();
  });
});

describe("device challenge format", () => {
  async function signed_version(challenge: Record<string, unknown>) {
    post_mock.mockImplementation((path: string) => {
      if (path === "/core/v1/auth/device/challenge") {
        return Promise.resolve({ data: challenge, error: null });
      }
      if (path === "/core/v1/auth/device/login") {
        return Promise.resolve({
          data: {
            access_token: "token",
            csrf_token: "csrf",
            encrypted_vault: "vault",
            vault_nonce: "vault-nonce",
          },
          error: null,
        });
      }

      return Promise.resolve({ data: null, error: "unexpected" });
    });

    const module = await import("./desktop_device_auth");

    await module.init_desktop_device_auth();

    const call = invoke_mock.mock.calls.find(
      ([cmd]) => cmd === "device_sign_challenge",
    );

    return call?.[1];
  }

  it("asks for the default format when the server names no version", async () => {
    expect(
      await signed_version({ challenge_id: "challenge-1", nonce: "nonce" }),
    ).toEqual({ nonceB64: "nonce", signatureVersion: null });
  });

  it("passes the version the server asks for", async () => {
    expect(
      await signed_version({
        challenge_id: "challenge-1",
        nonce: "nonce",
        signature_version: 2,
      }),
    ).toEqual({ nonceB64: "nonce", signatureVersion: 2 });
  });
});

describe("device ids stay with their own account", () => {
  it("never forgets the last paired account when no id is given", async () => {
    const module = await import("./desktop_device_auth");

    await module.forget_device_account(undefined);

    expect(invoke_mock).not.toHaveBeenCalledWith(
      "device_forget_account",
      expect.anything(),
    );
  });

  it("never reads another account's passphrase when no id is given", async () => {
    const module = await import("./desktop_device_auth");

    expect(await module.read_device_passphrase(undefined)).toBeNull();
    expect(invoke_mock).not.toHaveBeenCalledWith(
      "device_get_stored_passphrase",
      expect.anything(),
    );
  });

  it("does not borrow a device id that another account owns", async () => {
    vi.doMock("@/services/account_manager", () => ({
      get_all_accounts: async () => [{ id: "account-2" }],
      get_current_account_id: async () => "account-2",
      device_id_claimed_by_other_account: async (
        _account_id: string | null,
        device_id: string,
      ) => device_id === "device-1",
    }));
    const module = await import("./desktop_device_auth");

    expect(
      await module.resolve_current_account_device_id(null, "device-1"),
    ).toBeNull();
    expect(
      await module.resolve_current_account_device_id(null, "device-9"),
    ).toBe("device-9");
    expect(
      await module.resolve_current_account_device_id("device-2", "device-1"),
    ).toBe("device-2");
    vi.doUnmock("@/services/account_manager");
  });
});

describe("device login checks the account", () => {
  it("does not sign in as another account with a borrowed device", async () => {
    vi.doMock("@/services/account_manager", () => ({
      get_all_accounts: async () => [{ id: "account-2" }],
      get_current_account_id: async () => "account-2",
      device_id_claimed_by_other_account: async () => false,
    }));
    const module = await import("./desktop_device_auth");

    expect(await module.attempt_device_relogin("device-1")).toBe(
      "unavailable",
    );
    expect(module.device_id_verified_for("account-2")).toBeNull();
    expect(module.consume_pending_device_login()).toBeNull();
    vi.doUnmock("@/services/account_manager");
  });

  it("does not borrow the last paired device while other accounts exist", async () => {
    vi.doMock("@/services/account_manager", () => ({
      get_all_accounts: async () => [{ id: "account-1" }, { id: "account-2" }],
      get_current_account_id: async () => "account-2",
      device_id_claimed_by_other_account: async () => false,
    }));
    const module = await import("./desktop_device_auth");

    expect(
      await module.resolve_current_account_device_id(null, "device-1"),
    ).toBeNull();
    vi.doUnmock("@/services/account_manager");
  });

  it("remembers the device only for the account it signed in", async () => {
    vi.doMock("@/services/account_manager", () => ({
      get_all_accounts: async () => [{ id: "account-1" }],
      get_current_account_id: async () => "account-1",
      device_id_claimed_by_other_account: async () => false,
    }));
    const module = await import("./desktop_device_auth");

    expect(await module.attempt_device_relogin("device-1")).toBe("signed_in");
    expect(module.device_id_verified_for("account-1")).toBe("device-1");
    expect(module.device_id_verified_for("account-2")).toBeNull();
    vi.doUnmock("@/services/account_manager");
  });
});
