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
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  downgraded: new Set<string>(),
  lane_drops: new Set<string>(),
  seen_lane_drops: new Set<string>(),
  seen_viewers: new Set<string>(),
  armed: [] as Array<[string, string]>,
  disarmed: [] as Array<[string, string]>,
  kinds: new Map<string, string>(),
  changed: new Set<string>(),
  untrusted: new Set<string>(),
  retired: new Set<string>(),
  trusted: [] as string[],
  acknowledged: [] as string[],
  acknowledged_fingerprints: [] as (string | null | undefined)[],
  pinned_fingerprint: "fp-shown" as string | null,
  lowered: [] as string[],
  refuse_lower: false,
  reviewed: [] as string[][],
  refuse_review: false,
  toasts: [] as string[],
  listeners: [] as Array<() => void>,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      params?.email ? `${key}:${params.email}` : key,
  }),
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: (email: string) => email.endsWith("@astermail.org"),
}));

vi.mock("@/services/recipient_classification", () => ({
  is_internal_recipient: (email: string) => email.endsWith("@astermail.org"),
  use_recipient_classification: () => 0,
}));

vi.mock("@/services/crypto/recipient_identity_check", () => ({
  get_recipient_identity_status: vi.fn(async (email: string) =>
    h.retired.has(email)
      ? "retired"
      : h.untrusted.has(email)
        ? "untrusted"
        : h.changed.has(email)
          ? "rotated"
          : "unchanged",
  ),
  trust_recipient_identity: vi.fn(async (email: string) => {
    h.trusted.push(email);
    h.untrusted.delete(email);

    return "trusted";
  }),
}));

vi.mock("@/services/key_trust_consent", () => ({
  confirm_internal_key_trust: vi.fn(async (untrusted: string[]) => {
    h.reviewed.push(untrusted);

    if (h.refuse_review) throw new Error("changed");

    for (const email of untrusted) {
      h.trusted.push(email);
      h.untrusted.delete(email);
    }

    return "trusted";
  }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn((message: string) => {
    h.toasts.push(message);
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  acknowledge_identity_change: vi.fn(
    async (email: string, fingerprint?: string | null) => {
      h.acknowledged.push(email);
      h.acknowledged_fingerprints.push(fingerprint);
    },
  ),
  lookup_identity_pin_record: vi.fn(async () =>
    h.pinned_fingerprint === null
      ? null
      : {
          fingerprint: h.pinned_fingerprint,
          rotated: true,
          address_rooted: false,
          verified: false,
        },
  ),
  lower_remembered_handshake: vi.fn(async (email: string) => {
    if (h.refuse_lower) throw new Error("unavailable");

    h.lowered.push(email);

    return true;
  }),
  open_pin_contact: vi.fn(async () => null),
}));

vi.mock("@/services/crypto/ratchet_verification_status", () => ({
  has_lane_drop: (peer: string) => h.lane_drops.has(peer),
  mark_lane_drop_seen: (peer: string, viewer: string) => {
    h.seen_lane_drops.add(peer);
    h.seen_viewers.add(viewer);
  },
  arm_lane_drop: (peer: string, viewer: string) => {
    h.armed.push([peer, viewer]);
  },
  disarm_lane_drop: (peer: string, viewer: string) => {
    h.disarmed.push([peer, viewer]);
  },
  forget_lane_drop_viewer: () => undefined,
  clear_lane_drop: (peer: string) => {
    h.lane_drops.delete(peer);
    h.listeners.forEach((listener) => listener());
  },
  get_peer_identity_event: (peer: string) =>
    h.downgraded.has(peer)
      ? { event: "downgraded", change: h.kinds.get(peer) }
      : null,
  dismiss_peer_identity_event: (peer: string) => {
    h.downgraded.delete(peer);
  },
  subscribe_peer_identity_events: (listener: () => void) => {
    h.listeners.push(listener);

    return () => {
      h.listeners = h.listeners.filter((entry) => entry !== listener);
    };
  },
}));

import { RecipientIdentityNotice } from "@/components/compose/recipient_identity_notice";
import { ComposeForegroundContext } from "@/components/compose/compose_foreground";
import { get_recipient_identity_status } from "@/services/crypto/recipient_identity_check";
import {
  stage_lane_row_viewport,
  type LaneRowViewport,
} from "@/tests/lane_row_viewport";

const mounted: Array<{ root: Root; container: HTMLDivElement }> = [];
let viewport: LaneRowViewport;

async function render(recipients: string[]) {
  const container = document.createElement("div");

  document.body.appendChild(container);

  const root = createRoot(container);

  await act(async () => {
    root.render(
      <RecipientIdentityNotice is_sending={false} recipients={recipients} />,
    );
  });
  mounted.push({ root, container });

  return { container, root };
}

beforeEach(() => {
  h.downgraded = new Set();
  h.lane_drops = new Set();
  h.seen_lane_drops = new Set();
  h.seen_viewers = new Set();
  h.armed = [];
  h.disarmed = [];
  viewport = stage_lane_row_viewport();
  h.kinds = new Map();
  h.changed = new Set();
  h.untrusted = new Set();
  h.retired = new Set();
  h.trusted = [];
  h.acknowledged = [];
  h.acknowledged_fingerprints = [];
  h.pinned_fingerprint = "fp-shown";
  h.lowered = [];
  h.refuse_lower = false;
  h.reviewed = [];
  h.refuse_review = false;
  h.toasts = [];
  h.listeners = [];
  vi.mocked(get_recipient_identity_status).mockClear();
});

afterEach(() => {
  for (const entry of mounted.splice(0)) {
    act(() => entry.root.unmount());
    entry.container.remove();
  }
  viewport.restore();
});

describe("RecipientIdentityNotice", () => {
  it("warns about a recipient whose key changed", async () => {
    h.changed.add("alice@astermail.org");

    const { container } = await render([
      "Alice@astermail.org",
      "bob@astermail.org",
    ]);

    const notice = container.querySelector('[role="status"]');

    expect(notice).not.toBeNull();
    expect(notice?.textContent).toContain(
      "mail.recipient_identity_changed:alice@astermail.org",
    );
    expect(notice?.textContent).not.toContain("bob@astermail.org");
  });

  it("renders nothing when no key changed", async () => {
    const { container } = await render(["bob@astermail.org"]);

    expect(container.innerHTML).toBe("");
  });

  it("does not check external recipients", async () => {
    await render(["someone@example.com"]);

    expect(get_recipient_identity_status).not.toHaveBeenCalled();
  });

  it("hides the warning and records the acknowledgement on dismiss", async () => {
    h.changed.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);
    const button = container.querySelector("button");

    await act(async () => {
      button?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(container.querySelector('[role="status"]')).toBeNull();
    expect(h.acknowledged).toEqual(["alice@astermail.org"]);
  });

  it("acknowledges only the key that was on screen", async () => {
    h.changed.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);

    h.pinned_fingerprint = "fp-newer";

    await act(async () => {
      container
        .querySelector("button")
        ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(h.acknowledged_fingerprints).toEqual(["fp-shown"]);
  });

  it("rechecks when a new key change is reported", async () => {
    const { container } = await render(["alice@astermail.org"]);

    expect(container.querySelector('[role="status"]')).toBeNull();

    h.changed.add("alice@astermail.org");

    await act(async () => {
      h.listeners.forEach((listener) => listener());
    });

    expect(container.querySelector('[role="status"]')).not.toBeNull();
  });

  it("blocks an untrusted recipient with an alert that has no dismiss", async () => {
    h.untrusted.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);
    const alert = container.querySelector('[role="alert"]');

    expect(alert).not.toBeNull();
    expect(alert?.textContent).toContain(
      "mail.recipient_identity_untrusted:alice@astermail.org",
    );
    expect(alert?.textContent).toContain("mail.trust_new_key");
    expect(alert?.textContent).not.toContain("common.dismiss");
  });

  it("blocks a replaced key with no trust or dismiss button", async () => {
    h.retired.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);
    const alert = container.querySelector('[role="alert"]');

    expect(alert).not.toBeNull();
    expect(alert?.textContent).toContain(
      "mail.recipient_identity_retired:alice@astermail.org",
    );
    expect(alert?.querySelector("button")).toBeNull();
    expect(h.reviewed).toEqual([]);
    expect(h.trusted).toEqual([]);
  });

  it("trusts the new key only when the user chooses to", async () => {
    h.untrusted.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);

    expect(h.trusted).toEqual([]);

    await act(async () => {
      container
        .querySelector("button")
        ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(h.reviewed).toEqual([["alice@astermail.org"]]);
    expect(h.trusted).toEqual(["alice@astermail.org"]);
    expect(h.acknowledged).toEqual([]);
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  it("keeps the warning and says why when the reviewed key no longer matches", async () => {
    h.untrusted.add("alice@astermail.org");
    h.refuse_review = true;

    const { container } = await render(["alice@astermail.org"]);

    await act(async () => {
      container
        .querySelector("button")
        ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(h.reviewed).toEqual([["alice@astermail.org"]]);
    expect(h.trusted).toEqual([]);
    expect(h.toasts).toEqual(["mail.trust_new_key_failed"]);
    expect(container.querySelector('[role="alert"]')).not.toBeNull();
  });
});

describe("RecipientIdentityNotice post-quantum downgrade", () => {
  it("shows a notice for a recipient whose post-quantum key was dropped", async () => {
    h.downgraded.add("dana@astermail.org");

    const { container } = await render(["dana@astermail.org"]);

    expect(container.textContent).toContain(
      "mail.recipient_identity_downgraded:dana@astermail.org",
    );
  });

  it("shows nothing for a recipient with no downgrade", async () => {
    const { container } = await render(["erin@astermail.org"]);

    expect(container.textContent).not.toContain(
      "mail.recipient_identity_downgraded",
    );
  });

  it("clears the downgrade event when dismissed", async () => {
    h.downgraded.add("dana@astermail.org");

    const { container } = await render(["dana@astermail.org"]);
    const button = [...container.querySelectorAll("button")].find(
      (entry) => entry.textContent === "common.dismiss",
    );

    await act(async () => {
      button?.click();
    });

    expect(h.downgraded.has("dana@astermail.org")).toBe(false);
    expect(h.acknowledged).toEqual([]);
    expect(container.textContent).not.toContain(
      "mail.recipient_identity_downgraded",
    );
  });

  it("describes an older opening from a known sender without an accept button", async () => {
    h.downgraded.add("dana@astermail.org");
    h.kinds.set("dana@astermail.org", "older_opening");

    const { container } = await render(["dana@astermail.org"]);

    expect(container.textContent).toContain(
      "mail.recipient_handshake_older_opening:dana@astermail.org",
    );
    expect(container.textContent).not.toContain(
      "mail.recipient_handshake_unsigned",
    );
    expect(
      container.querySelector('[data-testid="recipient-handshake-accept"]'),
    ).toBeNull();
  });

  it("lowers the remembered version only when the user accepts the change", async () => {
    h.downgraded.add("dana@astermail.org");
    h.kinds.set("dana@astermail.org", "lowered");

    const { container } = await render(["dana@astermail.org"]);

    expect(h.lowered).toEqual([]);

    const button = container.querySelector<HTMLButtonElement>(
      '[data-testid="recipient-handshake-accept"]',
    );

    expect(button?.textContent).toBe("mail.accept_handshake_change");

    await act(async () => {
      button?.click();
    });

    expect(h.lowered).toEqual(["dana@astermail.org"]);
    expect(h.downgraded.has("dana@astermail.org")).toBe(false);
    expect(container.textContent).not.toContain(
      "mail.recipient_handshake_lowered",
    );
  });

  it("keeps the notice and shows an error when the change cannot be saved", async () => {
    h.downgraded.add("dana@astermail.org");
    h.kinds.set("dana@astermail.org", "lowered");
    h.refuse_lower = true;

    const { container } = await render(["dana@astermail.org"]);

    await act(async () => {
      container
        .querySelector<HTMLButtonElement>(
          '[data-testid="recipient-handshake-accept"]',
        )
        ?.click();
    });

    expect(h.toasts).toEqual(["mail.accept_handshake_change_failed"]);
    expect(container.textContent).toContain(
      "mail.recipient_handshake_lowered:dana@astermail.org",
    );
  });

  it("says a signed change keeps end-to-end and post-quantum protection", async () => {
    h.downgraded.add("dana@astermail.org");
    h.kinds.set("dana@astermail.org", "lowered");

    const { container } = await render(["dana@astermail.org"]);

    expect(container.textContent).toContain(
      "mail.recipient_handshake_lowered:dana@astermail.org",
    );
    expect(container.textContent).not.toContain(
      "mail.recipient_identity_downgraded",
    );
  });

  it.each([
    ["unsigned", "mail.recipient_handshake_unsigned"],
    [undefined, "mail.recipient_identity_downgraded"],
    ["pq_stripped", "mail.recipient_identity_downgraded"],
  ])(
    "withholds the accept button for a %s change and says why",
    async (kind, message) => {
      h.downgraded.add("dana@astermail.org");
      if (kind) h.kinds.set("dana@astermail.org", kind);

      const { container } = await render(["dana@astermail.org"]);

      expect(container.textContent).toContain(`${message}:dana@astermail.org`);
      expect(
        container.querySelector('[data-testid="recipient-handshake-accept"]'),
      ).toBeNull();
      expect(
        [...container.querySelectorAll("button")].some(
          (entry) => entry.textContent === "common.dismiss",
        ),
      ).toBe(true);
    },
  );

  it("offers no accept button for a changed key", async () => {
    h.changed.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);

    expect(
      container.querySelector('[data-testid="recipient-handshake-accept"]'),
    ).toBeNull();
  });

  it("shows a changed key and a handshake warning together", async () => {
    h.changed.add("alice@astermail.org");
    h.downgraded.add("alice@astermail.org");
    h.kinds.set("alice@astermail.org", "unsigned");

    const { container } = await render(["alice@astermail.org"]);

    expect(container.textContent).toContain(
      "mail.recipient_identity_changed:alice@astermail.org",
    );
    expect(container.textContent).toContain(
      "mail.recipient_handshake_unsigned:alice@astermail.org",
    );
  });

  it("shows a handshake warning after a changed key was dismissed", async () => {
    h.changed.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);

    await act(async () => {
      container.querySelector("button")?.click();
    });
    expect(container.innerHTML).toBe("");

    h.changed.clear();
    h.downgraded.add("alice@astermail.org");
    h.kinds.set("alice@astermail.org", "unsigned");

    await act(async () => {
      h.listeners.forEach((listener) => listener());
    });

    expect(container.textContent).toContain(
      "mail.recipient_handshake_unsigned:alice@astermail.org",
    );
  });

  it("shows a second key change after the first was dismissed", async () => {
    h.changed.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);

    await act(async () => {
      container.querySelector("button")?.click();
    });
    expect(container.innerHTML).toBe("");

    h.pinned_fingerprint = "fp-newer";

    await act(async () => {
      h.listeners.forEach((listener) => listener());
    });

    expect(container.textContent).toContain(
      "mail.recipient_identity_changed:alice@astermail.org",
    );
  });

  it("still warns about one recipient when another cannot be checked", async () => {
    h.changed.add("bob@astermail.org");
    vi.mocked(get_recipient_identity_status).mockRejectedValueOnce(
      new Error("unavailable"),
    );

    const { container } = await render([
      "alice@astermail.org",
      "bob@astermail.org",
    ]);

    expect(container.textContent).toContain(
      "mail.recipient_identity_changed:bob@astermail.org",
    );
  });

  it("shows a missing lane key next to a handshake warning", async () => {
    h.downgraded.add("alice@astermail.org");
    h.kinds.set("alice@astermail.org", "older_opening");
    h.lane_drops.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);
    const text = container.textContent ?? "";

    expect(text).toContain(
      "mail.recipient_handshake_older_opening:alice@astermail.org",
    );
    expect(text).toContain(
      "mail.recipient_lane_key_missing:alice@astermail.org",
    );
  });

  it("dismisses only the missing lane key notice", async () => {
    h.downgraded.add("alice@astermail.org");
    h.kinds.set("alice@astermail.org", "older_opening");
    h.lane_drops.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);
    const lane_row = [...container.querySelectorAll("div")].find(
      (row) =>
        row.querySelector("span")?.textContent ===
        "mail.recipient_lane_key_missing:alice@astermail.org",
    );

    await act(async () => {
      lane_row
        ?.querySelector("button")
        ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    const text = container.textContent ?? "";

    expect(h.lane_drops.size).toBe(0);
    expect(h.downgraded.has("alice@astermail.org")).toBe(true);
    expect(text).not.toContain("mail.recipient_lane_key_missing");
    expect(text).toContain(
      "mail.recipient_handshake_older_opening:alice@astermail.org",
    );
  });

  it("shows a missing lane key on its own", async () => {
    h.lane_drops.add("alice@astermail.org");

    const { container } = await render(["alice@astermail.org"]);

    expect(container.textContent).toBe(
      "mail.recipient_lane_key_missing:alice@astermail.orgcommon.dismiss",
    );
  });

  it("marks a missing lane key as seen once it stays on screen", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");

      await render(["alice@astermail.org", "bob@astermail.org"]);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1900);
      });
      expect([...h.seen_lane_drops]).toEqual([]);

      await act(async () => {
        await vi.advanceTimersByTimeAsync(200);
      });
      expect([...h.seen_lane_drops]).toEqual(["alice@astermail.org"]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("never marks a missing lane key as seen from a compose that sends", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");

      const { root } = await render(["alice@astermail.org"]);
      const show = (is_sending: boolean) =>
        act(async () => {
          root.render(
            <RecipientIdentityNotice
              is_sending={is_sending}
              recipients={["alice@astermail.org"]}
            />,
          );
        });

      await show(true);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5000);
      });
      await show(false);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5000);
      });

      expect([...h.seen_lane_drops]).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("marks a missing lane key as seen only while the tab is visible", async () => {
    vi.useFakeTimers();
    const set_visibility = (state: DocumentVisibilityState) => {
      Object.defineProperty(document, "visibilityState", {
        configurable: true,
        get: () => state,
      });
      document.dispatchEvent(new Event("visibilitychange"));
    };

    try {
      h.lane_drops.add("alice@astermail.org");
      set_visibility("hidden");

      await render(["alice@astermail.org"]);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5000);
      });
      expect([...h.seen_lane_drops]).toEqual([]);

      await act(async () => {
        set_visibility("visible");
        await vi.advanceTimersByTimeAsync(1500);
      });
      await act(async () => {
        set_visibility("hidden");
        await vi.advanceTimersByTimeAsync(5000);
      });
      expect([...h.seen_lane_drops]).toEqual([]);

      await act(async () => {
        set_visibility("visible");
        await vi.advanceTimersByTimeAsync(1900);
      });
      expect([...h.seen_lane_drops]).toEqual([]);

      await act(async () => {
        await vi.advanceTimersByTimeAsync(200);
      });
      expect([...h.seen_lane_drops]).toEqual(["alice@astermail.org"]);
    } finally {
      set_visibility("visible");
      vi.useRealTimers();
    }
  });

  it("does not mark a missing lane key as seen while another window covers it", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");

      const { container } = await render(["alice@astermail.org"]);
      const row = container.querySelector("[data-lane-drop]");

      expect(row).not.toBeNull();
      viewport.cover(row as Element);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5000);
      });
      expect([...h.seen_lane_drops]).toEqual([]);

      viewport.uncover(row as Element);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1900);
      });
      expect([...h.seen_lane_drops]).toEqual([]);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(200);
      });
      expect([...h.seen_lane_drops]).toEqual(["alice@astermail.org"]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not mark a missing lane key as seen in a hidden compose", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");

      const { container } = await render(["alice@astermail.org"]);

      container.style.display = "none";
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5000);
      });
      expect([...h.seen_lane_drops]).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not mark a missing lane key as seen while the window has no focus", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");
      viewport.set_focus(false);

      await render(["alice@astermail.org"]);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5000);
      });
      expect([...h.seen_lane_drops]).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not mark a missing lane key as seen in a compose behind another", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");

      const container = document.createElement("div");

      document.body.appendChild(container);
      const root = createRoot(container);

      mounted.push({ root, container });
      await act(async () => {
        root.render(
          <ComposeForegroundContext.Provider value={false}>
            <RecipientIdentityNotice
              is_sending={false}
              recipients={["alice@astermail.org"]}
            />
          </ComposeForegroundContext.Provider>,
        );
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5000);
      });
      expect(container.textContent).toContain(
        "mail.recipient_lane_key_missing",
      );
      expect([...h.seen_lane_drops]).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("never marks a missing lane key as seen without an intersection observer", async () => {
    vi.useFakeTimers();
    const scope = globalThis as { IntersectionObserver?: unknown };
    const staged = scope.IntersectionObserver;

    try {
      h.lane_drops.add("alice@astermail.org");
      delete scope.IntersectionObserver;

      await render(["alice@astermail.org"]);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5000);
      });
      expect([...h.seen_lane_drops]).toEqual([]);
    } finally {
      scope.IntersectionObserver = staged;
      vi.useRealTimers();
    }
  });

  it("acknowledges a seen missing lane key as the compose that sends", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");

      const { root } = await render(["alice@astermail.org"]);

      await act(async () => {
        await vi.advanceTimersByTimeAsync(2100);
      });
      expect(h.armed).toEqual([]);
      await act(async () => {
        root.render(
          <RecipientIdentityNotice
            is_sending
            recipients={["alice@astermail.org"]}
          />,
        );
      });

      expect(h.armed).toEqual([
        ["alice@astermail.org", [...h.seen_viewers][0]],
      ]);
      expect(h.disarmed).toEqual([]);

      await act(async () => {
        root.render(
          <RecipientIdentityNotice
            is_sending={false}
            recipients={["alice@astermail.org"]}
          />,
        );
      });
      expect(h.disarmed).toEqual([
        ["alice@astermail.org", [...h.seen_viewers][0]],
      ]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("releases the acknowledgment when the sending compose closes", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");

      const { root } = await render(["alice@astermail.org"]);

      await act(async () => {
        await vi.advanceTimersByTimeAsync(2100);
      });
      await act(async () => {
        root.render(
          <RecipientIdentityNotice
            is_sending
            recipients={["alice@astermail.org"]}
          />,
        );
      });
      act(() => root.unmount());

      expect(h.disarmed).toEqual([
        ["alice@astermail.org", [...h.seen_viewers][0]],
      ]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not count a briefly covered row toward a seen missing lane key", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");

      const { container } = await render(["alice@astermail.org"]);
      const row = container.querySelector("[data-lane-drop]") as Element;

      await act(async () => {
        await vi.advanceTimersByTimeAsync(1520);
      });
      viewport.cover(row);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(120);
      });
      viewport.uncover(row);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(360);
      });
      expect([...h.seen_lane_drops]).toEqual([]);

      await act(async () => {
        await vi.advanceTimersByTimeAsync(1800);
      });
      expect([...h.seen_lane_drops]).toEqual(["alice@astermail.org"]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not mark a missing lane key that closed before it settled", async () => {
    vi.useFakeTimers();
    try {
      h.lane_drops.add("alice@astermail.org");

      const { root } = await render(["alice@astermail.org"]);

      await act(async () => {
        await vi.advanceTimersByTimeAsync(500);
      });
      act(() => root.unmount());
      await vi.advanceTimersByTimeAsync(5000);

      expect([...h.seen_lane_drops]).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });
});
