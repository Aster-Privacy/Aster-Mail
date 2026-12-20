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
import { expect, it } from "vitest";
import { base64_to_array } from "./base64";
import { build_contact_rekey } from "./contact_rekey";

it("refreshes the contact digest and search tokens with the new key", async () => {
  const generate = () => crypto.subtle.generateKey(
    { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"],
  );
  const hmac = await generate();
  const search = await generate();
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const contact = {
    first_name: "Ana",
    last_name: "Lee",
    emails: ["ANA@example.org"],
    company: "Aster",
  };
  const sealed = new Uint8Array(72).buffer;
  const row = await build_contact_rekey("row", 2, sealed, nonce, contact, hmac, search);
  const verify = (key: CryptoKey, digest: string | undefined, value: string) =>
    crypto.subtle.verify("HMAC", key, base64_to_array(digest ?? ""), new TextEncoder().encode(value));

  expect(row.data_version).toBe(2);
  expect(await verify(hmac, row.integrity_hash, row.encrypted_data + ":" + row.data_nonce + ":2")).toBe(true);
  expect(await verify(hmac, row.contact_token, "ana lee ana@example.org")).toBe(true);
  expect(await verify(search, row.name_search_token, "ana lee")).toBe(true);
  expect(await verify(search, row.email_search_token, "ana@example.org")).toBe(true);
  expect(await verify(search, row.company_search_token, "aster")).toBe(true);
  await expect(build_contact_rekey("row", 0, sealed, nonce, contact, hmac, search)).rejects.toThrow();
});
