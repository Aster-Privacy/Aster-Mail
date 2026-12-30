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
import { describe, expect, it, vi } from "vitest";

vi.mock("@/hooks/use_sender_aliases", () => ({
  is_signature_bindable_sender_type: (type: string) =>
    type === "alias" || type === "domain" || type === "ghost",
}));

import {
  address_owner,
  build_address_groups,
  legacy_alias_id,
  signature_addresses,
  toggle_address,
  toggle_address_group,
  used_addresses,
} from "@/lib/signature_addresses";
import {
  signature_for_sender,
  signatures_for_sender,
} from "@/lib/sender_signature";
import { get_signature_for_alias } from "@/services/api/signatures";

interface Sig {
  id: string;
  name: string;
  alias_id: string | null;
  address_ids: string[];
  is_default: boolean;
}

const work: Sig = {
  id: "work",
  name: "Work",
  alias_id: "a1",
  address_ids: ["primary", "a1", "d1"],
  is_default: false,
};
const fallback: Sig = {
  id: "fallback",
  name: "Fallback",
  alias_id: null,
  address_ids: ["a2"],
  is_default: true,
};
const loose: Sig = {
  id: "loose",
  name: "Loose",
  alias_id: null,
  address_ids: [],
  is_default: false,
};
const list = [work, fallback, loose];

const resolve = (id: string | null) =>
  get_signature_for_alias(id, list as never) as unknown as Sig | null;
const pick = (id: string, type: string) =>
  signature_for_sender({ id, type: type as never }, resolve, fallback)?.id ??
  null;

describe("which signature applies to a From address", () => {
  it("uses the signature assigned to the primary address", () => {
    expect(pick("primary", "primary")).toBe("work");
  });

  it("matches a custom domain address by its bare or prefixed id", () => {
    expect(pick("domain-d1", "domain")).toBe("work");
  });

  it("uses one signature for several addresses", () => {
    expect(pick("a1", "alias")).toBe("work");
  });

  it("keeps the default usable while it also has addresses", () => {
    expect(pick("a2", "alias")).toBe("fallback");
    expect(pick("a9", "alias")).toBe("fallback");
  });

  it("uses the default for an external account", () => {
    expect(pick("x1", "external")).toBe("fallback");
  });

  it("never gives a ghost address the default", () => {
    expect(pick("ghost-g1", "ghost")).toBeNull();
  });

  it("has no fallback when there is no default", () => {
    expect(get_signature_for_alias("a9", [loose] as never)).toBeNull();
  });

  it("reads the single address an older server returns", () => {
    expect(signature_addresses({ alias_id: "a7" })).toEqual(["a7"]);
    expect(signature_addresses({ alias_id: null })).toEqual([]);
    expect(
      get_signature_for_alias("a7", [{ alias_id: "a7" }] as never),
    ).not.toBeNull();
  });

  it("offers assigned, default and unassigned signatures in the picker", () => {
    const ids = (sender: { id: string; type: never }) =>
      signatures_for_sender(sender, list).map((s) => s.id);

    expect(ids({ id: "primary", type: "primary" as never })).toEqual([
      "work",
      "fallback",
      "loose",
    ]);
    expect(ids({ id: "a9", type: "alias" as never })).toEqual([
      "fallback",
      "loose",
    ]);
    expect(ids({ id: "ghost-g1", type: "ghost" as never })).toEqual([]);
  });
});

const option = (
  id: string,
  email: string,
  type: string,
  is_enabled = true,
  is_catch_all = false,
) => ({ id, email, type, is_enabled, is_catch_all });

const options = [
  option("a2", "zed@aster.cx", "alias"),
  option("domain-d1", "me@acme.test", "domain"),
  option("domain-d2", "all@acme.test", "domain", true, true),
  option("a1", "abe@astermail.org", "alias"),
  option("primary", "me@astermail.org", "primary"),
  option("x1", "me@elsewhere.test", "external"),
  option("a3", "off@astermail.org", "alias", false),
  option("a4", "gone@astermail.org", "alias", false),
];

describe("the Apply to list", () => {
  const groups = build_address_groups(options, ["a3"], true);

  it("groups by domain with the primary domain and address first", () => {
    expect(groups.map((group) => group.domain)).toEqual([
      "astermail.org",
      "acme.test",
      "aster.cx",
    ]);
    expect(groups[0].addresses.map((a) => a.email)).toEqual([
      "me@astermail.org",
      "abe@astermail.org",
      "off@astermail.org",
    ]);
    expect(groups[0].addresses[2].is_off).toBe(true);
    expect(groups[1].addresses.map((a) => a.email)).toEqual(["me@acme.test"]);
  });

  it("leaves out the primary address on an older server", () => {
    const legacy = build_address_groups(options, [], false);

    expect(
      legacy.flatMap((group) => group.addresses).map((a) => a.id),
    ).not.toContain("primary");
  });

  it("selects and clears a whole domain without touching others", () => {
    const all = toggle_address_group(["a2", "hidden"], groups[0]);

    expect(all).toEqual(["a2", "hidden", "primary", "a1", "a3"]);
    expect(toggle_address_group(all, groups[0])).toEqual(["a2", "hidden"]);
  });

  it("keeps ids it cannot show and allows one address on an older server", () => {
    expect(toggle_address(["hidden"], "a1", true)).toEqual(["hidden", "a1"]);
    expect(toggle_address(["a2"], "a1", false)).toEqual(["a1"]);
    expect(toggle_address(["d1"], "domain-d1", true)).toEqual([]);
  });

  it("names the signature that already uses an address", () => {
    expect(address_owner(list, "domain-d1", null)?.name).toBe("Work");
    expect(address_owner(list, "domain-d1", "work")).toBeNull();
  });

  it("lists the addresses a signature is used by", () => {
    expect(used_addresses(work, options)).toEqual([
      "abe@astermail.org",
      "me@acme.test",
      "me@astermail.org",
    ]);
  });

  it("sends a representative address for older apps", () => {
    expect(legacy_alias_id(["primary", "a1"])).toBe("a1");
    expect(legacy_alias_id(["primary"])).toBeNull();
  });
});
