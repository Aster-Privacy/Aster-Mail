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
import { describe, expect, it, vi } from "vitest";

vi.mock("./client", () => ({
  api_client: { get: vi.fn(), post: vi.fn(), patch: vi.fn() },
}));

const { validate_domain_name, normalize_domain_input } =
  await import("./domains");

describe("validate_domain_name www prefix", () => {
  it("rejects a leading www label with the specific key", () => {
    for (const domain of [
      "www.example.com",
      "WWW.example.com",
      "www.sub.example.com",
    ]) {
      const result = validate_domain_name(domain);

      expect(result.valid, domain).toBe(false);
      expect(result.error_key, domain).toBe("errors.domain_www_prefix");
    }
  });

  it("accepts names that only contain www elsewhere", () => {
    for (const domain of [
      "example.com",
      "awww.com",
      "www2.example.com",
      "mywww.example.com",
      "www.com",
    ]) {
      expect(validate_domain_name(domain).valid, domain).toBe(true);
    }
  });
});

describe("normalize_domain_input", () => {
  it("accepts a domain typed with or without a web address prefix", () => {
    for (const input of [
      "harborandpine.com",
      "https://harborandpine.com",
      "http://harborandpine.com/",
      "HTTPS://www.HarborAndPine.com/contact?x=1#top",
      "www.harborandpine.com",
      "  harborandpine.com.  ",
      "harborandpine.com:443",
    ]) {
      const domain = normalize_domain_input(input);

      expect(domain, input).toBe("harborandpine.com");
      expect(validate_domain_name(domain).valid, input).toBe(true);
    }
  });

  it("keeps subdomains and names that only start with www letters", () => {
    expect(normalize_domain_input("https://mail.example.co.uk")).toBe(
      "mail.example.co.uk",
    );
    expect(normalize_domain_input("wwwexample.com")).toBe("wwwexample.com");
    expect(normalize_domain_input("www.com")).toBe("www.com");
  });
});
