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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/ui/modal", () => ({
  Modal: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  ModalHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalTitle: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalDescription: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalBody: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalFooter: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));
vi.mock("@/hooks/use_totp_required", () => ({
  use_totp_required: () => ({
    totp_required: false,
    totp_unknown: false,
    totp_failed: false,
  }),
}));
vi.mock("@/native/invoke_bridge", () => ({ is_desktop: () => false }));
vi.mock("@/services/api/passkeys", () => ({
  is_passkey_supported: () => false,
}));
vi.mock("@/utils/open_link", () => ({ open_external: vi.fn() }));
vi.mock("@/services/api/webauthn", () => ({
  list_hardware_keys: vi.fn(async () => ({ data: { keys: [] } })),
  perform_step_up_webauthn_assertion: vi.fn(),
}));
vi.mock("@/services/guard/sign_action", () => ({
  build_step_up_proof: vi.fn(),
  passkey_step_up_proof: vi.fn(),
}));
vi.mock("@/services/api/step_up", () => ({
  derive_step_up_credentials: vi.fn(async () => ({ password_hash: "h" })),
}));

type PromptHandler = (
  purpose: string,
  submit: (credentials: unknown) => Promise<boolean>,
) => Promise<void | "replaced">;

const prompt: { handler: PromptHandler | null } = { handler: null };

vi.mock("@/services/crypto/key_publish_step_up", () => ({
  register_key_publish_prompt: (handler: PromptHandler) => {
    prompt.handler = handler;

    return () => {
      prompt.handler = null;
    };
  },
}));

import { KeyPublishPrompt } from "@/components/crypto/key_publish_prompt";

let root: Root;
let host: HTMLDivElement;

function password_input(): HTMLInputElement {
  return document.getElementById("step-up-password") as HTMLInputElement;
}

function type_password(value: string) {
  const input = password_input();
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  act(() => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function ask(purpose: string) {
  act(() => {
    void prompt.handler?.(purpose, async () => false);
  });
}

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => {
    root.render(<KeyPublishPrompt />);
  });
});

afterEach(() => {
  act(() => {
    root.unmount();
  });
  host.remove();
});

describe("KeyPublishPrompt", () => {
  it("starts empty when the next request has another purpose", () => {
    ask("identity_renewal");
    type_password("hunter22");
    expect(password_input().value).toBe("hunter22");

    ask("external_publish");

    expect(password_input().value).toBe("");
  });

  it("starts empty when the same purpose is asked again", () => {
    ask("identity_renewal");
    type_password("hunter22");

    ask("identity_renewal");

    expect(password_input().value).toBe("");
  });

  it("tells a replaced request apart from a canceled one", async () => {
    let first: Promise<void | "replaced"> | undefined;

    act(() => {
      first = prompt.handler?.("identity_repair", async () => false);
    });
    ask("identity_renewal");

    expect(await first).toBe("replaced");
  });
});
