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
import { x25519 } from "@noble/curves/ed25519.js";
import { concatBytes } from "@noble/hashes/utils.js";
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { describe, expect, it } from "vitest";

import vector_text from "./device_envelope_vector.txt?raw";
import {
  type envelope_recipient,
  base64url_decode,
  envelope_v2_transcript,
  open_vault_key_envelope,
  seal_vault_key_for_device,
} from "./device_envelope";
import {
  type link_proof,
  derive_link_proof_key,
  format_proof_code,
  generate_proof_code,
  link_proof_nonce,
  normalize_proof_code,
} from "./device_link_proof";

const vector = Object.fromEntries(
  vector_text
    .split(/\r?\n/)
    .filter((line) => line.includes("="))
    .map((line) => {
      const index = line.indexOf("=");

      return [line.slice(0, index), line.slice(index + 1).trim()];
    }),
) as Record<string, string>;

const recipient: envelope_recipient = {
  ed25519_pk: base64url_decode(vector.ed25519_pk),
  mlkem_pk: base64url_decode(vector.mlkem_pk),
  x25519_pk: base64url_decode(vector.x25519_pk),
};
const plaintext = new TextEncoder().encode(vector.plaintext);
const code_proof: link_proof = {
  link_code: vector.link_code,
  source: { kind: "code", code: vector.proof_code },
};
const secret_proof: link_proof = {
  link_code: vector.link_code,
  source: { kind: "secret", secret: base64url_decode(vector.proof_secret) },
};

const NONCE_START = 4 + 32 + 1088;

function nonce_of(sealed: Uint8Array): Uint8Array {
  return sealed.slice(NONCE_START, NONCE_START + 24);
}

function shared_secrets_of(sealed: Uint8Array): Uint8Array {
  return concatBytes(
    ml_kem768.decapsulate(
      sealed.slice(36, NONCE_START),
      base64url_decode(vector.mlkem_decaps),
    ),
    x25519.getSharedSecret(
      base64url_decode(vector.x25519_scalar),
      sealed.slice(4, 36),
    ),
  );
}

function open(sealed: Uint8Array): Uint8Array {
  return open_vault_key_envelope(
    sealed,
    recipient,
    base64url_decode(vector.mlkem_decaps),
    base64url_decode(vector.x25519_scalar),
  );
}

async function expected_nonce(
  sealed: Uint8Array,
  proof: link_proof,
  keys = recipient,
  shared_secrets = shared_secrets_of(sealed),
): Promise<Uint8Array> {
  return link_proof_nonce(
    await derive_link_proof_key(proof, keys),
    proof.link_code,
    envelope_v2_transcript(
      keys,
      sealed.slice(4, 36),
      sealed.slice(36, NONCE_START),
    ),
    shared_secrets,
    open(sealed),
  );
}

describe("proof code", () => {
  it("has 16 characters from the unambiguous alphabet", () => {
    const codes = Array.from({ length: 50 }, generate_proof_code);

    for (const code of codes) {
      expect(code).toMatch(/^([A-HJ-NP-Z2-9]{4}-){3}[A-HJ-NP-Z2-9]{4}$/);
    }
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("accepts any grouping and case, and refuses partial or foreign input", () => {
    expect(normalize_proof_code(" abcd-efgh jklm-npqr ")).toBe(
      "ABCDEFGHJKLMNPQR",
    );
    expect(normalize_proof_code("ABCD-EFGH-JKLM-NPQ")).toBeNull();
    expect(normalize_proof_code("ABCD-EFGH-JKLM-NPQ0")).toBeNull();
    expect(normalize_proof_code("")).toBeNull();
    expect(format_proof_code("abcdefghjklmnpqrst")).toBe("ABCD-EFGH-JKLM-NPQR");
    expect(format_proof_code("ab-c")).toBe("ABC");
  });
});

describe("link proof", () => {
  it.each([
    ["code", "envelope_v2_proof_code", code_proof],
    ["secret", "envelope_v2_proof_secret", secret_proof],
  ])("matches the shared %s vector", async (_kind, key, proof) => {
    const sealed = base64url_decode(vector[key]);

    expect(open(sealed)).toEqual(plaintext);
    expect(nonce_of(sealed)).toEqual(await expected_nonce(sealed, proof));
  });

  it("seals an envelope that released readers open", async () => {
    for (const proof of [code_proof, secret_proof]) {
      const sealed = await seal_vault_key_for_device(
        plaintext,
        recipient,
        2,
        proof,
      );

      expect(open(sealed)).toEqual(plaintext);
      expect(nonce_of(sealed)).toEqual(await expected_nonce(sealed, proof));
    }
  });

  it("depends on both secrets that only the two devices share", async () => {
    const sealed = base64url_decode(vector.envelope_v2_proof_code);

    for (const index of [0, 32]) {
      const shared_secrets = shared_secrets_of(sealed);

      shared_secrets[index] ^= 1;
      expect(nonce_of(sealed)).not.toEqual(
        await expected_nonce(sealed, code_proof, recipient, shared_secrets),
      );
    }
  });

  it("does not match an envelope sealed without a proof", async () => {
    const sealed = await seal_vault_key_for_device(plaintext, recipient, 2);

    expect(open(sealed)).toEqual(plaintext);
    expect(nonce_of(sealed)).not.toEqual(
      await expected_nonce(sealed, code_proof),
    );
  });

  it("depends on the code, the link request and the device keys", async () => {
    const sealed = base64url_decode(vector.envelope_v2_proof_code);
    const others: [link_proof, envelope_recipient][] = [
      [
        {
          ...code_proof,
          source: { kind: "code", code: "ABCDEFGHJKLMNPQS" },
        },
        recipient,
      ],
      [{ ...code_proof, link_code: "ABCD2346" }, recipient],
      [code_proof, { ...recipient, ed25519_pk: recipient.x25519_pk }],
    ];

    for (const [proof, keys] of others) {
      expect(nonce_of(sealed)).not.toEqual(
        await expected_nonce(sealed, proof, keys),
      );
    }
  });

  it("refuses malformed inputs", async () => {
    await expect(
      derive_link_proof_key({ ...code_proof, link_code: "ABC" }, recipient),
    ).rejects.toThrow("link code size");
    await expect(
      derive_link_proof_key(
        {
          ...code_proof,
          source: { kind: "secret", secret: new Uint8Array(31) },
        },
        recipient,
      ),
    ).rejects.toThrow("link secret size");
    await expect(
      derive_link_proof_key(
        { ...code_proof, source: { kind: "code", code: "ABCD" } },
        recipient,
      ),
    ).rejects.toThrow("proof code size");
  });
});
