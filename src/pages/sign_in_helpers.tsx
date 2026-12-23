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
import { motion } from "framer-motion";

import { decrypt_aes_gcm_with_fallback } from "@/services/crypto/legacy_keks";
import { open_passphrase_with_prf } from "@/services/crypto/passkey_prf_wrap";
import { use_should_reduce_motion } from "@/provider";
import { get_app_query_param } from "@/lib/hard_redirect";
import { strip_account_prefix } from "@/lib/account_index_url";
import { to_account_domain, type SignupDomain } from "@/lib/mail_domains";

export const page_variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export const page_transition = {
  duration: 0.2,
  ease: "easeOut",
};

let remembered_next_path: string | null = null;
let consumed_next_path: string | null = null;

const OTHER_ORIGIN_START = /^\/[/\\]/;
const URL_CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/;

function is_app_local_path(path: string): boolean {
  return (
    path.startsWith("/") &&
    !OTHER_ORIGIN_START.test(path) &&
    !URL_CONTROL_CHARACTERS.test(path)
  );
}

function read_next_path_from_url(): string | null {
  try {
    const raw = new URLSearchParams(window.location.search).get("next");

    if (!raw) return null;

    const decoded = decodeURIComponent(raw);

    if (!is_app_local_path(decoded)) return null;

    const path = strip_account_prefix(decoded);

    if (!is_app_local_path(path)) return null;
    if (path.startsWith("/sign-in") || path.startsWith("/register"))
      return null;

    return path;
  } catch {
    return null;
  }
}

export function get_safe_next_path(): string {
  const from_url = read_next_path_from_url();

  if (from_url) remembered_next_path = from_url;

  return remembered_next_path ?? "/";
}

export function consume_safe_next_path(): string {
  const path = get_safe_next_path();

  remembered_next_path = null;
  consumed_next_path = path;

  return path;
}

export function signed_in_return_path(): string {
  const pending = read_next_path_from_url() ?? remembered_next_path;

  if (!pending && consumed_next_path) return consumed_next_path;

  return consume_safe_next_path();
}

export function forget_signed_in_return_path(): void {
  consumed_next_path = null;
}

export async function decrypt_with_prf(
  prf_output: ArrayBuffer,
  encrypted_b64: string,
  nonce_b64: string,
  credential_id: Uint8Array | null = null,
): Promise<string | null> {
  return open_passphrase_with_prf(
    prf_output,
    encrypted_b64,
    nonce_b64,
    credential_id,
  );
}

export type SignInDomain = SignupDomain;

export function parse_prefill_identity(): {
  local: string;
  domain: SignInDomain | null;
} {
  const raw = get_app_query_param("u") || "";
  const at_index = raw.indexOf("@");

  if (at_index === -1) return { local: raw, domain: null };

  const domain = raw.slice(at_index + 1).toLowerCase();

  return {
    local: raw.slice(0, at_index),
    domain: to_account_domain(domain),
  };
}

export interface AlertProps {
  message: string;
  is_dark: boolean;
}

export const Alert = ({ message, is_dark }: AlertProps) => {
  const reduce_motion = use_should_reduce_motion();

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="w-full mt-6"
      exit={{ opacity: 0 }}
      initial={reduce_motion ? false : { opacity: 0 }}
      transition={{ duration: reduce_motion ? 0 : 0.15 }}
    >
      <p
        className="text-sm text-center"
        style={{ color: is_dark ? "#f87171" : "#dc2626" }}
      >
        {message}
      </p>
    </motion.div>
  );
};

export function from_base64url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = (4 - (padded.length % 4)) % 4;
  const b64 = padded + "=".repeat(pad);

  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

export async function decrypt_checkout_password(
  ep: string,
  en: string,
  tk: string,
): Promise<string> {
  const transfer_key = from_base64url(tk);
  const nonce = from_base64url(en);
  const encrypted = from_base64url(ep);

  const key = await crypto.subtle.importKey(
    "raw",
    transfer_key,
    "AES-GCM",
    false,
    ["decrypt"],
  );
  const decrypted = await decrypt_aes_gcm_with_fallback(key, encrypted, nonce);

  return new TextDecoder().decode(decrypted);
}
