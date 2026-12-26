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
import type { RatchetSessionPlaintext } from "./ratchet_session_plaintext";

import { decrypt_write_ticket } from "./bootstrap_seen_local";
import {
  open_contact,
  read_contact_entry,
  with_contact_lock,
  write_contact_entry,
} from "./contact_entries";
import { delivery_item, delivery_key } from "./delivery_log";
import { logged_delivery_item } from "./delivery_log_store";
import { lane_replay_message } from "./lane_replay";
import { without_proof } from "./ratchet_session_plaintext";
import {
  cap_opening_record,
  merge_opening_records,
  normalize_opening_record,
  was_opened_before,
  type SessionOpeningRecord,
} from "./session_opening_history";
import { unopenable_opening_replacer } from "./session_opening_replacement";
import { SESSION_OPENED_PREFIX } from "./storage_key_names";

const MAX_HELD_OPENINGS = 1024;

type SealedMessage = Parameters<typeof delivery_key>[0] & {
  header: { dh_public: string; message_number: number };
};
type KnownOpening = "same" | "undecided" | "repeated";
type OpeningStanding =
  | KnownOpening
  | "new"
  | "evicted"
  | "forgotten"
  | "unsettled";

interface Opening {
  sender: string;
  owner: string | null;
  key: string;
  held_key: string;
  message: string | null;
  undecided_message: string;
  item: string | null;
}

const held_openings = new Map<string, string>();

function item_message_id(
  message_id: string,
  { header }: SealedMessage,
): string {
  const position = `:${header.dh_public}:${header.message_number}`;

  return message_id.endsWith(position)
    ? message_id.slice(0, -position.length)
    : message_id;
}

async function describe_opening(
  sender_email: string,
  sealed: SealedMessage,
  message_id: string,
): Promise<Opening | null> {
  const { owner } = decrypt_write_ticket();
  const key = await delivery_key(sealed);

  if (!key) return null;

  return {
    sender: sender_email.trim().toLowerCase(),
    owner,
    key,
    held_key: `${owner ?? ""}\n${key}`,
    message: message_id ? await lane_replay_message(message_id) : null,
    undecided_message: await lane_replay_message(`undecided\n${message_id}`),
    item: message_id
      ? await delivery_item(item_message_id(message_id, sealed))
      : null,
  };
}

function compare_opening(opening: Opening, message: string): KnownOpening {
  if (opening.message === null) return "undecided";
  if (message === opening.message) return "same";

  return message === opening.undecided_message ? "undecided" : "repeated";
}

function known_opening(
  opening: Opening,
  record: SessionOpeningRecord,
): KnownOpening | null {
  const entry = record.e.find(({ k }) => k === opening.key);

  return entry ? compare_opening(opening, entry.m) : null;
}

function held_opening(opening: Opening): KnownOpening | null {
  const message = held_openings.get(opening.held_key);

  return message === undefined ? null : compare_opening(opening, message);
}

function hold_opening(
  opening: Opening,
  message: string,
): KnownOpening | "unsaved" {
  const held = held_opening(opening);

  if (held && held !== "same") return held;

  held_openings.set(opening.held_key, message);

  for (const oldest of held_openings.keys()) {
    if (held_openings.size <= MAX_HELD_OPENINGS) break;
    held_openings.delete(oldest);
  }

  return message === opening.undecided_message ? "undecided" : "unsaved";
}

export function clear_held_openings(): void {
  held_openings.clear();
}

async function with_opening_record<T>(
  opening: Opening,
  task: (
    record: SessionOpeningRecord,
    write: (record: SessionOpeningRecord) => Promise<void>,
  ) => Promise<T>,
): Promise<T | null> {
  try {
    const slot = await open_contact(opening.sender);

    if (!slot) return null;

    return await with_contact_lock(slot, async () => {
      const read_record = () =>
        read_contact_entry<unknown>(
          SESSION_OPENED_PREFIX,
          slot,
          () => true,
          merge_opening_records,
          merge_opening_records,
        );
      let read = await read_record();
      let replaced: SessionOpeningRecord | null = null;

      if (read.state === "unreadable") {
        const replace_unopenable = unopenable_opening_replacer(
          slot,
          opening.owner,
        );

        read = await read_record();

        if (read.state === "unreadable" && !read.shared) {
          replaced = await replace_unopenable(read.kept);
        }
      }

      if (read.state === "unknown") return null;
      if (read.state === "unreadable" && !replaced) return null;
      if (decrypt_write_ticket().owner !== opening.owner) return null;

      return task(
        normalize_opening_record(
          read.state === "found" ? read.value : replaced,
        ),
        (record) => write_contact_entry(SESSION_OPENED_PREFIX, slot, record),
      );
    });
  } catch {
    return null;
  }
}

async function is_logged_as_same_item(opening: Opening): Promise<boolean> {
  return (
    opening.item !== null &&
    (await logged_delivery_item(opening.key)) === opening.item
  );
}

function unrecorded_standing(
  opening: Opening,
  record: SessionOpeningRecord,
): OpeningStanding {
  if (!was_opened_before(record, opening.key)) return "new";

  return record.b === undefined ? "forgotten" : "evicted";
}

async function check_opening(opening: Opening): Promise<OpeningStanding> {
  const held = held_opening(opening);

  if (held && held !== "same") return held;

  const recorded = await with_opening_record<OpeningStanding>(
    opening,
    async (record) =>
      known_opening(opening, record) ?? unrecorded_standing(opening, record),
  );

  if (recorded === "same" || recorded === "repeated") return recorded;

  const logged =
    opening.item === null ? null : await logged_delivery_item(opening.key);

  if (logged !== null && logged !== opening.item) return "repeated";
  if (logged !== null && recorded !== "new" && recorded !== "undecided") {
    return "same";
  }

  return recorded ?? "unsettled";
}

export async function is_repeated_opening(
  sender_email: string,
  sealed: SealedMessage,
  message_id: string,
): Promise<boolean> {
  const opening = await describe_opening(sender_email, sealed, message_id);

  return opening !== null && (await check_opening(opening)) === "repeated";
}

async function record_opening(
  opening: Opening,
  undecided: boolean,
): Promise<KnownOpening | "unsaved"> {
  const proven = undecided ? "undecided" : "same";
  const message = undecided ? opening.undecided_message : opening.message;

  if (opening.message === null || message === null) return proven;

  const recorded = await with_opening_record<KnownOpening>(
    opening,
    async (record, write) => {
      const known = known_opening(opening, record);

      if (known) return known;

      await write(
        cap_opening_record({
          ...record,
          e: [...record.e, { k: opening.key, m: message, t: Date.now() }],
        }),
      );

      return proven;
    },
  );

  if (!recorded) return hold_opening(opening, message);

  held_openings.delete(opening.held_key);

  return recorded;
}

export async function open_as_one_item(
  sender_email: string,
  sealed: SealedMessage,
  message_id: string,
  open: (repeated: boolean) => Promise<RatchetSessionPlaintext | null>,
): Promise<RatchetSessionPlaintext | null> {
  const opening = await describe_opening(sender_email, sealed, message_id);
  const standing = opening ? await check_opening(opening) : "new";
  const opened = await open(standing === "repeated");

  if (!opened || opened.lane || opened.unauthenticated) return opened;

  const below_floor =
    standing !== "same" &&
    opened.below_floor === true &&
    !(
      standing === "new" &&
      opening !== null &&
      (await is_logged_as_same_item(opening))
    );

  if (!opening) {
    return below_floor ? without_proof(opened, message_id) : opened;
  }

  const unconfirmed = standing === "unsettled" || standing === "forgotten";
  const undecided =
    standing === "undecided" ||
    below_floor ||
    ((standing === "evicted" || standing === "forgotten") &&
      !opened.current_session &&
      !opened.starts_session);
  const recorded =
    unconfirmed && !undecided && opening.message !== null
      ? hold_opening(opening, opening.message)
      : await record_opening(opening, undecided);

  if (recorded === "repeated") return open(true);
  if (undecided || recorded === "undecided") {
    return without_proof(opened, message_id);
  }

  return unconfirmed || (standing !== "same" && recorded === "unsaved")
    ? { ...opened, unsettled: true }
    : opened;
}

export async function settle_opening(
  sender_email: string,
  sealed: SealedMessage,
  message_id: string,
): Promise<"settled" | "pending" | "repeated"> {
  const opening = await describe_opening(sender_email, sealed, message_id);

  if (!opening) return "pending";

  const standing = await check_opening(opening);

  if (standing === "same") return "settled";
  if (
    standing === "evicted" ||
    standing === "forgotten" ||
    standing === "unsettled"
  ) {
    return "pending";
  }
  if (standing !== "new") return "repeated";

  const recorded = await record_opening(opening, false);

  if (recorded === "same") return "settled";

  return recorded === "unsaved" ? "pending" : "repeated";
}
