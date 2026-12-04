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
import type { TurnstileWidgetRef } from "./turnstile_widget";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "light" }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/lib/onion_host", () => ({
  is_onion_host: () => false,
}));

vi.mock("@/native/desktop_device_auth", () => ({
  is_tauri: () => false,
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;
let callbacks: Record<string, (token: string) => void>;
let reset_spy: ReturnType<typeof vi.fn<(widget_id: string) => void>>;
let original_append: typeof document.head.appendChild;

function install_turnstile_stub() {
  callbacks = {};
  reset_spy = vi.fn<(widget_id: string) => void>();
  window.turnstile = {
    render: (_element: HTMLElement, options: Record<string, unknown>) => {
      callbacks.verify = options.callback as (token: string) => void;

      return "widget-1";
    },
    reset: reset_spy,
    remove: vi.fn(),
  };

  original_append = document.head.appendChild.bind(document.head);
  document.head.appendChild = ((node: Node) => {
    const appended = original_append(node);

    if (node instanceof HTMLScriptElement) node.onload?.(new Event("load"));

    return appended;
  }) as typeof document.head.appendChild;
}

describe("TurnstileWidget refresh", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "0x000000000000000000");
    install_turnstile_stub();
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    document.head.appendChild = original_append;
    delete window.turnstile;
    vi.unstubAllEnvs();
  });

  it("resets the widget and resolves with the next token", async () => {
    const { TurnstileWidget } = await import("./turnstile_widget");
    const ref = createRef<TurnstileWidgetRef>();
    const on_verify = vi.fn();

    root = createRoot(container);
    await act(async () => {
      root.render(<TurnstileWidget ref={ref} on_verify={on_verify} />);
    });

    act(() => callbacks.verify("first-token"));
    expect(on_verify).toHaveBeenCalledWith("first-token");

    let resolved = "";
    const pending = ref.current?.refresh().then((token) => {
      resolved = token;
    });

    expect(reset_spy).toHaveBeenCalledWith("widget-1");

    await act(async () => {
      callbacks.verify("second-token");
      await pending;
    });

    expect(resolved).toBe("second-token");
    expect(on_verify).toHaveBeenLastCalledWith("second-token");
  });
});

describe("TurnstileWidget recovery", () => {
  let renders: Record<string, (value?: string) => unknown>[];
  let hidden: boolean;

  function error_text() {
    return container.textContent?.includes("auth.captcha_load_failed") ?? false;
  }

  function last_render() {
    return renders[renders.length - 1];
  }

  async function advance(ms: number) {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(ms);
    });
  }

  async function fire(target: EventTarget, type: string) {
    await act(async () => {
      target.dispatchEvent(new Event(type));
    });
  }

  async function mount(on_verify = vi.fn(), on_expire = vi.fn()) {
    const { TurnstileWidget } = await import("./turnstile_widget");
    const ref = createRef<TurnstileWidgetRef>();

    root = createRoot(container);
    await act(async () => {
      root.render(
        <TurnstileWidget
          ref={ref}
          on_expire={on_expire}
          on_verify={on_verify}
        />,
      );
    });

    return { ref, on_verify, on_expire };
  }

  async function exhaust_retries() {
    for (const delay of [1000, 3000, 6000]) {
      await act(async () => {
        last_render()["error-callback"]("300010");
      });
      await advance(delay);
    }
    await act(async () => {
      last_render()["error-callback"]("300010");
    });
  }

  beforeEach(() => {
    vi.useFakeTimers();
    vi.resetModules();
    vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "0x000000000000000000");
    install_turnstile_stub();
    renders = [];
    window.turnstile!.render = (
      _element: HTMLElement,
      options: Record<string, unknown>,
    ) => {
      renders.push(options as Record<string, (value?: string) => unknown>);

      return `widget-${renders.length}`;
    };
    hidden = false;
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      get: () => (hidden ? "hidden" : "visible"),
    });
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    document.head.appendChild = original_append;
    delete window.turnstile;
    delete (document as { visibilityState?: string }).visibilityState;
    vi.unstubAllEnvs();
    vi.useRealTimers();
  });

  it("recovers from a passing error without showing a failure", async () => {
    const { on_verify, on_expire } = await mount();

    await act(async () => {
      last_render().callback("first");
    });
    await act(async () => {
      expect(last_render()["error-callback"]("600010")).toBe(true);
    });

    expect(on_expire).toHaveBeenCalled();
    expect(error_text()).toBe(false);

    await advance(1000);
    expect(renders).toHaveLength(2);

    await act(async () => {
      last_render().callback("second");
    });
    expect(on_verify).toHaveBeenLastCalledWith("second");
    expect(error_text()).toBe(false);
  });

  it("shows the failure after repeated errors and keeps trying", async () => {
    await mount();
    await exhaust_retries();

    expect(error_text()).toBe(true);
    const count = renders.length;

    await advance(60000);
    expect(renders.length).toBe(count + 1);

    await act(async () => {
      last_render().callback("later");
    });
    expect(error_text()).toBe(false);
  });

  it("waits while the page is hidden and retries on return", async () => {
    await mount();
    await exhaust_retries();
    const count = renders.length;

    hidden = true;
    await advance(180000);
    expect(renders.length).toBe(count);

    hidden = false;
    await fire(document, "visibilitychange");
    expect(renders.length).toBe(count + 1);
    expect(error_text()).toBe(false);
  });

  it("retries when the connection returns", async () => {
    await mount();
    await exhaust_retries();
    const count = renders.length;

    await fire(window, "online");
    expect(renders.length).toBe(count + 1);
  });

  it("replaces a token that expired while the page was away", async () => {
    const { on_expire } = await mount();

    await act(async () => {
      last_render().callback("old");
    });
    vi.setSystemTime(Date.now() + 3600000);
    await fire(document, "visibilitychange");

    expect(on_expire).toHaveBeenCalled();
    expect(reset_spy).toHaveBeenCalledWith("widget-1");
  });

  it("keeps a refresh waiting through a passing error", async () => {
    const { ref } = await mount();
    let resolved: string | null = null;

    await act(async () => {
      void ref.current?.refresh().then((token) => {
        resolved = token;
      });
    });
    await act(async () => {
      last_render()["error-callback"]("300010");
    });
    expect(resolved).toBeNull();

    await advance(1000);
    await act(async () => {
      last_render().callback("fresh");
    });
    expect(resolved).toBe("fresh");
  });

  it("gives up on a script that never answers and can try again", async () => {
    let scripts = 0;

    delete window.turnstile;
    document.head.appendChild = ((node: Node) => {
      if (node instanceof HTMLScriptElement) scripts += 1;

      return original_append(node);
    }) as typeof document.head.appendChild;
    await mount();

    for (const delay of [10000, 1000, 10000, 3000, 10000, 6000, 10000]) {
      await advance(delay);
    }
    expect(error_text()).toBe(true);
    expect(scripts).toBe(4);

    await act(async () => {
      container.querySelector("button")?.click();
    });
    expect(scripts).toBe(5);
  });

  it("leaves no timers behind after unmounting", async () => {
    await mount();
    await act(async () => {
      last_render()["error-callback"]("300010");
    });
    act(() => root.unmount());

    expect(vi.getTimerCount()).toBe(0);
    root = createRoot(container);
  });
});
