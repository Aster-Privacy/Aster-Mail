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
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const load_eligibility = vi.fn();

vi.mock("@/services/api/primary_address", () => ({
  load_primary_address_eligibility: () => load_eligibility(),
}));

import { use_owner_address_domains } from "./use_owner_address_domains";

let container: HTMLDivElement;
let root: Root;

function DomainList() {
  return <p>{use_owner_address_domains().join(" ")}</p>;
}

async function offered_domains() {
  await act(async () => {
    root.render(<DomainList />);
  });

  return container.textContent;
}

describe("use_owner_address_domains", () => {
  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    load_eligibility.mockReset();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("keeps aster.cx for an owner from before the launch", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    load_eligibility.mockResolvedValue({ data: { predates_new_domain: true } });

    expect(await offered_domains()).toBe("aster.me astermail.org aster.cx");
  });

  it("offers a newer owner the sign-up domains only", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    load_eligibility.mockResolvedValue({
      data: { predates_new_domain: false },
    });

    expect(await offered_domains()).toBe("aster.me astermail.org");
  });

  it("offers the sign-up domains when the account can't be read", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    load_eligibility.mockResolvedValue({
      data: undefined,
      code: "NETWORK_ERROR",
    });

    expect(await offered_domains()).toBe("aster.me astermail.org");
  });

  it("doesn't ask the server before the launch", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "");

    expect(await offered_domains()).toBe("astermail.org aster.cx");
    expect(load_eligibility).not.toHaveBeenCalled();
  });
});
