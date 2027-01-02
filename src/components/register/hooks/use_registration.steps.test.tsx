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
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  use_registration,
  type RegistrationClaimOptions,
  type UseRegistrationReturn,
} from "./use_registration";

const h = vi.hoisted(() => ({
  register_user: vi.fn(),
  login: vi.fn(),
  navigate: vi.fn(),
  update_preference: vi.fn(),
  auth: {} as Record<string, unknown>,
  location: {
    pathname: "/register",
    search: "",
    hash: "",
    state: null,
    key: "start",
  },
  t: (key: string) => key,
}));

vi.mock("react-router-dom", () => ({
  useNavigate: () => h.navigate,
  useLocation: () => h.location,
  useNavigationType: () => "PUSH",
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "light" }),
}));
vi.mock("@/contexts/auth_context", () => ({ use_auth: () => h.auth }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ update_preference: h.update_preference }),
}));
vi.mock("@/components/register/hooks/use_alias_chips", () => ({
  load_alias_suggestions: async () => [],
}));
vi.mock("@/components/register/hooks/use_import_progress", () => ({
  use_import_progress: () => null,
}));
vi.mock("@/services/api/aliases/matching_claim", async (original) => ({
  ...(await original<object>()),
  auto_claim_matching_addresses: async () => [],
}));
vi.mock("@/services/api/auth", async (original) => ({
  ...(await original<object>()),
  check_registration_availability: async () => ({ data: { available: true } }),
  register_user: h.register_user,
}));
vi.mock("@/services/crypto/key_manager", async (original) => ({
  ...(await original<object>()),
  RECOVERY_CODE_SET_SIZE: 6,
  hash_email: async () => "hash",
  derive_password_hash: async () => ({
    hash: "hash",
    salt: "salt",
    hash_v2: "hash",
  }),
  generate_identity_keypair: async () => ({
    public_key: "public",
    secret_key: "secret",
  }),
  generate_signed_prekey: async () => ({
    keypair: { public_key: "public", secret_key: "secret" },
    signature: "signature",
  }),
  generate_recovery_codes: () => ["code"],
  encrypt_vault: async () => ({ encrypted_vault: "vault", vault_nonce: "n" }),
  prepare_pgp_key_data: async () => ({}),
}));
vi.mock("@/services/crypto/recovery_key", async (original) => ({
  ...(await original<object>()),
  generate_recovery_key: () => new Uint8Array(32),
  encrypt_vault_backup: async () => ({
    encrypted_data: "backup",
    nonce: "n",
    salt: "salt",
  }),
  generate_all_recovery_shares: async () => [],
  clear_recovery_key: () => undefined,
}));
vi.mock("@/services/crypto/backup_unlocked_keys", () => ({
  build_backup_vault: async () => ({}),
}));
vi.mock("@/services/crypto/recovery_backup_coverage", () => ({
  backup_key_fingerprints_of: async () => [],
}));
vi.mock("@/services/crypto/prekey_service", () => ({
  check_and_replenish_prekeys: () => undefined,
}));
vi.mock("@/services/crypto/prekey_bundle_confirmation", () => ({
  keep_publishing_until_confirmed: async () => undefined,
}));
vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => null,
}));
vi.mock("@/services/crypto/openpgp_loader", () => ({
  is_crypto_module_load_error: () => false,
  preload_openpgp: () => undefined,
}));
vi.mock("@/services/crypto/ratchet_manager", () => ({
  generate_ratchet_keys: async () => ({
    identity_jwk: "a",
    identity_public: "b",
    signed_prekey_jwk: "c",
    signed_prekey_public: "d",
    pq_identity_secret: "e",
    pq_identity_public: "f",
    pq_identity_seed: "g",
  }),
  upload_prekey_bundle: async () => true,
}));

const PASSWORD = "Correct-horse-7";
const CLAIM: RegistrationClaimOptions = {
  claim_token: "claim-token",
  claim_username: "kim",
  claim_domain: "astermail.org",
};

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;
let reg: UseRegistrationReturn;
let steps: string[];

const Probe = ({ options }: { options?: RegistrationClaimOptions }) => {
  reg = use_registration(options);
  if (steps[steps.length - 1] !== reg.step) steps.push(reg.step);

  return null;
};

const open = async (options?: RegistrationClaimOptions) => {
  await act(async () => root.render(<Probe options={options} />));
  await act(async () => {
    if (!options) reg.set_username("lucas");
    reg.set_password(PASSWORD);
    reg.set_confirm_password(PASSWORD);
  });
};

const pass_time = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });

beforeEach(() => {
  vi.useFakeTimers();
  h.register_user.mockReset().mockResolvedValue({
    data: { user_id: "1", username: "lucas", email: "lucas@astermail.org" },
  });
  h.login.mockReset().mockResolvedValue(undefined);
  h.auth = {
    is_adding_account: false,
    set_is_adding_account: vi.fn(),
    is_authenticated: false,
    is_loading: false,
    is_completing_registration: false,
    current_account_id: null,
    login: h.login,
    vault: null,
    set_is_completing_registration: vi.fn(),
  };
  sessionStorage.clear();
  steps = [];
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("the step after the account is created", () => {
  it("is the mail source for a normal sign-up", async () => {
    await open();
    await act(async () => void reg.handle_address_submit("Lucas Moore"));
    await pass_time(3000);

    expect(steps).toEqual(["email", "generating", "source"]);
  });

  it("is the recovery codes for an invited family member", async () => {
    await open(CLAIM);
    await act(async () => void reg.handle_password_next());
    await pass_time(3000);

    expect(steps).toEqual(["password", "generating", "recovery_key"]);
  });

  it("is the recovery codes when the invite needed a recovery email", async () => {
    h.register_user.mockResolvedValueOnce({
      error: "needed",
      code: "RECOVERY_EMAIL_REQUIRED",
    });
    await open(CLAIM);
    await act(async () => void reg.handle_password_next());
    await pass_time(3000);
    expect(reg.step).toBe("recovery_email_gate");

    await act(async () => reg.set_recovery_email("kim@example.com"));
    await act(async () => reg.handle_recovery_email_gate_submit());

    expect(reg.step).toBe("recovery_key");
    expect(steps).not.toContain("source");
  });
});

describe("turning notifications off during setup", () => {
  it("also answers the question the inbox would ask", async () => {
    h.update_preference.mockClear();
    await open();
    await act(async () => reg.handle_setup_notifications_off());

    expect(h.update_preference).toHaveBeenCalledWith(
      "notification_banner_dismissed",
      true,
      true,
    );
  });
});

describe("the name on a new account", () => {
  it("is the one passed with the address", async () => {
    await open();
    await act(async () => void reg.handle_address_submit("Lucas Moore"));
    await pass_time(3000);

    expect(h.register_user).toHaveBeenCalledWith(
      expect.objectContaining({ display_name: "Lucas Moore" }),
    );
    expect(h.login.mock.calls[0][0]).toMatchObject({
      display_name: "Lucas Moore",
    });
  });
});

describe("sign-up from a gift link", () => {
  const finish_setup_from = async (path: string) => {
    window.history.replaceState(
      null,
      "",
      `/register?next=${encodeURIComponent(path)}`,
    );
    h.navigate.mockClear();
    await open();
    await act(async () => void reg.handle_address_submit("Lucas"));
    await pass_time(3000);
    await act(async () => reg.handle_setup_skip());
    await pass_time(20000);
  };

  afterEach(() => window.history.replaceState(null, "", "/"));

  it("returns to the gift instead of asking for a plan", async () => {
    await finish_setup_from("/gift/GIFT-AB12-CD34-EF56");

    expect(steps).not.toContain("plan_selection");
    expect(h.navigate).toHaveBeenCalledWith("/gift/GIFT-AB12-CD34-EF56", {
      replace: true,
    });
  });

  it("ignores a path that is not a gift code", async () => {
    await finish_setup_from("/gift/other");

    expect(reg.step).toBe("plan_selection");
    expect(h.navigate).not.toHaveBeenCalledWith(
      "/gift/other",
      expect.anything(),
    );
  });
});

describe("sign-up in a background tab", () => {
  it("keeps going when no animation frame runs", async () => {
    vi.stubGlobal("requestAnimationFrame", () => 0);
    await open();
    await act(async () => void reg.handle_address_submit("Lucas"));
    await pass_time(3000);

    expect(h.register_user).toHaveBeenCalledTimes(1);
    expect(reg.step).toBe("source");
  });
});
