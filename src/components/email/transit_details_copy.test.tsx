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
import type { ReactElement } from "react";

import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/lib/overlay_layer_stack", () => ({
  use_escape_layer: () => undefined,
}));
vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));
vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_full_datetime: () => "today" }),
}));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({ get_tag_by_token: () => undefined }),
}));
vi.mock("@/hooks/use_peer_profile", () => ({
  use_peer_profile: () => null,
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/common/safety_number/safety_number_notice", () => ({
  SafetyNumberNotice: () => null,
}));
vi.mock("@/components/mobile/mobile_bottom_sheet", () => ({
  MobileBottomSheet: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

const { MessageDetailsModal } = await import("./message_details_modal");
const { PopupEmailHeader } = await import("./popup/popup_email_header");
const { ViewerEmailHeader } = await import("./viewer_shared/email_header");
const { MobileMessageDetailsSheet } =
  await import("@/pages/mobile/mobile_detail_sheets");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ASTER_COPY = "common.encrypted_in_transit_from_aster";
const DEFAULT_COPY = "common.encrypted_in_transit_stored";
const SEALED_LABEL = "common.end_to_end_encrypted_label";

interface Source {
  sender_email?: string;
  system_origin?: boolean;
  is_external?: boolean;
  sender_identity?: string;
  e2e_verified?: boolean;
}

const t = (key: string) => key;

function message(source: Source) {
  return {
    id: "m1",
    item_type: "received",
    subject: "Subject",
    sender: "Aster",
    sender_name: "Aster",
    sender_email: "updates@astermail.org",
    to: [],
    cc: [],
    bcc: [],
    body: "",
    timestamp: "2026-12-01T10:00:00Z",
    is_read: true,
    is_starred: false,
    is_deleted: false,
    is_external: false,
    ...source,
  } as never;
}

const SURFACES: Record<string, (source: Source) => ReactElement> = {
  "message details": (source) => (
    <MessageDetailsModal
      is_open
      message={message(source)}
      on_close={() => {}}
    />
  ),
  "mobile message details": (source) => (
    <MobileMessageDetailsSheet
      format_detail={() => "today"}
      message={message(source)}
      on_close={() => {}}
      t={t}
    />
  ),
  "popup header": (source) => (
    <PopupEmailHeader
      email={message(source)}
      format_email_popup={() => "today"}
      is_fullscreen={false}
      is_hint_visible={() => true}
      label_tokens={[]}
      mail_item={message(source)}
      on_close={() => {}}
      t={t}
      thread_messages={[]}
      timestamp_date={{ current: null }}
    />
  ),
  "viewer header": (source) => (
    <ViewerEmailHeader
      copy_to_clipboard={() => {}}
      email={message(source)}
      format_email_detail={() => "today"}
      has_pq_protection={false}
      has_recipient_key={false}
      is_external={source.is_external ?? false}
      mail_item={message(source)}
      thread_messages={[]}
    />
  ),
};

let root: Root | null = null;

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  document.body.innerHTML = "";
});

function open_panel(node: ReactElement): string {
  const container = document.createElement("div");

  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root!.render(<MemoryRouter>{node}</MemoryRouter>));

  for (const button of [...document.querySelectorAll("button")]) {
    act(() => button.click());
    const text = document.body.textContent ?? "";

    if ([ASTER_COPY, DEFAULT_COPY, SEALED_LABEL].some((k) => text.includes(k)))
      return text;
  }

  throw new Error("no encryption panel opened");
}

describe.each(Object.entries(SURFACES))("transit copy in %s", (_, surface) => {
  it("explains a message the server marked as its own", () => {
    const text = open_panel(surface({ system_origin: true }));

    expect(text).toContain(ASTER_COPY);
    expect(text).toContain("common.protected_in_transit");
    expect(text).not.toContain(DEFAULT_COPY);
    expect(text).not.toContain(SEALED_LABEL);
  });

  it.each<[string, Source]>([
    ["an official looking address without the mark", {}],
    ["an outside message", { system_origin: true, is_external: true }],
    [
      "a sender that was not confirmed",
      { system_origin: true, sender_identity: "mismatch" },
    ],
  ])("keeps the default copy for %s", (_name, source) => {
    const text = open_panel(surface(source));

    expect(text).toContain(DEFAULT_COPY);
    expect(text).not.toContain(ASTER_COPY);
  });

  it("keeps the end-to-end copy for a sealed message", () => {
    const text = open_panel(
      surface({ system_origin: true, e2e_verified: true }),
    );

    expect(text).toContain(SEALED_LABEL);
    expect(text).not.toContain(ASTER_COPY);
  });
});

describe("message encryption panels", () => {
  it("pass the server mark at every mount", () => {
    const src_root = resolve(process.cwd(), "src");
    const mounts = readdirSync(src_root, { recursive: true, encoding: "utf8" })
      .filter((path) => path.endsWith(".tsx") && !path.includes(".test."))
      .flatMap((path) =>
        (
          readFileSync(join(src_root, path), "utf8").match(
            /<EncryptionInfoDropdown\b[\s\S]*?\/>/g,
          ) ?? []
        ).map((tag) => ({ path: path.replace(/\\/g, "/"), tag })),
      )
      .filter(
        ({ tag }) =>
          !tag.includes('context="attachments"') &&
          !tag.includes("description_key="),
      );
    const wired = mounts.filter(({ tag }) =>
      /\bsystem_origin=\{has_system_origin\(/.test(tag),
    );

    expect(mounts.map(({ path }) => path).sort()).toEqual([
      "components/email/email_detail/email_detail_body.tsx",
      "components/email/full_email_viewer.tsx",
      "components/email/message_details_modal.tsx",
      "components/email/popup/popup_email_header.tsx",
      "components/email/split_email_viewer.tsx",
      "components/email/viewer_shared/email_header.tsx",
      "pages/mobile/mobile_detail_sheets.tsx",
    ]);
    expect(wired).toEqual(mounts);
  });
});
