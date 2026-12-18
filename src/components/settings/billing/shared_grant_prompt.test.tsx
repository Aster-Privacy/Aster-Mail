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
import type { PendingSharedGrant } from "@/services/shared_grant_confirmation";

import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      params ? `${key} ${JSON.stringify(params)}` : key,
    language: "en",
  }),
}));

const { SharedGrantPrompt, SHARED_GRANT_ARM_DELAY_MS } =
  await import("./shared_grant_prompt");
const {
  review_shared_grant,
  confirmed_granter_fingerprint,
  accept_shared_grant,
} = await import("@/services/shared_grant_confirmation");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

const FINGERPRINT = "a1b2c3d4e5f60718293a4b5c6d7e8f9012345678";
const OLD_FINGERPRINT = "ffeeddccbbaa00998877665544332211ffeeddcc";
const OTHER_FINGERPRINT = "0123456789abcdef0123456789abcdef01234567";
const ARM_WAIT = { timeout: 4000, interval: 50 };

function pending(
  overrides: Partial<PendingSharedGrant> = {},
): PendingSharedGrant {
  return {
    viewer_id: "bob-1",
    mailbox_user_id: "mailbox-user-1",
    mailbox_email: "team@astermail.org",
    granter_email: "alice@astermail.org",
    fingerprint: FINGERPRINT,
    ...overrides,
  };
}

function testid_text(id: string): string | null {
  const text = document.body.querySelector(
    `[data-testid="${id}"]`,
  )?.textContent;

  return text === undefined || text === null
    ? null
    : text.replace(/\s/g, "").toLowerCase();
}

async function click(button: HTMLButtonElement) {
  await act(async () => {
    button.click();
  });
}

async function click_when_armed(text: string) {
  await vi.waitFor(
    () => expect(button_with(text).disabled).toBe(false),
    ARM_WAIT,
  );
  await click(button_with(text));
}

function button_with(text: string): HTMLButtonElement {
  const button = Array.from(
    document.body.querySelectorAll<HTMLButtonElement>("button"),
  ).find((candidate) => candidate.textContent?.includes(text));

  if (!button) throw new Error(`no button for ${text}`);

  return button;
}

const ACCEPT = "shared_mailboxes.granter_prompt_accept";

async function wait_past_arm_delay() {
  await act(async () => {
    await new Promise((done) =>
      setTimeout(done, SHARED_GRANT_ARM_DELAY_MS + 600),
    );
  });
}

async function mount() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(<SharedGrantPrompt />);
  });
}

async function start_review(
  grant: PendingSharedGrant,
  accept_text = "shared_mailboxes.granter_prompt_accept",
) {
  let review: Promise<boolean> = Promise.resolve(false);

  await act(async () => {
    review = review_shared_grant(grant);
  });
  await vi.waitFor(() => button_with(accept_text));

  return { review };
}

async function mount_and_review(grant: PendingSharedGrant = pending()) {
  await mount();

  return start_review(grant);
}

describe("shared mailbox granter prompt", () => {
  afterEach(async () => {
    await act(async () => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    localStorage.clear();
  });

  it("names the granter, the mailbox, and the key fingerprint", async () => {
    const { review } = await mount_and_review();
    const text = document.body.textContent ?? "";

    expect(text).toContain("alice@astermail.org");
    expect(text).toContain("team@astermail.org");
    expect(testid_text("shared-grant-fingerprint")).toBe(FINGERPRINT);

    await act(async () => {
      button_with("shared_mailboxes.granter_prompt_decline").click();
    });
    expect(await review).toBe(false);
  }, 30000);

  it("records the shown fingerprint for the granter only after Accept", async () => {
    const { review } = await mount_and_review();

    expect(confirmed_granter_fingerprint("bob-1", "alice@astermail.org")).toBe(
      null,
    );
    await click_when_armed("shared_mailboxes.granter_prompt_accept");

    expect(await review).toBe(true);
    expect(confirmed_granter_fingerprint("bob-1", "alice@astermail.org")).toBe(
      FINGERPRINT,
    );
  }, 30000);

  it("records nothing on Decline", async () => {
    const { review } = await mount_and_review();

    await act(async () => {
      button_with("shared_mailboxes.granter_prompt_decline").click();
    });

    expect(await review).toBe(false);
    expect(
      confirmed_granter_fingerprint("bob-1", "alice@astermail.org"),
    ).toBeNull();
  }, 30000);

  it("ignores Accept clicks that arrive as soon as the prompt opens", async () => {
    const { review } = await mount_and_review();
    let settled = false;

    void review.then(() => {
      settled = true;
    });

    await click(button_with("shared_mailboxes.granter_prompt_accept"));
    await click(button_with("shared_mailboxes.granter_prompt_accept"));

    expect(settled).toBe(false);
    expect(
      confirmed_granter_fingerprint("bob-1", "alice@astermail.org"),
    ).toBeNull();

    await click(button_with("shared_mailboxes.granter_prompt_decline"));
    expect(await review).toBe(false);
  }, 30000);

  it("does not carry a double click into the next prompt", async () => {
    await mount();
    const { review: first } = await start_review(pending());
    const second_grant = pending({
      mailbox_user_id: "mailbox-user-2",
      mailbox_email: "sales@astermail.org",
      granter_email: "carol@astermail.org",
      fingerprint: OTHER_FINGERPRINT,
    });
    let second: Promise<boolean> = Promise.resolve(false);

    await click_when_armed("shared_mailboxes.granter_prompt_accept");
    expect(await first).toBe(true);

    await act(async () => {
      second = review_shared_grant(second_grant);
    });
    await vi.waitFor(() =>
      expect(testid_text("shared-grant-fingerprint")).toBe(OTHER_FINGERPRINT),
    );
    await click(button_with("shared_mailboxes.granter_prompt_accept"));

    expect(
      confirmed_granter_fingerprint("bob-1", "carol@astermail.org"),
    ).toBeNull();

    await click(button_with("shared_mailboxes.granter_prompt_decline"));
    expect(await second).toBe(false);
    expect(
      confirmed_granter_fingerprint("bob-1", "carol@astermail.org"),
    ).toBeNull();
  }, 30000);

  it("warns with both fingerprints when an accepted granter's key changes", async () => {
    accept_shared_grant(pending({ fingerprint: OLD_FINGERPRINT }));
    await mount();
    const { review } = await start_review(
      pending(),
      "shared_mailboxes.granter_changed_accept",
    );
    const text = document.body.textContent ?? "";

    expect(text).toContain("shared_mailboxes.granter_changed_title");
    expect(text).not.toContain("shared_mailboxes.granter_prompt_title");
    expect(testid_text("shared-grant-previous-fingerprint")).toBe(
      OLD_FINGERPRINT,
    );
    expect(testid_text("shared-grant-fingerprint")).toBe(FINGERPRINT);

    await click_when_armed("shared_mailboxes.granter_changed_accept");

    expect(await review).toBe(true);
    expect(confirmed_granter_fingerprint("bob-1", "alice@astermail.org")).toBe(
      FINGERPRINT,
    );
  }, 30000);

  it("keeps a key confirmed elsewhere while an older prompt was open", async () => {
    const { review } = await mount_and_review();

    accept_shared_grant(pending({ fingerprint: OTHER_FINGERPRINT }));
    await click_when_armed("shared_mailboxes.granter_prompt_accept");

    expect(await review).toBe(false);
    expect(confirmed_granter_fingerprint("bob-1", "alice@astermail.org")).toBe(
      OTHER_FINGERPRINT,
    );
  }, 30000);

  it("strips direction controls from addresses and warns about them", async () => {
    const { review } = await mount_and_review(
      pending({ granter_email: "alice\u202e@gro.liamretsa\u202c" }),
    );
    const text = document.body.textContent ?? "";

    expect(text).not.toMatch(/[\u202a-\u202e\u2066-\u2069]/);
    expect(text).toContain("alice@gro.liamretsa");
    expect(
      document.body.querySelector(
        '[data-testid="shared-grant-address-warning"]',
      ),
    ).not.toBeNull();

    await click(button_with("shared_mailboxes.granter_prompt_decline"));
    expect(await review).toBe(false);
  }, 30000);

  it("starts the Accept delay only once the page is visible", async () => {
    let visibility: DocumentVisibilityState = "hidden";

    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      get: () => visibility,
    });
    try {
      const { review } = await mount_and_review();

      await wait_past_arm_delay();
      expect(button_with(ACCEPT).disabled).toBe(true);

      visibility = "visible";
      await act(async () => {
        document.dispatchEvent(new Event("visibilitychange"));
      });
      expect(button_with(ACCEPT).disabled).toBe(true);

      await click_when_armed(ACCEPT);
      expect(await review).toBe(true);
    } finally {
      delete (document as { visibilityState?: unknown }).visibilityState;
    }
  }, 30000);

  it("disarms Accept while another dialog covers the prompt and waits again after it closes", async () => {
    const { review } = await mount_and_review();

    await vi.waitFor(
      () => expect(button_with(ACCEPT).disabled).toBe(false),
      ARM_WAIT,
    );

    const cover = document.createElement("div");

    cover.setAttribute("role", "dialog");
    cover.setAttribute("data-state", "open");
    await act(async () => {
      document.body.appendChild(cover);
    });
    await vi.waitFor(() => expect(button_with(ACCEPT).disabled).toBe(true));

    await act(async () => {
      cover.remove();
    });
    expect(button_with(ACCEPT).disabled).toBe(true);

    await click_when_armed(ACCEPT);
    expect(await review).toBe(true);
  }, 30000);

  it("disarms Accept when the window loses focus and waits again when it returns", async () => {
    const { review } = await mount_and_review();

    await vi.waitFor(
      () => expect(button_with(ACCEPT).disabled).toBe(false),
      ARM_WAIT,
    );

    await act(async () => {
      window.dispatchEvent(new Event("blur"));
    });
    expect(button_with(ACCEPT).disabled).toBe(true);

    await act(async () => {
      window.dispatchEvent(new Event("focus"));
    });
    expect(button_with(ACCEPT).disabled).toBe(true);

    await click_when_armed(ACCEPT);
    expect(await review).toBe(true);
  }, 30000);
});
