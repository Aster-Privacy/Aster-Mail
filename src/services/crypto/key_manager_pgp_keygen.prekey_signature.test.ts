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
import { describe, it, expect } from "vitest";
import * as openpgp from "openpgp";

import { generate_signed_prekey } from "@/services/crypto/key_manager_pgp_keygen";

describe("generate_signed_prekey", () => {
  it("signs the exact prekey bytes with a detached signature", async () => {
    const passphrase = "a long test password";
    const identity = await openpgp.generateKey({
      type: "ecc",
      curve: "ed25519Legacy",
      userIDs: [{ name: "tester", email: "tester@astermail.org" }],
      passphrase,
      format: "armored",
    });

    const { keypair, signature } = await generate_signed_prekey(
      "tester",
      "tester@astermail.org",
      passphrase,
      identity.privateKey,
    );

    expect(signature).toContain("BEGIN PGP SIGNATURE");
    expect(signature).not.toContain("BEGIN PGP SIGNED MESSAGE");

    const verification = await openpgp.verify({
      message: await openpgp.createMessage({
        binary: new TextEncoder().encode(keypair.public_key),
      }),
      signature: await openpgp.readSignature({ armoredSignature: signature }),
      verificationKeys: await openpgp.readKey({
        armoredKey: identity.publicKey,
      }),
    });

    expect(await verification.signatures[0].verified).toBe(true);
  });
});
