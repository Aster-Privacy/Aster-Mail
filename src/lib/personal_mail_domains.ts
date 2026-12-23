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
const EXACT_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "msn.com",
  "windowslive.com",
  "passport.com",
  "ymail.com",
  "rocketmail.com",
  "aol.com",
  "aim.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "proton.me",
  "protonmail.com",
  "protonmail.ch",
  "pm.me",
  "tutanota.com",
  "tutanota.de",
  "tutamail.com",
  "tuta.io",
  "tuta.com",
  "keemail.me",
  "web.de",
  "mail.com",
  "email.com",
  "zoho.com",
  "zohomail.com",
  "zohomail.eu",
  "ya.ru",
  "mail.ru",
  "inbox.ru",
  "bk.ru",
  "list.ru",
  "qq.com",
  "163.com",
  "126.com",
  "yeah.net",
  "sina.com",
  "naver.com",
  "daum.net",
  "hanmail.net",
  "fastmail.com",
  "fastmail.fm",
  "hey.com",
  "posteo.de",
  "posteo.net",
  "mailbox.org",
  "mailfence.com",
  "startmail.com",
  "disroot.org",
  "riseup.net",
  "comcast.net",
  "verizon.net",
  "att.net",
  "sbcglobal.net",
  "bellsouth.net",
  "cox.net",
  "charter.net",
  "earthlink.net",
  "optonline.net",
  "orange.fr",
  "wanadoo.fr",
  "free.fr",
  "laposte.net",
  "sfr.fr",
  "libero.it",
  "virgilio.it",
  "tiscali.it",
  "alice.it",
  "t-online.de",
  "freenet.de",
  "seznam.cz",
  "wp.pl",
  "o2.pl",
  "interia.pl",
  "onet.pl",
  "rediffmail.com",
  "btinternet.com",
  "sky.com",
  "virginmedia.com",
  "ntlworld.com",
  "bigpond.com",
  "shaw.ca",
  "rogers.com",
  "sympatico.ca",
  "uol.com.br",
  "bol.com.br",
  "terra.com.br",
  "aster.me",
  "astermail.org",
  "aster.cx",
  "astermail.me",
  "astermail.net",
  "aster.me",
]);

const ANY_SUFFIX_LABELS = new Set([
  "outlook",
  "hotmail",
  "live",
  "yahoo",
  "gmx",
  "yandex",
]);

const GENERIC_SECOND_LEVELS = new Set([
  "co",
  "com",
  "net",
  "org",
  "ne",
  "or",
  "ac",
  "gov",
  "edu",
  "gen",
  "ltd",
  "plc",
]);

const TLD_PATTERN = /^[a-z]{2,}$/;

function normalize_domain(domain: string): string {
  return (domain ?? "").trim().toLowerCase().replace(/\.+$/, "");
}

function is_public_suffix_tail(labels: string[]): boolean {
  if (labels.length === 1) return TLD_PATTERN.test(labels[0]);
  if (labels.length === 2) {
    return GENERIC_SECOND_LEVELS.has(labels[0]) && TLD_PATTERN.test(labels[1]);
  }

  return false;
}

export function is_personal_mail_domain(domain: string): boolean {
  const normalized = normalize_domain(domain);

  if (!normalized) return false;

  const labels = normalized.split(".");

  if (labels.some((label) => label.length === 0)) return false;

  for (let i = 0; i < labels.length - 1; i++) {
    if (EXACT_DOMAINS.has(labels.slice(i).join("."))) return true;
    if (
      ANY_SUFFIX_LABELS.has(labels[i]) &&
      is_public_suffix_tail(labels.slice(i + 1))
    ) {
      return true;
    }
  }

  return false;
}

export function is_personal_mail_address(email: string): boolean {
  const at = (email ?? "").lastIndexOf("@");

  if (at < 0) return false;

  return is_personal_mail_domain(email.slice(at + 1));
}
