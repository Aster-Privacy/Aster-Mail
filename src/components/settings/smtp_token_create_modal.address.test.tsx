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

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  key_bytes: new Uint8Array(32),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { get: h.get, post: h.post, patch: vi.fn(), delete: vi.fn() },
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  has_passphrase_in_memory: () => true,
  get_derived_encryption_key: () => h.key_bytes.slice(),
}));

vi.mock("@/services/crypto/storage_write_key", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/storage_write_key")
  >()),
  load_storage_write_key_bytes: async () => h.key_bytes.slice(),
  get_storage_write_crypto_key: async () =>
    crypto.subtle.importKey("raw", h.key_bytes, "AES-GCM", false, [
      "encrypt",
      "decrypt",
    ]),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

import { use_verified_domain_addresses } from "@/components/settings/hooks/use_verified_domain_addresses";
import { SmtpTokenCreateModal } from "@/components/settings/smtp_token_create_modal";
import {
  compute_address_hash,
  encrypt_address_field,
} from "@/services/api/domains";

const DOMAIN = "corp.example";

let container: HTMLDivElement;
let root: Root;
let stored_hash = "";

function Harness() {
  const { addresses } = use_verified_domain_addresses();

  return addresses.length > 0 ? (
    <SmtpTokenCreateModal
      addresses={addresses}
      is_open={true}
      on_close={() => {}}
      on_created={() => {}}
    />
  ) : null;
}

async function settle(done: () => boolean) {
  for (let attempt = 0; attempt < 100 && !done(); attempt++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
    });
  }
  expect(done()).toBe(true);
}

const body_text = () => document.body.textContent ?? "";

async function submit_form() {
  await act(async () => {
    root.render(<Harness />);
  });
  await settle(() => document.body.querySelector("#smtp-token-name") !== null);

  const input =
    document.body.querySelector<HTMLInputElement>("#smtp-token-name");

  await act(async () => {
    Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    )?.set?.call(input, "printer");
    input?.dispatchEvent(new Event("input", { bubbles: true }));
  });

  const submit = Array.from(document.body.querySelectorAll("button")).find(
    (button) => button.textContent?.includes("settings.smtp_token_generate"),
  );

  await act(async () => {
    submit?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  await settle(() => h.post.mock.calls.length > 0);
}

describe("smtp token create modal address", () => {
  beforeEach(async () => {
    h.get.mockReset();
    h.post.mockReset();
    h.key_bytes = new Uint8Array(32).fill(1);
    stored_hash = await compute_address_hash("sales", DOMAIN);
    h.key_bytes = new Uint8Array(32).fill(2);

    const sealed = await encrypt_address_field("sales");

    h.get.mockImplementation(async (path: string) =>
      path.endsWith("/addresses")
        ? {
            data: {
              total: 1,
              addresses: [
                {
                  id: "address-1",
                  domain_id: "domain-1",
                  encrypted_local_part: sealed.encrypted,
                  local_part_nonce: sealed.nonce,
                  local_part_hash: stored_hash,
                  is_enabled: true,
                  is_primary: false,
                  created_at: "2026-10-01T00:00:00Z",
                },
              ],
            },
          }
        : {
            data: {
              domains: [
                { id: "domain-1", domain_name: DOMAIN, status: "active" },
              ],
            },
          },
    );
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
  });

  it("creates a token for an address saved under an earlier key", async () => {
    h.post.mockImplementation(
      async (_path: string, body: { from_address_hash: string }) =>
        body.from_address_hash === stored_hash
          ? {
              data: {
                id: "token-1",
                selector: "abc",
                bound_address: `sales@${DOMAIN}`,
                token: "sample-app-pass",
                created_at: "2026-12-01T00:00:00Z",
                expires_at: null,
                smtp_settings: {
                  host: "smtp.example.org",
                  port: 587,
                  security: "STARTTLS",
                  username: "asmtp_abc",
                },
              },
            }
          : { error: "refused", code: "FORBIDDEN", server_code: "FORBIDDEN" },
    );

    expect(await compute_address_hash("sales", DOMAIN)).not.toBe(stored_hash);
    await submit_form();
    await settle(
      () =>
        body_text().includes("smtp_token_ready_title") ||
        body_text().includes("smtp_token_error"),
    );

    expect(h.post.mock.calls[0][1]).toMatchObject({
      from_address: `sales@${DOMAIN}`,
      from_address_hash: stored_hash,
    });
    expect(body_text()).toContain("settings.smtp_token_ready_title");
  });

  it.each([
    ["SMTP_TOKEN_PLAN_REQUIRED", "smtp_token_error_plan_required"],
    ["SMTP_TOKEN_LIMIT_REACHED", "smtp_token_error_limit_reached"],
    ["SMTP_TOKEN_UNAVAILABLE", "smtp_token_error_unavailable"],
    ["SMTP_TOKEN_ADDRESS_DISABLED", "smtp_token_error_address_disabled"],
    ["SMTP_TOKEN_ADDRESS_UNVERIFIED", "smtp_token_error_address_unverified"],
    ["FORBIDDEN", "smtp_token_error_forbidden"],
    [undefined, "smtp_token_error_forbidden"],
  ])("explains a refusal with code %s", async (server_code, key) => {
    h.post.mockResolvedValue({
      error: "refused",
      code: "FORBIDDEN",
      server_code,
    });

    await submit_form();
    await settle(() => body_text().includes("smtp_token_error"));

    expect(body_text()).toContain(`settings.${key}`);
  });

  it("keeps the client message for a refusal it already explains", async () => {
    h.post.mockResolvedValue({
      error: "confirm your recovery email",
      code: "FORBIDDEN",
      server_code: "VERIFICATION_REQUIRED",
    });

    await submit_form();
    await settle(() => body_text().includes("confirm your recovery email"));
  });
});
