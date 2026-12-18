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
import type { SenderOption } from "@/hooks/use_sender_aliases";

import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const sender_options_state: { value: SenderOption[] } = { value: [] };

vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => ({ sender_options: sender_options_state.value }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ data: { sender_id: null } })),
    put: vi.fn(async () => ({ data: {} })),
  },
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

const { resolve_primary_identity, use_primary_identity } = await import(
  "./primary_identity"
);
const { set_preferred_sender_id, clear_preferred_sender_local } = await import(
  "./preferred_sender"
);
const { set_display_sender_id, clear_display_address_local } = await import(
  "./display_address_preference"
);
const { api_client } = await import("@/services/api/client");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ACCOUNT_EMAIL = "nikola@astermail.org";

const OPTIONS: SenderOption[] = [
  {
    id: "primary",
    email: ACCOUNT_EMAIL,
    type: "primary",
    is_enabled: true,
  },
  {
    id: "domain-abc",
    email: "info@example.com",
    type: "domain",
    is_enabled: true,
  },
  {
    id: "alias-1",
    email: "shop@astermail.org",
    type: "alias",
    is_enabled: false,
  },
  {
    id: "ghost-1",
    email: "ghost@astermail.org",
    type: "ghost",
    is_enabled: true,
  },
];

describe("resolve_primary_identity", () => {
  it("returns the display address when one is set", () => {
    const identity = resolve_primary_identity(OPTIONS, "domain-abc", ACCOUNT_EMAIL);

    expect(identity.email).toBe("info@example.com");
    expect(identity.is_custom).toBe(true);
  });

  it("matches a display address id saved without the domain prefix", () => {
    expect(
      resolve_primary_identity(OPTIONS, "abc", ACCOUNT_EMAIL).email,
    ).toBe("info@example.com");
  });

  it("falls back to the sign-in address without a display address", () => {
    const identity = resolve_primary_identity(OPTIONS, null, ACCOUNT_EMAIL);

    expect(identity.email).toBe(ACCOUNT_EMAIL);
    expect(identity.is_custom).toBe(false);
  });

  it("ignores a disabled or ghost display address", () => {
    expect(
      resolve_primary_identity(OPTIONS, "alias-1", ACCOUNT_EMAIL).email,
    ).toBe(ACCOUNT_EMAIL);
    expect(
      resolve_primary_identity(OPTIONS, "ghost-1", ACCOUNT_EMAIL).email,
    ).toBe(ACCOUNT_EMAIL);
  });

  it("uses the sign-in address before sender options load", () => {
    expect(resolve_primary_identity([], "domain-abc", ACCOUNT_EMAIL).email).toBe(
      ACCOUNT_EMAIL,
    );
  });

  it("never shows another account's sender list during a switch", () => {
    const identity = resolve_primary_identity(
      OPTIONS,
      "domain-abc",
      "second@aster.cx",
    );

    expect(identity.email).toBe("second@aster.cx");
    expect(identity.is_custom).toBe(false);
    expect(identity.sender_option).toBeNull();
  });

  it("matches the account address without regard to case", () => {
    expect(
      resolve_primary_identity(OPTIONS, "domain-abc", "Nikola@AsterMail.org")
        .email,
    ).toBe("info@example.com");
  });
});

describe("use_primary_identity", () => {
  let root: Root | null = null;
  let container: HTMLDivElement | null = null;

  function Probe(): React.ReactElement {
    const identity = use_primary_identity(ACCOUNT_EMAIL);

    return <span>{identity.email}</span>;
  }

  beforeEach(() => {
    sender_options_state.value = OPTIONS;
    clear_preferred_sender_local();
    clear_display_address_local();
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    clear_preferred_sender_local();
    clear_display_address_local();
  });

  function mount(): HTMLDivElement {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root!.render(<Probe />);
    });

    return container;
  }

  it("follows the display address", async () => {
    vi.mocked(api_client.put).mockResolvedValueOnce({
      data: { display_sender_id: "domain-abc", entitled: true },
    } as never);
    const view = mount();

    expect(view.textContent).toBe(ACCOUNT_EMAIL);

    await act(async () => {
      await set_display_sender_id("domain-abc");
    });

    expect(view.textContent).toBe("info@example.com");

    vi.mocked(api_client.put).mockResolvedValueOnce({
      data: { display_sender_id: null, entitled: true },
    } as never);
    await act(async () => {
      await set_display_sender_id(null);
    });

    expect(view.textContent).toBe(ACCOUNT_EMAIL);
  });

  it("does not change when only the default sender changes", () => {
    const view = mount();

    act(() => {
      set_preferred_sender_id("domain-abc");
    });

    expect(view.textContent).toBe(ACCOUNT_EMAIL);
  });

  it("shows the sign-in address when the plan no longer includes it", async () => {
    vi.mocked(api_client.put).mockResolvedValueOnce({
      data: { display_sender_id: null, entitled: false },
    } as never);
    const view = mount();

    await act(async () => {
      await set_display_sender_id("domain-abc");
    });

    expect(view.textContent).toBe(ACCOUNT_EMAIL);
  });
});
