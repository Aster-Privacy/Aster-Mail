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
import type { Email } from "@/types/email";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/components/email/pgp_password_prompt", () => ({
  PgpPasswordProtectedMessage: ({
    on_decrypted,
  }: {
    on_decrypted: (body: string) => void;
  }) => (
    <button data-testid="unlock" onClick={() => on_decrypted("Rechnung")} />
  ),
}));

vi.mock("@/components/email/sandboxed_email_renderer", () => ({
  SandboxedEmailRenderer: () => null,
}));

vi.mock("@/components/email/banners/translation_banner", () => ({
  TranslationBanner: () => null,
}));

vi.mock("@/components/email/hooks/use_email_translation", () => ({
  use_email_translation: () => ({
    on_document_ready: undefined,
    target_language: "en",
  }),
}));

vi.mock("@/lib/phishing_analyzer", () => ({
  analyze_email_content: () => new Promise(() => {}),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => null,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

const settings = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

const { PGP_PASSWORD_PROTECTED_SENTINEL } =
  await import("@/utils/email_crypto");
const { DEFAULT_PREFERENCES } = await import("@/services/api/preferences");
const { EmailViewerContent } = await import("./email_viewer_content");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  settings.preferences = { ...DEFAULT_PREFERENCES };
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

function locked_email(id: string, payload: string): Email {
  return {
    id,
    subject: "Your invoice",
    body: `${PGP_PASSWORD_PROTECTED_SENTINEL}${payload}`,
    sender: { name: "Example Billing", email: "billing@example.com" },
    recipients: [],
    timestamp: "2026-10-01T07:12:00.000Z",
    attachments: [],
    labels: [],
  } as unknown as Email;
}

function render_email(email: Email): void {
  act(() => {
    root!.render(<EmailViewerContent email={email} />);
  });
}

function unlock_button(): HTMLButtonElement | null {
  return container!.querySelector<HTMLButtonElement>('[data-testid="unlock"]');
}

describe("EmailViewerContent password unlock", () => {
  beforeEach(() => {
    render_email(locked_email("msg_1", "e30="));
    act(() => unlock_button()!.click());
  });

  it("stays open when the same locked text renders again", () => {
    render_email(locked_email("msg_1", "e30="));
    expect(unlock_button()).toBe(null);
  });

  it("asks for the password again when the locked text changes", () => {
    render_email(locked_email("msg_1", "e31="));
    expect(unlock_button()).not.toBe(null);
  });

  it("asks for the password again for another message with the same text", () => {
    render_email(locked_email("msg_2", "e30="));
    expect(unlock_button()).not.toBe(null);
  });
});
