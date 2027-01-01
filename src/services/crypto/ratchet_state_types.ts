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
import type { ReachedChain } from "./ratchet_reached_chains";
import type { ReceivedChain } from "./ratchet_received_chains";

export interface SkippedMessageKey {
  dh_public: string;
  message_number: number;
  message_key: string;
  timestamp: number;
  replayed?: boolean;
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
  recipient_pq_signed?: boolean;
}

export interface ReplyBinding {
  own_identity_key: string;
  peer_identity_key: string;
  x3dh_version: number;
  pq_used: boolean;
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
  built_at?: number;
  updated_at: number;
  bootstrap?: BootstrapData;
  remote_identity_key?: string;
  header_bound?: boolean;
  key_committed?: boolean;
  weak_bootstrap?: boolean;
  weak_gap_only?: boolean;
  peer_answered?: boolean;
  account_unbound?: boolean;
  unconfirmed_start?: boolean;
  session_binding?: string;
  reply_binding?: ReplyBinding;
  reply_bundle_checked_at?: number;
}

export interface SerializedState {
  state: RatchetState;
  conversation_id: string;
  reached_chains?: ReachedChain[];
}
