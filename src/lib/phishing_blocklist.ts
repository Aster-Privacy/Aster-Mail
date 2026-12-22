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
import { html_nesting_exceeds_limits } from "@/lib/html_nesting";
import type { InboxEmail } from "@/types/email";

import { api_client } from "@/services/api/client";
import { ignore_error } from "@/lib/ignore_error";
import { release_on_version_change } from "@/lib/idb_release";

const IDB_STORE = "phishing_blocklist";
const IDB_KEY = "bloom_data";
const UPDATE_INTERVAL = 60 * 60 * 1000;

interface BlocklistData {
  version: number;
  bloom_filter: Uint8Array;
  url_count: number;
  fetched_at: number;
}

let cached_data: BlocklistData | null = null;
let update_timer: ReturnType<typeof setInterval> | null = null;

async function open_db(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("aster_phishing", 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    request.onsuccess = () =>
      resolve(release_on_version_change(request.result));
    request.onerror = () => reject(request.error);
  });
}

async function load_from_idb(): Promise<BlocklistData | null> {
  try {
    const db = await open_db();

    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const store = tx.objectStore(IDB_STORE);
      const request = store.get(IDB_KEY);

      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function save_to_idb(data: BlocklistData): Promise<void> {
  try {
    const db = await open_db();
    const tx = db.transaction(IDB_STORE, "readwrite");
    const store = tx.objectStore(IDB_STORE);

    store.put(data, IDB_KEY);
  } catch (caught) {
    ignore_error("lib/phishing_blocklist:save_to_idb", caught);
  }
}

async function fetch_blocklist(): Promise<BlocklistData | null> {
  try {
    const response = await api_client.get<{
      version: number;
      bloom_filter: string;
      url_count: number;
    }>("/phishing/v1/blocklist");

    if (!response.data?.bloom_filter) return null;

    const binary = atob(response.data.bloom_filter);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    return {
      version: response.data.version,
      bloom_filter: bytes,
      url_count: response.data.url_count,
      fetched_at: Date.now(),
    };
  } catch {
    return null;
  }
}

function bloom_check(filter: Uint8Array, item: Uint8Array): boolean {
  if (filter.length === 0) return false;

  const bit_count = filter.length * 8;
  const num_hashes = 7;

  for (let i = 0; i < num_hashes; i++) {
    let hash = fnv1a(item, i);

    hash = ((hash % bit_count) + bit_count) % bit_count;
    const byte_index = Math.floor(hash / 8);
    const bit_index = hash % 8;

    if ((filter[byte_index] & (1 << bit_index)) === 0) {
      return false;
    }
  }

  return true;
}

function fnv1a(data: Uint8Array, seed: number): number {
  let hash = 0x811c9dc5 ^ seed;

  for (let i = 0; i < data.length; i++) {
    hash ^= data[i];
    hash = Math.imul(hash, 0x01000193);
  }

  return hash >>> 0;
}

async function sha256_hash(input: string): Promise<Uint8Array> {
  const encoded = new TextEncoder().encode(input);
  const buffer = await crypto.subtle.digest("SHA-256", encoded);

  return new Uint8Array(buffer);
}

function bytes_to_hex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function init_blocklist(): Promise<void> {
  const stored = await load_from_idb();

  if (stored) {
    cached_data = stored;
  }

  const fresh = await fetch_blocklist();

  if (fresh && (!cached_data || fresh.version > cached_data.version)) {
    cached_data = fresh;
    await save_to_idb(fresh);
  }

  if (update_timer) clearInterval(update_timer);
  update_timer = setInterval(async () => {
    const updated = await fetch_blocklist();

    if (updated && (!cached_data || updated.version > cached_data.version)) {
      cached_data = updated;
      await save_to_idb(updated);
    }
  }, UPDATE_INTERVAL);
}

export async function check_url_blocklist(url: string): Promise<boolean> {
  if (!cached_data || cached_data.bloom_filter.length === 0) return false;

  try {
    const domain = extract_domain(url);
    const hash = await sha256_hash(domain.toLowerCase());

    return bloom_check(cached_data.bloom_filter, hash);
  } catch {
    return false;
  }
}

export async function verify_url_with_server(
  urls: string[],
): Promise<Set<string>> {
  const matched = new Set<string>();

  if (urls.length === 0) return matched;

  const prefix_map = new Map<string, { url: string; full_hash: string }[]>();

  for (const url of urls) {
    try {
      const domain = extract_domain(url);
      const hash = await sha256_hash(domain.toLowerCase());
      const full_hash = bytes_to_hex(hash);
      const prefix = full_hash.slice(0, 8);

      if (!prefix_map.has(prefix)) {
        prefix_map.set(prefix, []);
      }
      prefix_map.get(prefix)!.push({ url, full_hash });
    } catch (caught) {
      ignore_error("lib/phishing_blocklist:verify_url_with_server", caught);
    }
  }

  try {
    const response = await api_client.post<{
      matches: { prefix: string; full_hashes: string[] }[];
    }>("/phishing/v1/check-urls", {
      hash_prefixes: Array.from(prefix_map.keys()),
    });

    if (response.data?.matches) {
      for (const match of response.data.matches) {
        const entries_for_prefix = prefix_map.get(match.prefix) || [];
        const full_hashes = new Set(
          (match.full_hashes || []).map((h) => h.toLowerCase()),
        );

        for (const entry of entries_for_prefix) {
          if (full_hashes.has(entry.full_hash)) {
            matched.add(entry.url);
          }
        }
      }
    }
  } catch (caught) {
    ignore_error("lib/phishing_blocklist:verify_url_with_server", caught);
  }

  return matched;
}

function extract_domain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    const without_scheme = url
      .replace(/^https?:\/\//, "")
      .split("/")[0]
      .split(":")[0];

    return without_scheme;
  }
}

const MAX_REPORTED_DOMAINS = 50;
const TEXT_URL = /https?:\/\/[^\s<>"'()]+/gi;
const IPV4 = /^\d{1,3}(\.\d{1,3}){3}$/;

export interface ReportableMessage {
  item_type: string;
  is_external: boolean;
  sender_email?: string;
  html_content?: string;
  text_part?: string;
  body?: string;
}

function reportable_host(url: string): string {
  try {
    const parsed = new URL(url);

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
    const host = parsed.hostname.toLowerCase().replace(/\.$/, "");

    if (!host.includes(".") || IPV4.test(host) || host.startsWith("[")) {
      return "";
    }

    return host;
  } catch {
    return "";
  }
}

function message_links(msg: ReportableMessage): string[] {
  const html = msg.html_content || msg.body || "";
  const links: string[] = [];

  if (html && !html_nesting_exceeds_limits(html)) {
    const doc = new DOMParser().parseFromString(html, "text/html");

    for (const anchor of doc.querySelectorAll("a[href]")) {
      links.push((anchor.getAttribute("href") || "").trim());
    }
  }

  if (links.length === 0) {
    links.push(...((msg.text_part || msg.body || "").match(TEXT_URL) ?? []));
  }

  return links;
}

export function inbox_email_reportable(email: InboxEmail): ReportableMessage {
  return {
    item_type: email.item_type,
    is_external: email.is_external === true,
    sender_email: email.sender_email,
    html_content: email.body_html,
  };
}

export function report_phishing_message(msg: ReportableMessage): Promise<void> {
  return send_phishing_verdict(msg, "phishing");
}

export function report_not_phishing_message(
  msg: ReportableMessage,
): Promise<void> {
  return send_phishing_verdict(msg, "not_phishing");
}

export function report_not_phishing_once_per_sender(
  emails: InboxEmail[],
): void {
  const seen = new Set<string>();

  for (const email of emails) {
    const sender = (email.sender_email || "").trim().toLowerCase();

    if (!sender || seen.has(sender)) continue;
    seen.add(sender);
    report_not_phishing_message(inbox_email_reportable(email)).catch((caught) =>
      ignore_error("lib/phishing_blocklist:report_not_phishing", caught),
    );
  }
}

async function send_phishing_verdict(
  msg: ReportableMessage,
  verdict: "phishing" | "not_phishing",
): Promise<void> {
  if (msg.item_type !== "received" || !msg.is_external) return;

  const hosts = new Set<string>();

  for (const link of message_links(msg)) {
    if (hosts.size >= MAX_REPORTED_DOMAINS) break;
    const host = reportable_host(link);

    if (host) hosts.add(host);
  }

  const sender_email = msg.sender_email || "";
  const at = sender_email.lastIndexOf("@");
  const sender_domain =
    at >= 0
      ? reportable_host(`https://${sender_email.slice(at + 1).trim()}`)
      : "";

  if (hosts.size === 0 && !sender_domain) return;

  const body: {
    verdict: "phishing" | "not_phishing";
    domain_hashes: string[];
    sender_domain_hash?: string;
  } = {
    verdict,
    domain_hashes: await Promise.all(
      [...hosts].map(async (host) => bytes_to_hex(await sha256_hash(host))),
    ),
  };

  if (sender_domain) {
    body.sender_domain_hash = bytes_to_hex(await sha256_hash(sender_domain));
  }

  await api_client.post("/phishing/v1/report", body);
}

export function cleanup_blocklist(): void {
  if (update_timer) {
    clearInterval(update_timer);
    update_timer = null;
  }
  cached_data = null;
}
