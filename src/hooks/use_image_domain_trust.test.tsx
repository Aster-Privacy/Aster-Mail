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
import type { ComponentType } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { MAX_TRUSTED_IMAGE_DOMAINS } from "@/lib/trusted_image_domains";

const settings = vi.hoisted(() => ({
  preferences: { trusted_image_domains: [] as string[] },
  update_preference: vi.fn(),
}));
const show_toast = vi.hoisted(() => vi.fn());

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params?.domain ? `${key} ${params.domain}` : key,
  }),
}));

const desktop = await import(
  "@/components/settings/security/trusted_image_domain_rows"
);
const mobile = await import(
  "@/pages/mobile/settings/trusted_image_domain_rows"
);
const { use_trust_image_domain } = await import("./use_image_domain_trust");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  settings.update_preference.mockClear();
  show_toast.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe.each<[string, ComponentType]>([
  ["desktop", desktop.TrustedImageDomainRows],
  ["mobile", mobile.TrustedImageDomainRows],
])("trusted image domains in %s settings", (_name, Rows) => {
  it("explains how to add a domain when there are none", () => {
    settings.preferences = { trusted_image_domains: [] };
    act(() => root.render(<Rows />));

    expect(container.textContent).toContain(
      "settings.trusted_image_domains_empty",
    );
    expect(container.querySelector("button")).toBe(null);
  });

  it("removes one domain and keeps the others", () => {
    settings.preferences = {
      trusted_image_domains: ["a-shop.com", "b-shop.com"],
    };
    act(() => root.render(<Rows />));
    act(() =>
      container
        .querySelector<HTMLButtonElement>("[aria-label$='a-shop.com']")!
        .click(),
    );

    expect(settings.update_preference).toHaveBeenCalledWith(
      "trusted_image_domains",
      ["b-shop.com"],
      true,
    );
  });
});

describe("use_trust_image_domain", () => {
  function trust(domain: string) {
    let action: (value: string) => void = () => {};

    function Probe() {
      action = use_trust_image_domain();

      return null;
    }

    act(() => root.render(<Probe />));
    act(() => action(domain));
  }

  it("ignores a domain that is already trusted", () => {
    settings.preferences = { trusted_image_domains: ["a-shop.com"] };
    trust("a-shop.com");

    expect(settings.update_preference).not.toHaveBeenCalled();
  });

  it("shows a message when the list is full", () => {
    settings.preferences = {
      trusted_image_domains: Array.from(
        { length: MAX_TRUSTED_IMAGE_DOMAINS },
        (_, index) => `shop-${index}.example.net`,
      ),
    };
    trust("one-more.com");

    expect(settings.update_preference).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledWith(
      "settings.trusted_image_domains_full",
      "error",
    );
  });
});
