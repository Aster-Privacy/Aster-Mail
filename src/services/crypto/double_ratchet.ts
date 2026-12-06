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
import {
  array_to_base64,
  base64_to_array,
  canonical_base64_to_array,
} from "./base64";
import {
  encode_ratchet_header_ad,
  type RatchetHeaderFields,
} from "./handshake_encoding";
import { handshake_writes_bound_headers } from "./ratchet_header_binding";
import {
  record_received_chain,
  type ReceivedChain,
} from "./ratchet_received_chains";
import {
  MAX_HEADER_COUNTER,
  is_header_counter,
  is_valid_serialized_state,
} from "./ratchet_state_shape";
import {
  SkipBudgetError,
  clamp_skipped_timestamps,
  consume_skip_budget,
  keep_existing_skipped_keys,
  MAX_UNBOUND_SKIP,
  prune_skipped_keys,
} from "./ratchet_skipped_keys";
import {
  failed_opening,
  opening_attempt_key,
  remember_failed_opening,
} from "./ratchet_failed_openings";
import {
  assert_key_commitment,
  derive_key_commitment,
} from "./ratchet_key_commitment";

import { zero_uint8_array } from "@/services/crypto/secure_memory";
import { HASH_ALG } from "@/services/crypto/constants";
import { ratchet_unbound_policy } from "@/services/format_retirement/policies";
import {
  is_ratchet_key_commitment_required,
  is_ratchet_key_commitment_sent,
} from "@/services/crypto/crypto_enforcement_policy";

const ECDH_ALGORITHM = "ECDH";
const ECDH_CURVE = "P-256";

const KDF_INFO_ROOT = new TextEncoder().encode("Aster Mail_Root_KDF");
const KDF_INFO_CHAIN = new TextEncoder().encode("Aster Mail_Chain_KDF");
const MAX_SKIP = 1000;

interface RatchetKeyPair {
  public_key: Uint8Array;
  secret_key: Uint8Array;
}

export interface SkippedMessageKey {
  dh_public: string;
  message_number: number;
  message_key: string;
  timestamp: number;
}

export interface BootstrapData {
  ephemeral_key: string;
  pq_ciphertext?: string;
  pq_key_id?: number;
  sender_identity_key?: string;
  recipient_identity_key?: string;
  recipient_pq_identity_key?: string;
  x3dh_version?: number;
  one_time_prekey_id?: number;
  signed_prekey_id?: string;
  initiator_fingerprint?: string;
}

export interface RatchetState {
  dh_keypair: {
    public_key: string;
    secret_key: string;
  };
  dh_remote_public: string | null;
  root_key: string;
  chain_key_send: string | null;
  chain_key_recv: string | null;
  send_message_number: number;
  recv_message_number: number;
  previous_chain_length: number;
  epoch?: number;
  skipped_message_keys: SkippedMessageKey[];
  received_chains?: ReceivedChain[];
  version: number;
  dirty_since_sync: boolean;
  created_at: number;
  updated_at: number;
  bootstrap?: BootstrapData;
  remote_identity_key?: string;
  header_bound?: boolean;
  key_committed?: boolean;
  weak_bootstrap?: boolean;
  account_unbound?: boolean;
  session_binding?: string;
}

export interface SerializedState {
  state: RatchetState;
  conversation_id: string;
}

type MessageHeader = RatchetHeaderFields;

interface EncryptedMessage {
  header: MessageHeader;
  ciphertext: string;
  nonce: string;
  kc?: string;
}

function header_ad(
  header: MessageHeader,
  session_binding?: string,
): Uint8Array | null {
  if (
    session_binding &&
    ((header.v ?? 1) < 3 || header.sb !== session_binding)
  ) {
    throw new Error("Refusing a header outside the bound session");
  }

  return encode_ratchet_header_ad(header);
}

const MAX_HEADER_VERSION = 3;
const RAW_P256_PUBLIC_KEY_LEN = 65;

function is_header_version(value: unknown): boolean {
  return (
    value === undefined ||
    (typeof value === "number" &&
      Number.isInteger(value) &&
      value >= 1 &&
      value <= MAX_HEADER_VERSION)
  );
}

function is_canonical_dh_public(value: unknown): boolean {
  if (typeof value !== "string") return false;

  try {
    const bytes = base64_to_array(value);

    return (
      bytes.length === RAW_P256_PUBLIC_KEY_LEN &&
      bytes[0] === 0x04 &&
      array_to_base64(bytes) === value
    );
  } catch {
    return false;
  }
}

function assert_well_formed_header(header: MessageHeader): void {
  if (
    !is_canonical_dh_public(header.dh_public) ||
    !is_header_counter(header.message_number) ||
    !is_header_counter(header.previous_chain_length) ||
    !is_header_version(header.v)
  ) {
    throw new Error("Malformed ratchet header");
  }
}

export class SkipLimitError extends Error {
  constructor() {
    super("Too many skipped messages");
    this.name = "SkipLimitError";
  }
}

export function is_skip_limit_error(error: unknown): boolean {
  return error instanceof SkipLimitError;
}

function header_skip_total(state: RatchetState, header: MessageHeader): number {
  if (
    state.dh_remote_public === null ||
    header.dh_public !== state.dh_remote_public
  ) {
    const rest_of_chain = state.chain_key_recv
      ? Math.max(0, header.previous_chain_length - state.recv_message_number)
      : 0;

    return rest_of_chain + header.message_number;
  }

  return Math.max(0, header.message_number - state.recv_message_number);
}

function bound_session_field(session_binding: Uint8Array | null | undefined): {
  session_binding?: string;
  header_bound?: boolean;
} {
  return session_binding
    ? { session_binding: array_to_base64(session_binding), header_bound: true }
    : {};
}

function clone_state(state: RatchetState): RatchetState {
  return {
    dh_keypair: { ...state.dh_keypair },
    dh_remote_public: state.dh_remote_public,
    root_key: state.root_key,
    chain_key_send: state.chain_key_send,
    chain_key_recv: state.chain_key_recv,
    send_message_number: state.send_message_number,
    recv_message_number: state.recv_message_number,
    previous_chain_length: state.previous_chain_length,
    epoch: state.epoch ?? 0,
    skipped_message_keys: state.skipped_message_keys.map((k) => ({ ...k })),
    received_chains: state.received_chains?.map((c) => ({ ...c })),
    version: state.version,
    dirty_since_sync: state.dirty_since_sync,
    created_at: state.created_at,
    updated_at: state.updated_at,
    bootstrap: state.bootstrap ? { ...state.bootstrap } : undefined,
    remote_identity_key: state.remote_identity_key,
    header_bound: state.header_bound,
    key_committed: state.key_committed,
    weak_bootstrap: state.weak_bootstrap,
    account_unbound: state.account_unbound,
    session_binding: state.session_binding,
  };
}

async function generate_dh_keypair(): Promise<RatchetKeyPair> {
  const keypair = await crypto.subtle.generateKey(
    { name: ECDH_ALGORITHM, namedCurve: ECDH_CURVE },
    true,
    ["deriveBits"],
  );

  const public_key_raw = await crypto.subtle.exportKey(
    "raw",
    keypair.publicKey,
  );
  const private_key_jwk = await crypto.subtle.exportKey(
    "jwk",
    keypair.privateKey,
  );
  const private_key_d = base64_to_array(
    private_key_jwk.d!.replace(/-/g, "+").replace(/_/g, "/"),
  );

  return {
    public_key: new Uint8Array(public_key_raw),
    secret_key: private_key_d,
  };
}

async function import_public_key(public_key: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    public_key,
    { name: ECDH_ALGORITHM, namedCurve: ECDH_CURVE },
    true,
    [],
  );
}

function to_base64url(bytes: Uint8Array): string {
  return array_to_base64(bytes)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");
}

function split_raw_public_key(public_key: Uint8Array): {
  x: Uint8Array;
  y: Uint8Array;
} {
  if (public_key.length !== 65 || public_key[0] !== 0x04) {
    throw new Error("Invalid uncompressed P-256 public key");
  }

  return {
    x: public_key.slice(1, 33),
    y: public_key.slice(33, 65),
  };
}

async function import_secret_key(
  secret_key: Uint8Array,
  public_key: Uint8Array,
): Promise<CryptoKey> {
  const { x, y } = split_raw_public_key(public_key);
  const jwk: JsonWebKey = {
    kty: "EC",
    crv: ECDH_CURVE,
    d: to_base64url(secret_key),
    x: to_base64url(x),
    y: to_base64url(y),
  };

  return crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: ECDH_ALGORITHM, namedCurve: ECDH_CURVE },
    false,
    ["deriveBits"],
  );
}

async function dh(
  secret_key: CryptoKey,
  public_key: CryptoKey,
): Promise<Uint8Array> {
  const shared_bits = await crypto.subtle.deriveBits(
    { name: ECDH_ALGORITHM, public: public_key },
    secret_key,
    256,
  );

  return new Uint8Array(shared_bits);
}

async function hkdf(
  input_key_material: Uint8Array,
  salt: Uint8Array,
  info: Uint8Array,
  output_length: number,
): Promise<Uint8Array> {
  const key_material = await crypto.subtle.importKey(
    "raw",
    input_key_material,
    "HKDF",
    false,
    ["deriveBits"],
  );

  const derived = await crypto.subtle.deriveBits(
    { name: "HKDF", salt, info, hash: HASH_ALG },
    key_material,
    output_length * 8,
  );

  return new Uint8Array(derived);
}

async function kdf_root_key(
  root_key: Uint8Array,
  dh_output: Uint8Array,
): Promise<{ new_root_key: Uint8Array; chain_key: Uint8Array }> {
  const output = await hkdf(dh_output, root_key, KDF_INFO_ROOT, 64);

  return {
    new_root_key: output.slice(0, 32),
    chain_key: output.slice(32, 64),
  };
}

async function kdf_chain_key(
  chain_key: Uint8Array,
): Promise<{ new_chain_key: Uint8Array; message_key: Uint8Array }> {
  const output = await hkdf(chain_key, new Uint8Array(32), KDF_INFO_CHAIN, 64);

  return {
    new_chain_key: output.slice(0, 32),
    message_key: output.slice(32, 64),
  };
}

async function encrypt_with_key(
  plaintext: Uint8Array,
  message_key: Uint8Array,
  associated_data: Uint8Array | null,
): Promise<{ ciphertext: Uint8Array; nonce: Uint8Array }> {
  const key = await crypto.subtle.importKey(
    "raw",
    message_key,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );

  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const params: AesGcmParams = associated_data
    ? { name: "AES-GCM", iv: nonce, additionalData: associated_data }
    : { name: "AES-GCM", iv: nonce };
  const ciphertext = await crypto.subtle.encrypt(params, key, plaintext);

  return {
    ciphertext: new Uint8Array(ciphertext),
    nonce,
  };
}

interface OpenedMessage {
  plaintext: Uint8Array;
  header_bound: boolean;
  key_committed: boolean;
}

const GCM_NONCE_LEN = 12;
const ENCODED_NONCE_MAX_LEN = 24;

function decode_message_nonce(encoded: unknown): Uint8Array {
  if (typeof encoded !== "string" || encoded.length > ENCODED_NONCE_MAX_LEN) {
    throw new Error("Malformed ratchet nonce");
  }

  const nonce = canonical_base64_to_array(encoded);

  if (!nonce || nonce.length !== GCM_NONCE_LEN) {
    throw new Error("Malformed ratchet nonce");
  }

  return nonce;
}

async function decrypt_with_key(
  ciphertext: Uint8Array,
  nonce: Uint8Array,
  message_key: Uint8Array,
  associated_data: Uint8Array | null,
  bound_session: boolean,
  commitment: unknown,
): Promise<OpenedMessage> {
  if (nonce.length !== GCM_NONCE_LEN) {
    throw new Error("Malformed ratchet nonce");
  }

  const key_committed = commitment !== undefined && commitment !== null;

  if (key_committed) await assert_key_commitment(message_key, commitment);

  const key = await crypto.subtle.importKey(
    "raw",
    message_key,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );

  const unbound = bound_session ? "refuse_unbound" : ratchet_unbound_policy();

  if (!associated_data) {
    if (unbound === "refuse_unbound") {
      throw new Error("Refusing an unbound ratchet message");
    }

    const plaintext = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: nonce },
      key,
      ciphertext,
    );

    return {
      plaintext: new Uint8Array(plaintext),
      header_bound: false,
      key_committed,
    };
  }

  try {
    const plaintext = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: nonce, additionalData: associated_data },
      key,
      ciphertext,
    );

    return {
      plaintext: new Uint8Array(plaintext),
      header_bound: true,
      key_committed,
    };
  } catch (bound_error) {
    if (unbound === "refuse_unbound") throw bound_error;

    try {
      const plaintext = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: nonce },
        key,
        ciphertext,
      );

      return {
        plaintext: new Uint8Array(plaintext),
        header_bound: false,
        key_committed,
      };
    } catch {
      throw bound_error;
    }
  }
}

export class InvalidRatchetStateError extends Error {
  constructor() {
    super("Invalid ratchet state");
    this.name = "InvalidRatchetStateError";
  }
}

export class DoubleRatchet {
  private state: RatchetState;
  private conversation_id: string;

  private constructor(state: RatchetState, conversation_id: string) {
    this.state = state;
    this.conversation_id = conversation_id;
  }

  static async init_sender(
    shared_secret: Uint8Array,
    remote_public_key: Uint8Array,
    conversation_id: string,
    remote_identity_key?: string,
    session_binding?: Uint8Array | null,
  ): Promise<DoubleRatchet> {
    const dh_keypair = await generate_dh_keypair();
    const secret_key = await import_secret_key(
      dh_keypair.secret_key,
      dh_keypair.public_key,
    );
    const public_key = await import_public_key(remote_public_key);
    const dh_output = await dh(secret_key, public_key);

    const { new_root_key, chain_key } = await kdf_root_key(
      shared_secret,
      dh_output,
    );

    const state: RatchetState = {
      dh_keypair: {
        public_key: array_to_base64(dh_keypair.public_key),
        secret_key: array_to_base64(dh_keypair.secret_key),
      },
      dh_remote_public: array_to_base64(remote_public_key),
      root_key: array_to_base64(new_root_key),
      chain_key_send: array_to_base64(chain_key),
      chain_key_recv: null,
      send_message_number: 0,
      recv_message_number: 0,
      previous_chain_length: 0,
      epoch: 0,
      skipped_message_keys: [],
      version: 1,
      dirty_since_sync: false,
      created_at: Date.now(),
      updated_at: Date.now(),
      ...(remote_identity_key ? { remote_identity_key } : {}),
      ...bound_session_field(session_binding),
    };

    return new DoubleRatchet(state, conversation_id);
  }

  static async init_receiver(
    shared_secret: Uint8Array,
    own_keypair: RatchetKeyPair,
    conversation_id: string,
    remote_identity_key?: string,
    session_binding?: Uint8Array | null,
  ): Promise<DoubleRatchet> {
    const state: RatchetState = {
      dh_keypair: {
        public_key: array_to_base64(own_keypair.public_key),
        secret_key: array_to_base64(own_keypair.secret_key),
      },
      dh_remote_public: null,
      root_key: array_to_base64(shared_secret),
      chain_key_send: null,
      chain_key_recv: null,
      send_message_number: 0,
      recv_message_number: 0,
      previous_chain_length: 0,
      epoch: 0,
      skipped_message_keys: [],
      version: 1,
      dirty_since_sync: false,
      created_at: Date.now(),
      updated_at: Date.now(),
      remote_identity_key,
      ...bound_session_field(session_binding),
    };

    return new DoubleRatchet(state, conversation_id);
  }

  async encrypt(plaintext: string): Promise<EncryptedMessage> {
    const sealed = await this.encrypt_returning_message_key(plaintext);

    zero_uint8_array(sealed.message_key);

    return sealed.message;
  }

  async encrypt_returning_message_key(
    plaintext: string,
  ): Promise<{ message: EncryptedMessage; message_key: Uint8Array }> {
    if (this.state.send_message_number >= MAX_HEADER_COUNTER) {
      throw new Error("Cannot encrypt: sending chain is exhausted");
    }

    const encoder = new TextEncoder();
    const plaintext_bytes = encoder.encode(plaintext);

    if (!this.state.chain_key_send) {
      throw new Error("Cannot encrypt: sending chain not initialized");
    }

    const chain_key = base64_to_array(this.state.chain_key_send);
    const { new_chain_key, message_key } = await kdf_chain_key(chain_key);

    const header: MessageHeader = {
      dh_public: this.state.dh_keypair.public_key,
      previous_chain_length: this.state.previous_chain_length,
      message_number: this.state.send_message_number,
      v: this.state.session_binding ? 3 : 2,
      ...(this.state.session_binding ? { sb: this.state.session_binding } : {}),
    };

    const ad = header_ad(header);

    const { ciphertext, nonce } = await encrypt_with_key(
      plaintext_bytes,
      message_key,
      ad,
    );
    const kc = is_ratchet_key_commitment_sent()
      ? await derive_key_commitment(message_key)
      : undefined;

    this.state.chain_key_send = array_to_base64(new_chain_key);
    this.state.send_message_number++;
    this.state.dirty_since_sync = true;
    this.state.updated_at = Date.now();

    zero_uint8_array(chain_key);

    return {
      message: {
        header,
        ciphertext: array_to_base64(ciphertext),
        nonce: array_to_base64(nonce),
        ...(kc ? { kc } : {}),
      },
      message_key,
    };
  }

  static async decrypt_with_message_key(
    message: EncryptedMessage,
    message_key: Uint8Array,
  ): Promise<string> {
    assert_well_formed_header(message.header);

    const ad = header_ad(message.header);

    const opened = await decrypt_with_key(
      base64_to_array(message.ciphertext),
      decode_message_nonce(message.nonce),
      message_key,
      ad,
      (message.header.v ?? 1) >= 3,
      message.kc,
    );

    return new TextDecoder().decode(opened.plaintext);
  }

  async decrypt(message: EncryptedMessage): Promise<string> {
    assert_well_formed_header(message.header);

    const header_bound = (message.header.v ?? 1) >= 2;

    if (this.state.header_bound && !header_bound) {
      throw new Error("Refusing an unbound header on a bound session");
    }

    if (
      this.state.key_committed &&
      (message.kc === undefined || message.kc === null) &&
      is_ratchet_key_commitment_required()
    ) {
      throw new Error("Refusing an uncommitted message on a committed session");
    }

    if (message.header.message_number >= MAX_HEADER_COUNTER) {
      throw new Error("Malformed ratchet header");
    }

    const nonce = decode_message_nonce(message.nonce);

    const skip_work = clone_state(this.state);
    const skipped = await DoubleRatchet.try_skipped_message_keys_on(
      skip_work,
      message,
    );

    if (skipped !== null) {
      skip_work.dirty_since_sync = true;
      skip_work.updated_at = Date.now();
      if (skipped.header_bound) skip_work.header_bound = true;
      if (skipped.key_committed) skip_work.key_committed = true;
      this.state = skip_work;

      return new TextDecoder().decode(skipped.plaintext);
    }

    const skip_total = header_skip_total(this.state, message.header);

    if (skip_total > MAX_SKIP) throw new SkipLimitError();

    const attempt = opening_attempt_key(this.state, message);
    const earlier_failure = failed_opening(attempt);

    if (earlier_failure) throw earlier_failure;

    if (!consume_skip_budget(message, skip_total)) throw new SkipBudgetError();

    const work = clone_state(this.state);
    const header_dh_public = base64_to_array(message.header.dh_public);

    if (
      work.dh_remote_public === null ||
      message.header.dh_public !== work.dh_remote_public
    ) {
      await DoubleRatchet.skip_message_keys_on(
        work,
        message.header.previous_chain_length,
      );
      await DoubleRatchet.dh_ratchet_on(work, header_dh_public);
    }

    await DoubleRatchet.skip_message_keys_on(
      work,
      message.header.message_number,
    );

    if (!work.chain_key_recv) {
      throw new Error("Cannot decrypt: receiving chain not initialized");
    }

    const chain_key = base64_to_array(work.chain_key_recv);
    const { new_chain_key, message_key } = await kdf_chain_key(chain_key);

    const ciphertext = base64_to_array(message.ciphertext);

    const ad = header_ad(message.header, this.state.session_binding);

    let opened: OpenedMessage;

    try {
      opened = await decrypt_with_key(
        ciphertext,
        nonce,
        message_key,
        ad,
        this.state.header_bound === true || (message.header.v ?? 1) >= 3,
        message.kc,
      );
    } catch (error) {
      zero_uint8_array(chain_key);
      zero_uint8_array(message_key);
      remember_failed_opening(attempt, error as Error);
      throw error;
    }

    if (!opened.header_bound && skip_total > MAX_UNBOUND_SKIP) {
      zero_uint8_array(chain_key);
      zero_uint8_array(message_key);
      throw new SkipLimitError();
    }

    work.chain_key_recv = array_to_base64(new_chain_key);
    work.recv_message_number++;
    work.dirty_since_sync = true;
    work.updated_at = Date.now();
    if (opened.key_committed) work.key_committed = true;
    if (opened.header_bound) {
      work.header_bound = true;
    } else {
      work.skipped_message_keys = keep_existing_skipped_keys(
        this.state.skipped_message_keys,
        work.skipped_message_keys,
        work,
      );
    }
    this.state = work;

    zero_uint8_array(chain_key);
    zero_uint8_array(message_key);

    const decoder = new TextDecoder();

    return decoder.decode(opened.plaintext);
  }

  private static async try_skipped_message_keys_on(
    state: RatchetState,
    message: EncryptedMessage,
  ): Promise<OpenedMessage | null> {
    const index = state.skipped_message_keys.findIndex(
      (k) =>
        k.dh_public === message.header.dh_public &&
        k.message_number === message.header.message_number,
    );

    if (index === -1) {
      return null;
    }

    const skipped = state.skipped_message_keys[index];
    const nonce = decode_message_nonce(message.nonce);
    const message_key = base64_to_array(skipped.message_key);
    const ciphertext = base64_to_array(message.ciphertext);

    const ad = header_ad(message.header, state.session_binding);

    let opened: OpenedMessage;

    try {
      opened = await decrypt_with_key(
        ciphertext,
        nonce,
        message_key,
        ad,
        state.header_bound === true || (message.header.v ?? 1) >= 3,
        message.kc,
      );
    } catch {
      zero_uint8_array(message_key);

      return null;
    }

    state.skipped_message_keys.splice(index, 1);
    zero_uint8_array(message_key);

    return opened;
  }

  private static async skip_message_keys_on(
    state: RatchetState,
    until: number,
  ): Promise<void> {
    if (!state.chain_key_recv) {
      return;
    }

    if (until - state.recv_message_number > MAX_SKIP) {
      throw new SkipLimitError();
    }

    let chain_key = base64_to_array(state.chain_key_recv);

    while (state.recv_message_number < until) {
      const { new_chain_key, message_key } = await kdf_chain_key(chain_key);

      state.skipped_message_keys.push({
        dh_public: state.dh_remote_public!,
        message_number: state.recv_message_number,
        message_key: array_to_base64(message_key),
        timestamp: Date.now(),
      });

      zero_uint8_array(chain_key);
      chain_key = new_chain_key;
      state.recv_message_number++;
    }

    state.chain_key_recv = array_to_base64(chain_key);
    DoubleRatchet.cleanup_old_skipped_keys_on(state);
  }

  private static async dh_ratchet_on(
    state: RatchetState,
    remote_public_key: Uint8Array,
  ): Promise<void> {
    if (state.dh_remote_public !== null && state.chain_key_recv !== null) {
      state.received_chains = record_received_chain(
        state.received_chains,
        state.dh_remote_public,
        state.recv_message_number,
      );
    }

    state.previous_chain_length = state.send_message_number;
    state.epoch = (state.epoch ?? 0) + 1;
    state.send_message_number = 0;
    state.recv_message_number = 0;
    state.dh_remote_public = array_to_base64(remote_public_key);

    const root_key = base64_to_array(state.root_key);
    const secret_key = await import_secret_key(
      base64_to_array(state.dh_keypair.secret_key),
      base64_to_array(state.dh_keypair.public_key),
    );
    const public_key = await import_public_key(remote_public_key);

    const dh_output = await dh(secret_key, public_key);
    const { new_root_key, chain_key } = await kdf_root_key(root_key, dh_output);

    state.root_key = array_to_base64(new_root_key);
    state.chain_key_recv = array_to_base64(chain_key);

    const new_dh_keypair = await generate_dh_keypair();

    state.dh_keypair = {
      public_key: array_to_base64(new_dh_keypair.public_key),
      secret_key: array_to_base64(new_dh_keypair.secret_key),
    };

    const new_secret_key = await import_secret_key(
      new_dh_keypair.secret_key,
      new_dh_keypair.public_key,
    );
    const new_dh_output = await dh(new_secret_key, public_key);
    const { new_root_key: newer_root_key, chain_key: send_chain_key } =
      await kdf_root_key(new_root_key, new_dh_output);

    state.root_key = array_to_base64(newer_root_key);
    state.chain_key_send = array_to_base64(send_chain_key);

    zero_uint8_array(root_key);
    zero_uint8_array(dh_output);
    zero_uint8_array(new_root_key);
    zero_uint8_array(chain_key);
    zero_uint8_array(new_dh_keypair.secret_key);
    zero_uint8_array(new_dh_output);
    zero_uint8_array(newer_root_key);
    zero_uint8_array(send_chain_key);
  }

  private static cleanup_old_skipped_keys_on(state: RatchetState): void {
    state.skipped_message_keys = prune_skipped_keys(
      state.skipped_message_keys,
      state,
      Date.now(),
    );
  }

  get_public_key(): string {
    return this.state.dh_keypair.public_key;
  }

  get_conversation_id(): string {
    return this.conversation_id;
  }

  get_created_at(): number {
    return this.state.created_at;
  }

  get_state_version(): number {
    return this.state.version;
  }

  is_dirty_since_sync(): boolean {
    return this.state.dirty_since_sync;
  }

  mark_synced(): void {
    this.state.dirty_since_sync = false;
  }

  get_bootstrap(): BootstrapData | null {
    return this.state.bootstrap ?? null;
  }

  set_bootstrap(bootstrap: BootstrapData): void {
    this.state.bootstrap = bootstrap;
    this.note_handshake_version(bootstrap.x3dh_version);

    if (!this.state.remote_identity_key && bootstrap.recipient_identity_key) {
      this.state.remote_identity_key = bootstrap.recipient_identity_key;
    }
  }

  note_handshake_version(version: unknown): void {
    if (handshake_writes_bound_headers(version)) this.state.header_bound = true;
  }

  is_key_committed(): boolean {
    return this.state.key_committed === true;
  }

  get_remote_identity_key(): string | null {
    return this.state.remote_identity_key ?? null;
  }

  is_weak_bootstrap(): boolean {
    return this.state.weak_bootstrap === true;
  }

  mark_weak_bootstrap(): void {
    this.state.weak_bootstrap = true;
    this.state.dirty_since_sync = true;
  }

  is_account_unbound(): boolean {
    return this.state.account_unbound === true && !this.state.session_binding;
  }

  is_session_bound(): boolean {
    return Boolean(this.state.session_binding);
  }

  set_account_unbound(account_unbound: boolean): void {
    if ((this.state.account_unbound === true) === account_unbound) return;

    this.state.account_unbound = account_unbound || undefined;
    this.state.dirty_since_sync = true;
  }

  set_remote_identity_key(remote_identity_key: string): void {
    this.state.remote_identity_key = remote_identity_key;
    this.state.dirty_since_sync = true;
  }

  async serialize(): Promise<SerializedState> {
    return {
      state: structuredClone(this.state),
      conversation_id: this.conversation_id,
    };
  }

  adopt_state(data: SerializedState): void {
    if (data.conversation_id !== this.conversation_id) {
      throw new Error("Ratchet state conversation mismatch");
    }

    this.state = clone_state(data.state);
  }

  async advance_send_chain_to(target: number): Promise<void> {
    const start = this.state.send_message_number;

    if (
      !this.state.chain_key_send ||
      !Number.isSafeInteger(target) ||
      target <= start ||
      target - start > MAX_SKIP ||
      target > MAX_HEADER_COUNTER
    ) {
      return;
    }

    let chain_key = base64_to_array(this.state.chain_key_send);

    for (let number = start; number < target; number++) {
      const { new_chain_key, message_key } = await kdf_chain_key(chain_key);

      zero_uint8_array(message_key);
      zero_uint8_array(chain_key);
      chain_key = new_chain_key;
    }

    this.state.chain_key_send = array_to_base64(chain_key);
    this.state.send_message_number = target;
    this.state.dirty_since_sync = true;
    this.state.updated_at = Date.now();
    zero_uint8_array(chain_key);
  }

  static try_deserialize(data: SerializedState): DoubleRatchet | null {
    try {
      return DoubleRatchet.deserialize(data);
    } catch (error) {
      if (error instanceof InvalidRatchetStateError) return null;
      throw error;
    }
  }

  static deserialize(data: SerializedState): DoubleRatchet {
    if (!is_valid_serialized_state(data)) {
      throw new InvalidRatchetStateError();
    }

    const copy = structuredClone(data);

    if (copy.state.dirty_since_sync === undefined) {
      copy.state.dirty_since_sync = true;
    }
    copy.state.skipped_message_keys = clamp_skipped_timestamps(
      copy.state.skipped_message_keys,
      Date.now(),
    );

    return new DoubleRatchet(copy.state, copy.conversation_id);
  }
}

export async function generate_keypair(): Promise<RatchetKeyPair> {
  return generate_dh_keypair();
}

export type { RatchetKeyPair, EncryptedMessage, ReceivedChain };
