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
import type {
  BootstrapData,
  RatchetState,
  ReplyBinding,
  SerializedState,
} from "./ratchet_state_types";

import {
  array_to_base64,
  base64_to_array,
  canonical_base64_to_array,
} from "./base64";
import {
  encode_ratchet_header_ad,
  type RatchetHeaderFields,
} from "./handshake_encoding";
import { record_received_chain } from "./ratchet_received_chains";
import {
  join_reached_chains,
  reached_by_opening,
  read_reached_chains,
  type ReachedChain,
  reached_field,
} from "./ratchet_reached_chains";
import {
  MAX_HEADER_COUNTER,
  is_header_counter,
  clone_state,
  is_valid_serialized_state,
} from "./ratchet_state_shape";
import {
  mark_replayed_keys,
  note_floor_opening,
} from "./ratchet_receive_floor";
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
import { is_ratchet_key_commitment_required } from "@/services/crypto/crypto_enforcement_policy";
import { split_raw_public_key, to_base64url } from "./ratchet_point_codec";

export type {
  BootstrapData,
  RatchetState,
  SerializedState,
  SkippedMessageKey,
} from "./ratchet_state_types";

const ECDH_ALGORITHM = "ECDH";
const ECDH_CURVE = "P-256";

const KDF_INFO_ROOT = new TextEncoder().encode("Aster Mail_Root_KDF");
const KDF_INFO_CHAIN = new TextEncoder().encode("Aster Mail_Chain_KDF");
const MAX_SKIP = 1000;
const HEADER_VERSION_BOUND = 2;
const HEADER_VERSION_COMMITTED = 3;
const MAX_HEADER_VERSION = HEADER_VERSION_COMMITTED;
const RAW_P256_PUBLIC_KEY_LEN = 65;
const GCM_NONCE_LEN = 12;
const ENCODED_NONCE_MAX_LEN = 24;

interface RatchetKeyPair {
  public_key: Uint8Array;
  secret_key: Uint8Array;
}

type MessageHeader = RatchetHeaderFields;

interface EncryptedMessage {
  header: MessageHeader;
  ciphertext: string;
  nonce: string;
  kc?: string;
  uncommitted_allowed?: boolean;
}

function header_ad(
  header: MessageHeader,
  session_binding?: string,
): Uint8Array | null {
  if (
    session_binding &&
    ((header.v ?? 1) < HEADER_VERSION_COMMITTED ||
      header.sb !== session_binding)
  ) {
    throw new Error("Refusing a header outside the bound session");
  }

  return encode_ratchet_header_ad(header);
}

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

function session_start_time(
  opened_message_at: number | undefined,
  now: number,
): number {
  return typeof opened_message_at === "number" &&
    Number.isFinite(opened_message_at) &&
    opened_message_at > 0
    ? Math.min(opened_message_at, now)
    : now;
}

function bound_session_field(session_binding: Uint8Array | null | undefined): {
  session_binding?: string;
  header_bound?: boolean;
} {
  return session_binding
    ? { session_binding: array_to_base64(session_binding), header_bound: true }
    : {};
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

async function fresh_dh_step(remote_public_key: CryptoKey): Promise<{
  encoded_keypair: RatchetState["dh_keypair"];
  dh_output: Uint8Array;
}> {
  const { public_key, secret_key } = await generate_dh_keypair();

  try {
    return {
      encoded_keypair: {
        public_key: array_to_base64(public_key),
        secret_key: array_to_base64(secret_key),
      },
      dh_output: await dh(
        await import_secret_key(secret_key, public_key),
        remote_public_key,
      ),
    };
  } finally {
    zero_uint8_array(secret_key);
  }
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
  try {
    const output = await hkdf(dh_output, root_key, KDF_INFO_ROOT, 64);
    const keys = {
      new_root_key: output.slice(0, 32),
      chain_key: output.slice(32, 64),
    };

    zero_uint8_array(output);

    return keys;
  } finally {
    zero_uint8_array(dh_output);
  }
}

async function kdf_chain_key(
  chain_key: Uint8Array,
): Promise<{ new_chain_key: Uint8Array; message_key: Uint8Array }> {
  try {
    const salt = new Uint8Array(32);
    const output = await hkdf(chain_key, salt, KDF_INFO_CHAIN, 64);
    const keys = {
      new_chain_key: output.slice(0, 32),
      message_key: output.slice(32, 64),
    };

    zero_uint8_array(output);

    return keys;
  } finally {
    zero_uint8_array(chain_key);
  }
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

  const nonce = crypto.getRandomValues(new Uint8Array(GCM_NONCE_LEN));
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
  commitment_required: boolean,
  commitment: unknown,
): Promise<OpenedMessage> {
  if (nonce.length !== GCM_NONCE_LEN) {
    throw new Error("Malformed ratchet nonce");
  }

  const key_committed = commitment !== undefined && commitment !== null;

  if (
    commitment_required &&
    !key_committed &&
    is_ratchet_key_commitment_required()
  ) {
    throw new Error("Refusing an uncommitted message with a bound header");
  }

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
  private reached_chains: ReachedChain[];

  private constructor(
    state: RatchetState,
    conversation_id: string,
    reached_chains: ReachedChain[] = [],
  ) {
    this.state = state;
    this.conversation_id = conversation_id;
    this.reached_chains = reached_chains;
  }

  private settle_opening(after: RatchetState, header: MessageHeader): void {
    const before = this.state;

    note_floor_opening(
      this,
      { state: before, reached_chains: this.reached_chains },
      after,
      header,
    );
    this.state = after;
    this.learn_reached_chains(reached_by_opening(before, after, header));
  }

  learn_reached_chains(chains: ReachedChain[]): void {
    this.reached_chains = join_reached_chains(this.reached_chains, chains);
  }

  static async init_sender(
    shared_secret: Uint8Array,
    remote_public_key: Uint8Array,
    conversation_id: string,
    remote_identity_key?: string,
    session_binding?: Uint8Array | null,
  ): Promise<DoubleRatchet> {
    const public_key = await import_public_key(remote_public_key);
    const { encoded_keypair, dh_output } = await fresh_dh_step(public_key);
    const { new_root_key, chain_key } = await kdf_root_key(
      shared_secret,
      dh_output,
    );

    const state: RatchetState = {
      dh_keypair: encoded_keypair,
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

    zero_uint8_array(new_root_key);
    zero_uint8_array(chain_key);

    return new DoubleRatchet(state, conversation_id);
  }

  static async init_receiver(
    shared_secret: Uint8Array,
    own_keypair: RatchetKeyPair,
    conversation_id: string,
    remote_identity_key?: string,
    session_binding?: Uint8Array | null,
    opened_message_at?: number,
  ): Promise<DoubleRatchet> {
    const now = Date.now();
    const created_at = session_start_time(opened_message_at, now);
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
      created_at,
      ...(created_at < now ? { built_at: now } : {}),
      updated_at: now,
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
      v: this.state.session_binding
        ? HEADER_VERSION_COMMITTED
        : HEADER_VERSION_BOUND,
      ...(this.state.session_binding ? { sb: this.state.session_binding } : {}),
    };

    try {
      const { ciphertext, nonce } = await encrypt_with_key(
        plaintext_bytes,
        message_key,
        header_ad(header),
      );
      const kc = await derive_key_commitment(message_key);

      this.state.chain_key_send = array_to_base64(new_chain_key);
      this.state.send_message_number++;
      this.state.dirty_since_sync = true;
      this.state.updated_at = Date.now();

      return {
        message: {
          header,
          ciphertext: array_to_base64(ciphertext),
          nonce: array_to_base64(nonce),
          kc,
        },
        message_key,
      };
    } catch (error) {
      zero_uint8_array(message_key);
      throw error;
    } finally {
      zero_uint8_array(new_chain_key);
    }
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
      (message.header.v ?? 1) >= HEADER_VERSION_BOUND,
      (message.header.v ?? 1) >= HEADER_VERSION_COMMITTED &&
        !message.uncommitted_allowed,
      message.kc,
    );

    return new TextDecoder().decode(opened.plaintext);
  }

  async decrypt(message: EncryptedMessage): Promise<string> {
    assert_well_formed_header(message.header);

    const header_bound = (message.header.v ?? 1) >= HEADER_VERSION_BOUND;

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
      this.settle_opening(skip_work, message.header);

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
      if (work.dh_remote_public !== null) work.peer_answered = true;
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

    let opened: OpenedMessage;

    try {
      const ad = header_ad(message.header, this.state.session_binding);

      opened = await decrypt_with_key(
        base64_to_array(message.ciphertext),
        nonce,
        message_key,
        ad,
        this.state.header_bound === true ||
          (message.header.v ?? 1) >= HEADER_VERSION_BOUND,
        this.state.key_committed === true ||
          ((message.header.v ?? 1) >= HEADER_VERSION_COMMITTED &&
            !message.uncommitted_allowed),
        message.kc,
      );
      work.chain_key_recv = array_to_base64(new_chain_key);
    } catch (error) {
      remember_failed_opening(attempt, error as Error);
      throw error;
    } finally {
      zero_uint8_array(new_chain_key);
      zero_uint8_array(message_key);
    }

    if (!opened.header_bound && skip_total > MAX_UNBOUND_SKIP) {
      throw new SkipLimitError();
    }

    work.recv_message_number++;
    work.dirty_since_sync = true;
    work.updated_at = Date.now();
    if (opened.key_committed) work.key_committed = true;
    work.skipped_message_keys = mark_replayed_keys(
      this.reached_chains,
      work,
      this.state.skipped_message_keys,
      work.skipped_message_keys,
    );
    if (opened.header_bound) {
      work.header_bound = true;
    } else {
      work.skipped_message_keys = keep_existing_skipped_keys(
        this.state.skipped_message_keys,
        work.skipped_message_keys,
        work,
      );
    }
    this.settle_opening(work, message.header);

    return new TextDecoder().decode(opened.plaintext);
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

    let opened: OpenedMessage;

    try {
      opened = await decrypt_with_key(
        ciphertext,
        nonce,
        message_key,
        header_ad(message.header, state.session_binding),
        state.header_bound === true ||
          (message.header.v ?? 1) >= HEADER_VERSION_BOUND,
        state.key_committed === true ||
          ((message.header.v ?? 1) >= HEADER_VERSION_COMMITTED &&
            !message.uncommitted_allowed),
        message.kc,
      );
    } catch {
      return null;
    } finally {
      zero_uint8_array(message_key);
    }

    state.skipped_message_keys.splice(index, 1);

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

      zero_uint8_array(message_key);
      chain_key = new_chain_key;
      state.recv_message_number++;
    }

    state.chain_key_recv = array_to_base64(chain_key);
    zero_uint8_array(chain_key);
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

    const held = [
      base64_to_array(state.root_key),
      base64_to_array(state.dh_keypair.secret_key),
    ];

    try {
      const secret_key = await import_secret_key(
        held[1],
        base64_to_array(state.dh_keypair.public_key),
      );
      const public_key = await import_public_key(remote_public_key);
      const received = await kdf_root_key(
        held[0],
        await dh(secret_key, public_key),
      );

      held.push(received.new_root_key, received.chain_key);
      state.chain_key_recv = array_to_base64(received.chain_key);

      const { encoded_keypair, dh_output } = await fresh_dh_step(public_key);
      const sending = await kdf_root_key(received.new_root_key, dh_output);

      held.push(sending.new_root_key, sending.chain_key);
      state.dh_keypair = encoded_keypair;
      state.root_key = array_to_base64(sending.new_root_key);
      state.chain_key_send = array_to_base64(sending.chain_key);
    } finally {
      held.forEach((buffer) => zero_uint8_array(buffer));
    }
  }

  private static cleanup_old_skipped_keys_on(state: RatchetState): void {
    state.skipped_message_keys = prune_skipped_keys(
      state.skipped_message_keys,
      state,
      Date.now(),
    );
  }

  get_conversation_id(): string {
    return this.conversation_id;
  }

  get_created_at(): number {
    return this.state.created_at;
  }

  get_built_at(): number {
    return this.state.built_at ?? this.state.created_at;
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

    if (!this.state.remote_identity_key && bootstrap.recipient_identity_key) {
      this.state.remote_identity_key = bootstrap.recipient_identity_key;
    }
  }

  get_reply_binding(): ReplyBinding | null {
    return this.state.reply_binding ?? null;
  }

  set_reply_binding(reply_binding: ReplyBinding): void {
    this.state.reply_binding = { ...reply_binding };
    this.state.dirty_since_sync = true;
  }

  clear_reply_binding(): void {
    if (!this.state.reply_binding) return;

    this.state.reply_binding = undefined;
    this.state.dirty_since_sync = true;
  }

  get_reply_bundle_checked_at(): number | null {
    return this.state.reply_bundle_checked_at ?? null;
  }

  set_reply_bundle_checked_at(checked_at: number): void {
    this.state.reply_bundle_checked_at = checked_at;
    this.state.dirty_since_sync = true;
  }

  is_key_committed(): boolean {
    return this.state.key_committed === true;
  }

  get_remote_identity_key(): string | null {
    return (
      this.state.remote_identity_key ||
      this.state.bootstrap?.recipient_identity_key ||
      null
    );
  }

  is_weak_bootstrap(): boolean {
    return this.state.weak_bootstrap === true && !this.state.peer_answered;
  }

  is_strict_weak(): boolean {
    return this.is_weak_bootstrap() && !this.state.weak_gap_only;
  }

  mark_weak_bootstrap(gap_only = false): void {
    this.state.weak_bootstrap = true;
    if (gap_only) this.state.weak_gap_only = true;
    this.state.dirty_since_sync = true;
  }

  is_account_unbound(): boolean {
    return this.state.account_unbound === true && !this.state.session_binding;
  }

  is_session_bound(): boolean {
    return Boolean(this.state.session_binding);
  }

  is_unconfirmed_start(): boolean {
    return this.state.unconfirmed_start === true;
  }

  mark_unconfirmed_start(): void {
    this.state.unconfirmed_start = true;
    this.state.dirty_since_sync = true;
  }

  set_account_unbound(account_unbound: boolean): void {
    if ((this.state.account_unbound === true) === account_unbound) return;

    this.state.account_unbound = account_unbound || undefined;
    this.state.dirty_since_sync = true;
  }

  async serialize(): Promise<SerializedState> {
    return {
      state: structuredClone(this.state),
      conversation_id: this.conversation_id,
      ...reached_field(structuredClone(this.reached_chains)),
    };
  }

  adopt_state(data: SerializedState): void {
    if (data.conversation_id !== this.conversation_id) {
      throw new Error("Ratchet state conversation mismatch");
    }

    this.state = clone_state(data.state);
    this.learn_reached_chains(read_reached_chains(data.reached_chains));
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
      chain_key = new_chain_key;
    }

    this.state.chain_key_send = array_to_base64(chain_key);
    this.state.send_message_number = target;
    this.state.dirty_since_sync = true;
    this.state.updated_at = Date.now();
    zero_uint8_array(chain_key);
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

    return new DoubleRatchet(
      copy.state,
      copy.conversation_id,
      read_reached_chains(copy.reached_chains),
    );
  }
}

export async function generate_keypair(): Promise<RatchetKeyPair> {
  return generate_dh_keypair();
}

export type { RatchetKeyPair, EncryptedMessage };
export type { ReceivedChain } from "./ratchet_received_chains";
