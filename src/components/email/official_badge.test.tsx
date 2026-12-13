//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/ui/popover", () => ({
  Popover: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  PopoverTrigger: ({ children }: { children: ReactNode }) => <>{children}</>,
  PopoverContent: () => null,
}));

const { OfficialBadge } = await import("./official_badge");
const { clear_ratchet_verification_status, record_message_sender_identity } =
  await import("@/services/crypto/ratchet_verification_status");
const {
  bind_message_sender_identity,
  clear_sender_identity_bindings,
  sender_identity_digest,
} = await import("@/services/crypto/sender_identity_binding");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

const sealed_body = '{"type":"double_ratchet","header":"h1","ciphertext":"c1"}';
const other_body = '{"type":"double_ratchet","header":"h2","ciphertext":"c2"}';

const system_mail = {
  id: "item-1",
  sender_email: "security@astermail.org",
  system_origin: true,
  is_external: false,
  sender_identity_digest: sender_identity_digest(sealed_body),
};

function checked(id: string, sender: string, raw: string): void {
  act(() => {
    bind_message_sender_identity(id, sender, raw);
    record_message_sender_identity(id, "verified");
  });
}

function render(sender: Record<string, unknown>): void {
  act(() => {
    root!.render(<OfficialBadge sender={sender} />);
  });
}

function badge(): Element | null {
  return container!.querySelector('img[src="/official_badge.webp"]');
}

beforeEach(() => {
  clear_ratchet_verification_status();
  clear_sender_identity_bindings();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  clear_ratchet_verification_status();
});

describe("OfficialBadge", () => {
  it("shows nothing for server-marked system mail with no client check", () => {
    render(system_mail);

    expect(badge()).toBeNull();
  });

  it("shows the badge once the client check passed for the message", () => {
    render(system_mail);
    checked("item-1", "security@astermail.org", sealed_body);

    expect(badge()).not.toBeNull();
  });

  it("gives no badge to a message that only reuses a checked item id", () => {
    checked("item-1", "friend@astermail.org", sealed_body);
    render({ ...system_mail, sender_identity_digest: undefined });

    expect(badge()).toBeNull();
  });

  it("gives no badge when the shown sender is not the checked sender", () => {
    checked("item-1", "friend@astermail.org", sealed_body);
    render(system_mail);

    expect(badge()).toBeNull();
  });

  it("gives no badge when the shown body is not the checked body", () => {
    checked("item-1", "security@astermail.org", other_body);
    render(system_mail);

    expect(badge()).toBeNull();
  });

  it("gives no badge for a verdict recorded without a binding", () => {
    act(() => {
      record_message_sender_identity("item-1", "verified");
    });
    render(system_mail);

    expect(badge()).toBeNull();
  });

  it("does not take a passed check from another message", () => {
    act(() => {
      record_message_sender_identity("item-2", "verified");
    });
    render(system_mail);

    expect(badge()).toBeNull();
  });

  it("keeps a doubt carried on the message over a passed check", () => {
    checked("item-1", "security@astermail.org", sealed_body);
    render({ ...system_mail, sender_identity: "mismatch" });

    expect(badge()).toBeNull();
  });
});
