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

const events: string[] = [];

vi.mock("react-dom/client", () => ({
  default: {
    createRoot: () => ({
      render: () => {
        events.push("render");
      },
    }),
  },
}));

function mock_translations() {
  vi.doMock("@/lib/i18n/translations", async (import_original) => {
    const actual =
      await import_original<typeof import("@/lib/i18n/translations")>();

    await actual.get_translations_async("en");

    return {
      ...actual,
      get_translations_async: (
        code: Parameters<typeof actual.get_translations_async>[0],
      ) => {
        events.push(`load:${code}`);

        return actual.get_translations_async(code);
      },
    };
  });
}

vi.mock("@/App", () => ({ default: () => null }));
vi.mock("@/mobile_app", () => {
  events.push("chunk:mobile_app");

  return { default: () => null };
});
function watch_page_chunks() {
  vi.doMock("@/pages/sign_in", () => {
    events.push("chunk:sign_in");

    return { default: () => null };
  });
  vi.doMock("@/pages/register", () => {
    events.push("chunk:register");

    return { default: () => null };
  });
  vi.doMock("@/pages/index", () => {
    events.push("chunk:index");

    return { default: () => null };
  });
}
vi.mock("@/pages/mobile/mobile_inbox", () => {
  events.push("chunk:mobile_inbox");

  return { default: () => null };
});
vi.mock("@/services/crypto/openpgp_loader", () => ({
  preload_openpgp: () => {
    events.push("preload:openpgp");
  },
}));
vi.mock("@/provider", () => ({
  Provider: ({ children }: { children: unknown }) => children,
}));
vi.mock("@/lib/favicon_cache_db", () => ({
  evict_stale_favicons: () => Promise.resolve(),
}));
vi.mock("@/native/capacitor_bridge", () => ({
  initialize_capacitor: () => Promise.resolve(),
  hide_splash: () => Promise.resolve(),
  is_native_platform: () => false,
}));
vi.mock("@/services/send_queue", () => ({
  recover_fallback_sends: () => Promise.resolve(),
}));
vi.mock("@/native/offline_queue", () => ({
  initialize_offline_queue: () => Promise.resolve(),
}));
vi.mock("@/lib/version_check", () => ({
  start_version_check: () => {},
  version_check_blocking: () => Promise.resolve(),
}));
vi.mock("@/lib/security/console_warning", () => ({
  show_self_xss_warning: () => {},
}));
vi.mock("@/services/error_reporter", () => ({
  install_global_error_reporting: () => {},
}));

async function boot_with(
  language: string | null,
  browser_language = "en-US",
  path = "/",
) {
  if (language) {
    localStorage.setItem("astermail_language", language);
  }
  vi.spyOn(navigator, "language", "get").mockReturnValue(browser_language);
  window.history.replaceState(null, "", path);
  await import("@/main");
}

async function flush_imports() {
  await new Promise((resolve) => setTimeout(resolve, 250));
}

beforeEach(() => {
  vi.resetModules();
  mock_translations();
  watch_page_chunks();
  events.length = 0;
  localStorage.clear();
  document.body.innerHTML = '<div id="root"></div>';
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("startup locale preload", { timeout: 120_000 }, () => {
  it("starts loading a stored non-English locale before the first render", async () => {
    await boot_with("fr", "en-US", "/settings");

    expect(events).toEqual(["load:fr", "render"]);
  });

  it("starts loading a detected browser locale before the first render", async () => {
    await boot_with(null, "de-DE", "/settings");

    expect(events).toEqual(["load:de", "render"]);
  });

  it("preloads Indonesian before the first render", async () => {
    await boot_with("id", "en-US", "/settings");

    expect(events).toEqual(["load:id", "render"]);
  });

  it("detects and preloads Indonesian from the browser locale", async () => {
    await boot_with(null, "id-ID", "/settings");

    expect(events).toEqual(["load:id", "render"]);
  });

  it("preloads Traditional Chinese before the first render", async () => {
    await boot_with("zh-TW", "en-US", "/settings");

    expect(events).toEqual(["load:zh-TW", "render"]);
  });

  it("detects and preloads Traditional Chinese from the browser locale", async () => {
    await boot_with(null, "zh-TW", "/settings");

    expect(events).toEqual(["load:zh-TW", "render"]);
  });

  it("detects Traditional Chinese from a zh-Hant browser locale", async () => {
    await boot_with(null, "zh-Hant", "/settings");

    expect(events).toEqual(["load:zh-TW", "render"]);
  });

  it("requests no locale for English once its strings are in memory", async () => {
    await boot_with("en", "en-US", "/settings");
    await flush_imports();

    expect(events).toEqual(["render"]);
  });

  it("fetches the sign-in page when the locale is already in memory", async () => {
    await boot_with("en", "en-US", "/sign-in");
    await vi.waitFor(() => expect(events).toContain("chunk:sign_in"), {
      timeout: 20_000,
    });

    expect(events.filter((event) => event.startsWith("load:"))).toEqual([]);
    expect(events.filter((event) => event === "render")).toHaveLength(1);
  });

  it("fetches the sign-in page alongside the locale instead of after it", async () => {
    await boot_with("es", "en-US", "/sign-in");
    await vi.waitFor(() => expect(events).toContain("chunk:sign_in"), {
      timeout: 20_000,
    });

    expect(events.filter((event) => event === "render")).toHaveLength(1);
    expect(events.slice(0, 2)).toEqual(["load:es", "render"]);
  });

  it("fetches the mobile shell alongside the locale on phones", async () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile",
    );
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(390);
    await boot_with("it", "en-US", "/");
    await vi.waitFor(() => expect(events).toContain("chunk:mobile_app"), {
      timeout: 20_000,
    });

    expect(events.filter((event) => event === "render")).toHaveLength(1);
    expect(events.filter((event) => event.startsWith("chunk:"))).toEqual([
      "chunk:mobile_app",
    ]);
  });

  it("does not fetch a page chunk for a route it cannot predict", async () => {
    await boot_with("nl", "en-US", "/settings");
    await flush_imports();

    expect(events).toEqual(["load:nl", "render"]);
  });

  it("fetches the sign-in page at the root for a visitor with no stored preferences", async () => {
    await boot_with("pl", "en-US", "/");
    await vi.waitFor(() => expect(events).toContain("chunk:sign_in"), {
      timeout: 20_000,
    });

    expect(events.slice(0, 2)).toEqual(["load:pl", "render"]);
    expect(events.filter((event) => event.startsWith("chunk:"))).toEqual([
      "chunk:sign_in",
    ]);
  });

  it("fetches the registration page at its own address", async () => {
    await boot_with("tr", "en-US", "/register");
    await vi.waitFor(() => expect(events).toContain("chunk:register"), {
      timeout: 20_000,
    });

    expect(events.filter((event) => event.startsWith("chunk:"))).toEqual([
      "chunk:register",
    ]);
  });
});

describe("startup signed-in preload", { timeout: 120_000 }, () => {
  const chunk_events = () =>
    events.filter(
      (event) => event.startsWith("chunk:") || event.startsWith("preload:"),
    );

  it("fetches the inbox page and the crypto library alongside the shell", async () => {
    localStorage.setItem("aster_preferences_cache", "{}");
    await boot_with("en");
    await vi.waitFor(() => expect(events).toContain("chunk:index"), {
      timeout: 20_000,
    });

    expect(events.indexOf("preload:openpgp")).toBeLessThan(
      events.indexOf("render"),
    );
    expect(chunk_events().sort()).toEqual(["chunk:index", "preload:openpgp"]);
  });

  it("fetches the mobile inbox instead on phones", async () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile",
    );
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(390);
    localStorage.setItem("aster_preferences_cache", "{}");
    await boot_with("en");
    await vi.waitFor(() => expect(events).toContain("chunk:mobile_inbox"), {
      timeout: 20_000,
    });

    expect(events).toContain("preload:openpgp");
    expect(events).not.toContain("chunk:index");
  });

  it("fetches only the sign-in page for a visitor with no stored preferences", async () => {
    await boot_with("en");
    await vi.waitFor(() => expect(events).toContain("chunk:sign_in"), {
      timeout: 20_000,
    });
    await flush_imports();

    expect(chunk_events()).toEqual(["chunk:sign_in"]);
  });

  it("does not fetch the sign-in page for a returning user at the root", async () => {
    localStorage.setItem("aster_preferences_cache", "{}");
    await boot_with("en");
    await vi.waitFor(() => expect(events).toContain("chunk:index"), {
      timeout: 20_000,
    });
    await flush_imports();

    expect(events).not.toContain("chunk:sign_in");
  });

  it("still starts when storage holds unreadable preferences", async () => {
    localStorage.setItem("aster_preferences_cache", "not json");
    await boot_with("en");
    await flush_imports();

    expect(events.filter((event) => event !== "chunk:index")).toEqual([
      "preload:openpgp",
      "render",
    ]);
  });
});

describe("initial loader fallback timer", { timeout: 120_000 }, () => {
  it("does nothing when the document is gone before the timer fires", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    try {
      await boot_with(null, "en-US", "/settings");
      vi.stubGlobal("document", undefined);

      expect(() => vi.advanceTimersByTime(6000)).not.toThrow();
    } finally {
      vi.unstubAllGlobals();
      vi.useRealTimers();
    }
  });
});
