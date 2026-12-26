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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";

import { SpamReasonsBanner } from "./spam_reasons_banner";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

const SIGNALS = [{ name: "spf_fail", score: 2, category: "auth" }];

async function banner_text(on_not_spam?: () => void): Promise<string> {
  const host = document.createElement("div");
  const root = createRoot(host);

  await act(async () =>
    root.render(
      <SpamReasonsBanner on_not_spam={on_not_spam} signals={SIGNALS} />,
    ),
  );
  const text = host.textContent ?? "";

  await act(async () => root.unmount());

  return text;
}

describe("SpamReasonsBanner", () => {
  it("says what choosing Not spam reports", async () => {
    expect(await banner_text(vi.fn())).toContain(
      "mail.not_spam_reports_domains",
    );
  });

  it("leaves the text out when Not spam isn't offered", async () => {
    expect(await banner_text()).not.toContain("mail.not_spam_reports_domains");
  });
});
