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
import { describe, it, expect } from "vitest";

import {
  is_personal_mail_address,
  is_personal_mail_domain,
} from "./personal_mail_domains";

describe("is_personal_mail_domain", () => {
  it("matches personal mail providers", () => {
    for (const domain of [
      "gmail.com",
      "googlemail.com",
      "icloud.com",
      "proton.me",
      "pm.me",
      "tuta.com",
      "web.de",
      "mail.ru",
      "qq.com",
      "naver.com",
      "fastmail.com",
      "comcast.net",
      "orange.fr",
      "uol.com.br",
    ]) {
      expect(is_personal_mail_domain(domain)).toBe(true);
    }
  });

  it("matches subdomains of personal mail providers", () => {
    expect(is_personal_mail_domain("mail.gmail.com")).toBe(true);
    expect(is_personal_mail_domain("smtp.mail.yahoo.com")).toBe(true);
    expect(is_personal_mail_domain("eu.outlook.com")).toBe(true);
    expect(is_personal_mail_domain("alerts.icloud.com")).toBe(true);
  });

  it("matches country variants of providers that use many endings", () => {
    for (const domain of [
      "hotmail.com",
      "hotmail.co.uk",
      "hotmail.fr",
      "outlook.com",
      "outlook.fr",
      "outlook.com.au",
      "live.com",
      "live.co.uk",
      "yahoo.com",
      "yahoo.co.jp",
      "yahoo.com.br",
      "yahoo.fr",
      "gmx.de",
      "gmx.net",
      "gmx.at",
      "yandex.com",
      "yandex.ru",
    ]) {
      expect(is_personal_mail_domain(domain)).toBe(true);
    }
  });

  it("matches Aster addresses", () => {
    expect(is_personal_mail_domain("astermail.org")).toBe(true);
    expect(is_personal_mail_domain("aster.cx")).toBe(true);
  });

  it("ignores case, spaces and a trailing dot", () => {
    expect(is_personal_mail_domain(" Gmail.COM ")).toBe(true);
    expect(is_personal_mail_domain("hotmail.co.uk.")).toBe(true);
  });

  it("does not match company domains that only look similar", () => {
    for (const domain of [
      "example.com",
      "shop.example.co.uk",
      "golive.com",
      "live.nation.com",
      "yahoofinance.example",
      "notgmail.com",
      "gmail.com.example",
      "outlook.example.com",
      "",
      "..",
    ]) {
      expect(is_personal_mail_domain(domain)).toBe(false);
    }
  });
});

describe("is_personal_mail_address", () => {
  it("reads the domain after the last at sign", () => {
    expect(is_personal_mail_address("someone@gmail.com")).toBe(true);
    expect(is_personal_mail_address("news@shop.example")).toBe(false);
    expect(is_personal_mail_address("no-domain")).toBe(false);
  });
});
