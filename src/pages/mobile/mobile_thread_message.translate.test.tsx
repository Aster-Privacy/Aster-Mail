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
import type { DecryptedThreadMessage } from "@/types/thread";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/components/email/sandboxed_email_renderer", () => ({
  get_cached_iframe_height: () => undefined,
  SandboxedEmailRenderer: () => null,
}));

vi.mock("@/components/email/pgp_password_prompt", () => ({
  PgpPasswordProtectedMessage: ({
    on_decrypted,
  }: {
    on_decrypted: (body: string) => void;
  }) => (
    <button data-testid="unlock" onClick={() => on_decrypted("Rechnung")} />
  ),
}));

vi.mock("@/components/email/banners/translation_banner", () => ({
  TranslationBanner: () => null,
}));

vi.mock("@/components/email/hooks/use_email_translation", () => ({
  use_email_translation: () => ({ on_document_ready: undefined }),
}));

vi.mock("@/lib/phishing_analyzer", () => ({
  analyze_email_content: () => new Promise(() => {}),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/hooks/use_alias_delivery", () => ({
  normalize_alias_candidates: () => "",
  use_alias_delivery: () => null,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => null,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: () => {} }));

const settings = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

const { DEFAULT_PREFERENCES } = await import("@/services/api/preferences");
const { PGP_PASSWORD_PROTECTED_SENTINEL, RATCHET_UNDECRYPTABLE_SENTINEL } =
  await import("@/utils/email_crypto");
const { RATCHET_PENDING_SENTINEL } = await import("@/utils/undecryptable_body");
const { use_can_translate } =
  await import("@/components/email/translation_request_store");
const { MobileThreadMessage } = await import("./mobile_thread_message");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const received: DecryptedThreadMessage = {
  id: "msg_1",
  item_type: "received",
  sender_name: "Example Billing",
  sender_email: "billing@example.com",
  subject: "Rechnung",
  body: "Rechnung",
  timestamp: "2026-10-01T07:12:00.000Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
  is_external: true,
};

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let can_translate = false;

function Menu(): null {
  can_translate = use_can_translate(received.id);

  return null;
}

async function render_message(
  message: DecryptedThreadMessage | null,
  is_expanded = true,
): Promise<void> {
  await act(async () => {
    root!.render(
      <>
        <Menu />
        {message && (
          <MobileThreadMessage
            format_detail={() => "Oct 1, 2026"}
            is_expanded={is_expanded}
            is_own_message={false}
            load_remote_content={false}
            message={message}
            on_forward={() => {}}
            on_open_menu={() => {}}
            on_reply={() => {}}
            on_toggle={() => {}}
            t={(key) => key}
          />
        )}
      </>,
    );
  });
}

beforeEach(() => {
  can_translate = false;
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

describe("MobileThreadMessage translation", () => {
  it("can be translated while the message is on screen", async () => {
    await render_message(received);
    expect(can_translate).toBe(true);

    await render_message(received, false);
    expect(can_translate).toBe(true);

    await render_message(null);
    expect(can_translate).toBe(false);
  });

  it("can be translated only after a locked message is unlocked", async () => {
    await render_message({
      ...received,
      body: `${PGP_PASSWORD_PROTECTED_SENTINEL}e30=`,
    });
    expect(can_translate).toBe(false);

    await act(async () =>
      container!
        .querySelector<HTMLButtonElement>('[data-testid="unlock"]')!
        .click(),
    );
    expect(can_translate).toBe(true);
  });

  it("asks for the password again when the locked text changes", async () => {
    const locked = (payload: string): DecryptedThreadMessage => ({
      ...received,
      body: `${PGP_PASSWORD_PROTECTED_SENTINEL}${payload}`,
    });
    const unlock_button = () =>
      container!.querySelector<HTMLButtonElement>('[data-testid="unlock"]');

    await render_message(locked("e30="));
    await act(async () => unlock_button()!.click());
    expect(unlock_button()).toBe(null);

    await render_message({ ...locked("e30="), is_starred: true });
    expect(unlock_button()).toBe(null);

    await render_message(locked("e31="));
    expect(unlock_button()).not.toBe(null);
    expect(can_translate).toBe(false);
  });

  it("cannot be translated before the text is available", async () => {
    await render_message({ ...received, body: RATCHET_PENDING_SENTINEL });
    expect(can_translate).toBe(false);
  });

  it("cannot be translated when it cannot be decrypted", async () => {
    await render_message({ ...received, body: RATCHET_UNDECRYPTABLE_SENTINEL });
    expect(can_translate).toBe(false);
  });

  it("cannot be translated when it has no text", async () => {
    await render_message({ ...received, body: "", html_content: undefined });
    expect(can_translate).toBe(false);
  });

  it("cannot be translated while the message is unavailable or deleted", async () => {
    await render_message({ ...received, body: "", payload_unavailable: true });
    expect(can_translate).toBe(false);

    await render_message({ ...received, is_deleted: true });
    expect(can_translate).toBe(false);
  });
});
