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
import { act, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  account: "user-a",
  capabilities: vi.fn(),
  key: null as CryptoKey | null,
  names: [] as string[],
  sent: [] as { url: string; body: Record<string, unknown> }[],
  toast: vi.fn(),
}));

vi.mock("@/services/api/client", () => {
  const record = async (url: string, body: Record<string, unknown>) => {
    h.sent.push({ url, body });

    if (url.endsWith("/register/initiate")) {
      return {
        data: {
          challenge: "AAAA",
          challenge_token: "token",
          rp: { name: "Aster", id: "app.astermail.org" },
          user: { id: "user", name: "user", displayName: "user" },
          pubKeyCredParams: [{ type: "public-key", alg: -7 }],
          timeout: 60000,
          attestation: "none",
          authenticatorSelection: {
            residentKey: "discouraged",
            userVerification: "preferred",
          },
          excludeCredentials: [],
        },
      };
    }

    return { data: { key_id: "key-2", success: true } };
  };

  return {
    api_client: {
      get_expected_user_id: () => h.account,
      get: async (url: string) =>
        url.endsWith("/capabilities")
          ? h.capabilities()
          : {
              data: {
                keys: h.names.map((name, index) => ({
                  id: `key-${index + 1}`,
                  name_encrypted: name,
                  type: "public-key",
                  is_passkey: true,
                  registered_at: "2026-10-07T00:00:00Z",
                  last_used: null,
                })),
              },
            },
      post: record,
      put: record,
    },
  };
});
vi.mock("@/services/crypto/storage_write_key", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/storage_write_key")
  >()),
  get_storage_write_crypto_key: async () => h.key,
}));
vi.mock("@/services/api/passkey_window", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/passkey_window")>()),
  create_passkey_credential: async () => ({
    rawId: new Uint8Array([1, 2, 3]).buffer,
    type: "public-key",
    response: {
      attestationObject: new Uint8Array([4]).buffer,
      clientDataJSON: new Uint8Array([5]).buffer,
      getTransports: () => ["internal"],
    },
  }),
}));
vi.mock("@/native/invoke_bridge", async (import_original) => ({
  ...(await import_original<typeof import("@/native/invoke_bridge")>()),
  is_desktop: () => false,
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ current_account_id: "user-a" }),
}));
vi.mock("@/contexts/auth/session_passphrase", () => ({
  get_session_passphrase: vi.fn(async () => null),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: h.toast }));
vi.mock("@/components/settings/step_up_modal", () => ({
  StepUpModal: () => null,
}));
vi.mock("@/components/email/inbox/inbox_confirmation_dialog", () => ({
  ConfirmModal: () => null,
}));

import { HardwareKeysSection } from "./hardware_keys_section";
import { PasskeySection } from "./passkey_section";

import { SettingsCacheProvider } from "@/contexts/settings_cache_context";
import { reset_account_key_capabilities_cache } from "@/services/api/account_key";
import {
  open_passkey_name,
  SEALED_PASSKEY_NAME_PREFIX,
} from "@/services/crypto/passkey_name";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

function find_button(label: string) {
  return Array.from(document.body.querySelectorAll("button")).find(
    (button) =>
      !button.closest('[aria-hidden="true"]') &&
      (button.textContent?.trim() === label ||
        button.getAttribute("aria-label") === label),
  );
}

async function settle() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 20));
  });
}

async function mount(section: ReactElement) {
  await act(async () => {
    root.render(<SettingsCacheProvider>{section}</SettingsCacheProvider>);
  });
  await settle();
  await vi.waitFor(() => expect(container.textContent).toContain("Office key"));
}

async function click(label: string) {
  await vi.waitFor(() => expect(find_button(label)).toBeDefined());
  await act(async () => find_button(label)!.click());
  await settle();
}

async function type_into(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  await act(async () => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function completed_registrations() {
  return h.sent.filter((entry) => entry.url.endsWith("/register/complete"));
}

const sections = [
  { name: "PasskeySection", element: <PasskeySection /> },
  { name: "HardwareKeysSection", element: <HardwareKeysSection /> },
];

beforeEach(async () => {
  reset_account_key_capabilities_cache();
  h.capabilities.mockReset();
  h.capabilities.mockResolvedValue({ data: { sealed_passkey_names: false } });
  h.toast.mockReset();
  h.sent = [];
  h.account = "user-a";
  h.names = ["Office key"];
  h.key = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  vi.stubGlobal("PublicKeyCredential", {
    isUserVerifyingPlatformAuthenticatorAvailable: async () => true,
  });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

describe.each(sections)("$name rename control", ({ element }) => {
  it("is hidden while sealed names are off", async () => {
    await mount(element);

    expect(find_button("passkeys.rename")).toBeUndefined();
    expect(find_button("common.delete")).toBeDefined();
  });

  it("is hidden when the capability lookup returns an error", async () => {
    h.capabilities.mockResolvedValue({ error: "not found", status: 404 });
    await mount(element);

    expect(find_button("passkeys.rename")).toBeUndefined();
    expect(find_button("common.delete")).toBeDefined();
  });

  it("is hidden when the capability lookup throws", async () => {
    h.capabilities.mockRejectedValue(new Error("offline"));
    await mount(element);

    expect(find_button("passkeys.rename")).toBeUndefined();
    expect(find_button("common.delete")).toBeDefined();
  });

  it("is hidden until the capability is known, then appears", async () => {
    let answer: (value: unknown) => void = () => {};

    h.capabilities.mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );
    await mount(element);

    expect(find_button("passkeys.rename")).toBeUndefined();

    await act(async () => answer({ data: { sealed_passkey_names: true } }));
    await settle();

    expect(find_button("passkeys.rename")).toBeDefined();
  });

  it("is shown while sealed names are on and sends only a sealed name", async () => {
    h.capabilities.mockResolvedValue({ data: { sealed_passkey_names: true } });
    await mount(element);

    await click("passkeys.rename");
    await type_into(container.querySelector("input")!, "Desk key");
    await click("common.save");

    expect(h.sent).toHaveLength(1);
    expect(JSON.stringify(h.sent)).not.toContain("Desk key");
    expect(
      await open_passkey_name(h.sent[0].body.friendly_name as string),
    ).toBe("Desk key");
    expect(container.textContent).toContain("Desk key");
  });

  it("closes an open rename and hides the control once sealed names turn off", async () => {
    h.capabilities.mockResolvedValue({ data: { sealed_passkey_names: true } });
    await mount(element);
    await click("passkeys.rename");
    await type_into(container.querySelector("input")!, "Desk key");

    reset_account_key_capabilities_cache();
    h.capabilities.mockResolvedValue({ data: { sealed_passkey_names: false } });
    await click("common.save");

    expect(h.sent).toHaveLength(0);
    expect(container.querySelector("input")).toBeNull();
    expect(find_button("passkeys.rename")).toBeUndefined();
    expect(container.textContent).toContain("Office key");
  });
});

describe.each(sections)(
  "$name saving a name that was not edited",
  ({ element }) => {
    it.each([
      ["a name that can't be opened", 1],
      ["a readable name", 0],
    ])("sends nothing for %s", async (_case, row) => {
      h.capabilities.mockResolvedValue({
        data: { sealed_passkey_names: true },
      });
      h.names = ["Office key", SEALED_PASSKEY_NAME_PREFIX + "AAAA"];
      await mount(element);

      const rename_buttons = Array.from(
        container.querySelectorAll("button"),
      ).filter(
        (button) =>
          button.textContent?.trim() === "passkeys.rename" ||
          button.getAttribute("aria-label") === "passkeys.rename",
      );

      expect(rename_buttons).toHaveLength(2);
      await act(async () => rename_buttons[row].click());
      await click("common.save");

      expect(h.sent).toHaveLength(0);
      expect(h.toast).not.toHaveBeenCalled();
      expect(container.querySelector("input")).toBeNull();
      expect(container.textContent).toContain("Office key");
    });
  },
);

describe("names that belong to another account", () => {
  it("are not shown", async () => {
    h.account = "user-b";
    await act(async () => {
      root.render(
        <SettingsCacheProvider>
          <PasskeySection />
        </SettingsCacheProvider>,
      );
    });
    await settle();

    expect(container.textContent).not.toContain("Office key");
    expect(container.textContent).not.toContain("passkeys.no_passkeys");
  });
});

describe("adding a key whose name can't be sealed", () => {
  it.each(["passkeys.add_passkey", "passkeys.add_security_key"])(
    "adds the key and says the name was not saved for %s",
    async (label) => {
      await mount(<PasskeySection />);
      await click(label);
      await vi.waitFor(() =>
        expect(h.toast).toHaveBeenCalledWith("passkeys.name_not_saved", "info"),
      );

      expect(h.toast).toHaveBeenCalledWith(
        "passkeys.register_success",
        "success",
      );
      expect(completed_registrations()).toHaveLength(1);
      expect(completed_registrations()[0].body.name_encrypted).toBeNull();
    },
  );

  it.each(["passkeys.add_passkey", "passkeys.add_security_key"])(
    "says nothing about the name when it was sealed for %s",
    async (label) => {
      h.capabilities.mockResolvedValue({
        data: { sealed_passkey_names: true },
      });
      await mount(<PasskeySection />);
      await click(label);
      await vi.waitFor(() =>
        expect(h.toast).toHaveBeenCalledWith(
          "passkeys.register_success",
          "success",
        ),
      );

      expect(h.toast).not.toHaveBeenCalledWith(
        "passkeys.name_not_saved",
        "info",
      );
    },
  );

  async function add_named_key(name: string) {
    await mount(<HardwareKeysSection />);
    await click("settings.add_security_key");
    if (name) {
      await type_into(
        document.body.querySelector<HTMLInputElement>(
          'input[placeholder="settings.key_name_placeholder"]',
        )!,
        name,
      );
    }
    await click("common.continue");
    await vi.waitFor(() =>
      expect(h.toast).toHaveBeenCalledWith(
        "settings.security_key_registered",
        "success",
      ),
    );
  }

  it("adds the key without the typed name and says so", async () => {
    await add_named_key("Kitchen key");

    expect(h.toast).toHaveBeenCalledWith("passkeys.name_not_saved", "info");
    expect(completed_registrations()).toHaveLength(1);
    expect(completed_registrations()[0].body.name_encrypted).toBeNull();
    expect(JSON.stringify(h.sent)).not.toContain("Kitchen key");
  });

  it("says nothing when no name was typed or the typed name was sealed", async () => {
    await add_named_key("");
    expect(h.toast).toHaveBeenCalledTimes(1);

    await act(async () => root.unmount());
    root = createRoot(container);
    reset_account_key_capabilities_cache();
    h.capabilities.mockResolvedValue({ data: { sealed_passkey_names: true } });
    h.toast.mockReset();
    await add_named_key("Kitchen key");

    expect(h.toast).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(h.sent)).not.toContain("Kitchen key");
    expect(
      await open_passkey_name(
        completed_registrations()[1].body.name_encrypted as string,
      ),
    ).toBe("Kitchen key");
  });
});
