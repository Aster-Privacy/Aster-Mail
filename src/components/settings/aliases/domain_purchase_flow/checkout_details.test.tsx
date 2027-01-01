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
import type { DomainSearchResult } from "@/services/api/domains";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  AfterPaySteps,
  DomainFaq,
  DomainSpecSheet,
  SUPPORTED_RECORD_TYPES,
} from "./checkout_details";
import { DomainsWordmark } from "./domains_wordmark";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string | number>) =>
      params ? `${key} ${Object.values(params).join(" ")}` : key,
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

const result = (domain: string) =>
  ({
    domain,
    available: true,
    price_cents: 1249,
    renewal_price_cents: 1899,
    currency: "usd",
    whois_privacy: true,
  }) as unknown as DomainSearchResult;

async function render_sheet(domains: string[], whois_included = true) {
  await act(async () => {
    root.render(
      <DomainSpecSheet
        expires="Dec 18, 2027"
        items={domains.map(result)}
        renewal="$18.99"
        term="1 year"
        whois_included={whois_included}
      />,
    );
  });
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("checkout details", () => {
  it("lists the registrar, term, renewal, and record types for one domain", async () => {
    await render_sheet(["harbor.io"]);

    const sheet = container.querySelector('[data-testid="domain-spec-sheet"]');
    const text = sheet?.textContent ?? "";

    expect(
      container.querySelectorAll('[data-testid="domain-spec-row"]'),
    ).toHaveLength(12);
    expect(text).toContain("harbor.io");
    expect(text).toContain(".io");
    expect(text).toContain("settings.domain_purchase_spec_registrar_value");
    expect(text).toContain("1 year");
    expect(text).toContain("Dec 18, 2027");
    expect(text).toContain("settings.domain_purchase_renews_at $18.99");
    for (const type of SUPPORTED_RECORD_TYPES) expect(text).toContain(type);
    expect(
      container.querySelectorAll('[data-testid="domain-spec-row"] dt svg'),
    ).toHaveLength(12);
  });

  it("leaves out the ending row for more than one domain", async () => {
    await render_sheet(["harbor.io", "harbor.com"]);

    expect(
      container.querySelectorAll('[data-testid="domain-spec-row"]'),
    ).toHaveLength(11);
    expect(container.textContent).toContain("harbor.io, harbor.com");
  });

  it("says when WHOIS privacy is not available", async () => {
    await render_sheet(["harbor.io"], false);

    expect(container.textContent).toContain(
      "settings.domain_purchase_summary_not_available",
    );
  });

  it("joins the five steps after payment with arrows at every width", async () => {
    await act(async () => {
      root.render(<AfterPaySteps />);
    });

    const steps = Array.from(
      container.querySelectorAll('[data-testid="domain-after-pay"] li'),
    );
    const arrows = steps.map((step) => step.querySelector("svg"));

    expect(steps).toHaveLength(5);
    expect(steps[0].textContent).toBe("settings.domain_purchase_step_payment");
    expect(steps[4].textContent).toBe("settings.domain_purchase_step_done");
    expect(arrows[0]).toBeNull();

    for (const arrow of arrows.slice(1)) {
      expect(arrow).not.toBeNull();
      expect(arrow?.classList.contains("hidden")).toBe(false);
      expect(arrow?.classList.contains("rtl:-scale-x-100")).toBe(true);
    }
  });

  it("opens each of the five common questions on its own row", async () => {
    await act(async () => {
      root.render(<DomainFaq />);
    });

    const items = container.querySelectorAll('[data-testid="domain-faq-item"]');
    const refund = items[3].querySelector("button");

    expect(items).toHaveLength(5);
    expect(refund?.className).toContain("aster_island_row");
    expect(refund?.getAttribute("aria-expanded")).toBe("false");
    expect(container.textContent).not.toContain(
      "settings.domain_purchase_faq_refund_a",
    );

    await act(async () => refund?.click());

    expect(refund?.getAttribute("aria-expanded")).toBe("true");
    expect(items[3].textContent).toContain(
      "settings.domain_purchase_faq_refund_a",
    );
    expect(
      container.querySelector('[data-testid="domain-transfer-in"]'),
    ).toBeNull();
  });

  it("leaves out the own-domain question where that choice is on the page", async () => {
    await act(async () => {
      root.render(<DomainFaq hide_own_domain />);
    });

    expect(
      container.querySelectorAll('[data-testid="domain-faq-item"]'),
    ).toHaveLength(4);
    expect(container.textContent).not.toContain(
      "settings.domain_purchase_faq_own_q",
    );
  });

  it("renders the wordmark for both themes", async () => {
    await act(async () => {
      root.render(<DomainsWordmark />);
    });

    const sources = Array.from(
      container.querySelectorAll<HTMLImageElement>(
        '[data-testid="domains-wordmark"] img',
      ),
    ).map((image) => image.getAttribute("src"));

    expect(sources).toContain("/aster_domains_logo_dark.png");
    expect(sources).toContain("/aster_domains_logo_light.png");
  });
});
