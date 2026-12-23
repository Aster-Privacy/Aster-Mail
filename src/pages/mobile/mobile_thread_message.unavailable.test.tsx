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

const events = vi.hoisted(() => ({
  emit_refresh_requested: vi.fn(),
  emit_mail_soft_refresh: vi.fn(),
}));

vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  ...events,
}));

vi.mock("@/components/email/sandboxed_email_renderer", () => ({
  get_cached_iframe_height: () => undefined,
  SandboxedEmailRenderer: () => null,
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
  use_auth: () => ({ vault: null, user: null }),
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
const { MobileThreadMessage } = await import("./mobile_thread_message");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const unopened: DecryptedThreadMessage = {
  id: "msg_1",
  item_type: "received",
  sender_name: "common.unknown_sender",
  sender_email: "",
  subject: "common.unable_to_decrypt",
  body: "",
  timestamp: "2026-09-23T10:13:00.000Z",
  is_read: true,
  is_starred: false,
  is_deleted: false,
  is_external: false,
};

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function render_message(
  message: DecryptedThreadMessage,
  is_expanded = true,
): Promise<void> {
  await act(async () => {
    root!.render(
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
      />,
    );
  });
}

beforeEach(() => {
  events.emit_refresh_requested.mockReset();
  events.emit_mail_soft_refresh.mockReset();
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

describe.each([
  [
    "cannot be opened",
    { decrypt_failed: true },
    "common.failed_to_decrypt_email",
    "common.unable_to_decrypt",
  ],
  [
    "is temporarily unavailable",
    { payload_unavailable: true },
    "common.message_temporarily_unavailable",
    "common.message_temporarily_unavailable",
  ],
])("MobileThreadMessage that %s", (_name, flags, notice, preview) => {
  it("shows a notice and a retry", async () => {
    await render_message({ ...unopened, ...flags });
    expect(container!.textContent).toContain(notice);

    const button = Array.from(container!.querySelectorAll("button")).find(
      (node) => node.textContent === "common.unavailable_try_again",
    );

    expect(button).toBeDefined();
    act(() => button!.click());
    expect(events.emit_refresh_requested).toHaveBeenCalledTimes(1);
    expect(events.emit_mail_soft_refresh).toHaveBeenCalledTimes(1);
  });

  it("explains itself while collapsed", async () => {
    await render_message({ ...unopened, ...flags }, false);
    expect(container!.textContent).toContain(preview);
  });
});
