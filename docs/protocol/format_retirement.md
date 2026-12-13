# Format retirement

This spec describes how a client moves an account's stored data off old storage formats, records that the move is finished, and then refuses the old format for that account. Web, Android, and iOS read and write the same record, so any client can finish the work and every client honors the result.

## The record

The record lives inside the encrypted vault as `format_retirements`. The server can't read it.

```json
{
  "format_retirements": {
    "v": 1,
    "classes": {
      "escrow_unbound": { "v": 1, "at": "2026-11-24T10:00:00.000Z" }
    }
  }
}
```

- `v` is the record version. A client that sees a higher `v` than it knows still reads the classes it knows and never removes classes it doesn't know.
- `classes` maps a class id to `{ v, at }`. `v` is the migrator version that finished the class, and `at` is an ISO 8601 timestamp.
- Merging is monotonic. A vault write merges the server copy, the base copy, and the new copy, keeps the union of classes, and keeps the highest `v` per class. A stale client can't remove a class. Web: `merge_format_retirements` in `src/services/format_retirement/record.ts`, called from `merge_vault_for_write` in `src/services/crypto/vault_cas_write.ts`.
- Two older markers count as entries in this record, so existing accounts don't need a second pass:
  - `mail_legacy_retired` (a valid `{ v, at }`) means `mail_public_kek` is retired.
  - `escrow_format === 2` means `recovery_escrow_legacy` is retired.

A class is written to the record only after the migrator reports zero remaining items and its verify step passes. Detect-only classes, such as `ratchet_unbound` and `inbound_pq_floor`, are never written automatically.

## Refusal switches

Each class has one switch, which takes one of three values:

| Value | Meaning |
|---|---|
| `accept` | Old items always open. |
| `after_marker` | Old items open until the account's record lists the class, then they are refused. For `inbound_pq_floor`, they still open and look the same; only a development log notes them. |
| `always` | Old items are refused for every account. |

On web, the switches live in `src/services/format_retirement/switches.ts` as `FORMAT_REFUSAL_DEFAULTS`. You can override a switch at build time with `VITE_FORMAT_REFUSAL_<CLASS_ID_UPPERCASE>`. The older `VITE_REFUSE_UNBOUND_STORED_DATA=true` still means `always` for the five stored unbound classes: `escrow_unbound`, `recovery_lane_unbound`, `recovery_escrow_legacy`, `ratchet_unbound`, and `device_snapshot_unbound`. Every refusal check goes through `is_format_refused(class)` in `record.ts`.

Every class defaults to `after_marker`, so nothing is refused until a marker for that class is in the account's record.

| Class | Default | Marker written by |
|---|---|---|
| `storage_password_v1` | `after_marker` | `migrators/storage_password_v1.ts` |
| `mail_public_kek` | `after_marker` | `mail_legacy_migration.ts`, mirrored by `migrators/mirrors.ts` |
| `recovery_escrow_legacy` | `after_marker` | `sync_recovery_escrow`, mirrored by `migrators/mirrors.ts` |
| `escrow_unbound` | `after_marker` | `migrators/escrow_unbound.ts` |
| `recovery_lane_unbound` | `after_marker` | No migrator, so no marker is written yet. |
| `ratchet_unbound` | `after_marker` | `migrators/ratchet_unbound.ts` |
| `inbound_unbound_marker` | `after_marker` | No client migrator, so no marker is written yet. |
| `vault_unbound` | `after_marker` | `migrators/vault_unbound.ts` |
| `device_snapshot_unbound` | `after_marker` | No migrator and no web reader yet. |
| `inbound_plaintext` | `after_marker` | No migrator, so no marker is written yet. |
| `inbound_pq_floor` | `after_marker` | None. The class is detect-only, and no client writes it automatically. |
| `inbound_item_floor` | `accept` | `settle_inbound_floor`, the first time an item-bound envelope (marker `0x08`, `0x09`, or `0x0a`) opens. The class only flags, so every mode behaves the same. |

Before you move a class to `after_marker`, every client that writes that class must write the bound form. Before you move a class to `always`, the remaining count for that class must be zero across all accounts.

Other switches:

- `FORMAT_MIGRATION_ENABLED` (default on), turned off with `VITE_FORMAT_MIGRATION_DISABLED=true`.
- `FORMAT_REMAINING_REPORT_ENABLED` (default off), turned on with `VITE_FORMAT_REMAINING_REPORT=true`.
- `FORMAT_MIGRATION_SESSION_BUDGET` (2000 items per session).

## Runner

`run_format_migrations` in `src/services/format_retirement/runner.ts` runs every registered migrator in order. Each migrator has an `id`, a `version`, and four methods: `detect`, `rewrap_batch(ctx, limit)`, `count`, and `verify`.

For each class, the runner does the following:

1. It skips the class if the explicit record already lists it.
2. It calls `detect`. If old items may exist, it calls `rewrap_batch` in batches of 50 until the batch reports `done` or the session budget runs out.
3. It calls `count`, which takes a fresh reading from the server or vault and never uses cached progress. If any write failed or the count isn't zero, the class stays open.
4. It calls `verify`, checks that the vault is still unlocked for the same user, and then writes the class into the record through the vault write lock and the merging write.

Failure handling:

- A thrown error is retried after 2 s, 8 s, and 30 s, and then the class is deferred to the next session. Retries cover network, quota, and server errors.
- When the vault locks or the user changes, the run stops at the next item and writes nothing.
- A crash in the middle of a batch is safe, because each item is replaced only after its new copy has been opened again. The next session starts over, and items already migrated show up as current and are skipped.
- Two devices can run at once. Both write the same bound form for an item, and both markers merge into one record.
- The run starts 20 s after unlock, during browser idle time. It runs at most once per user per session and never blocks sign-in or the UI. Web: `start_format_retirement` in `src/services/format_retirement/index.ts`, called from `on_vault_stored` in `src/contexts/auth/vault_decryption.ts`.
- The run shows no prompts, warnings, or sign-outs.

## Classes

### `escrow_unbound`

- **Stored in:** `message_plaintext_escrow(user_id, message_id, encrypted_plaintext, plaintext_nonce)` (backend migration 333). The API is `GET /crypto/v1/ratchet/plaintexts?paged=true&limit=&cursor=` and `POST /crypto/v1/ratchet/plaintext`.
- **Layout:** AES-256-GCM under the account escrow key, with a 12-byte nonce.
  - Current form: AAD `"aster.escrow.v2\0" || message_id` for plain message ids. Message ids with the `v3:` prefix use `escrow_aad_v3`.
  - Old form: no AAD, under the escrow key or a legacy escrow key.
- **Migrator** (`migrators/escrow_unbound.ts`): opens each row that has no `v3:` prefix. A row that opens with the v2 AAD is current. A row that opens without AAD, under the current or a legacy key, is sealed again with the v2 AAD under the current key, opened again, and then upserted under the same `message_id`. Rows that don't open with any key are left alone and aren't counted.
- **Refusal:** `stored_unbound_policy("escrow_unbound")` in `aes_gcm_aad_fallback.ts`, used by `message_escrow.ts`.

### `mail_public_kek`

- **Stored in:** mail item envelopes and metadata that are wrapped under the built-in public mail KEKs.
- **Migrator:** the existing `mail_legacy_migration.ts` does the work and writes `mail_legacy_retired`. The class migrator (`migrators/mirrors.ts`) copies that marker into the record so mobile clients can read it.
- **Refusal:** with `after_marker`, `envelope.ts` and `legacy_ios_envelope.ts` stop trying the legacy keys. With `always`, the public KEKs are also never loaded into memory (`without_refused_public_keks` in `keys.ts`, applied in `memory_key_store.ts`).

### `storage_password_v1`

- **Stored in:** vault-protected local data that was sealed under the version 1 password storage key.
- **Migrator:** the existing storage rotation re-seals the data and adds the v1 key id to `retired_storage_kek_ids`. The class migrator (`migrators/storage_password_v1.ts`) only checks the result. The class is marked when the KDF is stretched, the data KEK is random, no rekey is pending, and the id of the v1 key derived from the password is retired.
- **Refusal:** `derive_password_storage_raws` in `memory_key_store.ts` stops deriving the v1 key.

### `recovery_escrow_legacy`

- **Stored in:** `recovery_key_escrow_blobs.sealed` (backend migration 495), using the legacy seal with optional AAD.
- **Migrator:** the existing `sync_recovery_escrow` re-seals the blob and sets `escrow_format = 2`. The class migrator copies that state into the record.
- **Refusal:** `open_legacy_account_key_from_escrow` uses `stored_unbound_policy("recovery_escrow_legacy")`.

### `inbound_unbound_marker`

- **Stored in:** `mail_items.encrypted_envelope` for received mail. The first byte is the marker: `0x02`, `0x03`, or `0x04` is unbound, and `0x05`, `0x06`, or `0x07` is bound to the owner (backend `services/envelope_encryption.rs`). `0x04`, `0x06`, and `0x07` add ML-KEM-768, and `0x07` also binds the handshake transcript. `0x08`, `0x09`, and `0x0a` use the same keys as `0x05`, `0x06`, and `0x07`, and also bind the mail item id.
- **Migrator:** none on the client, because the server owns these envelopes. Removing them requires new mail to use bound markers only and old mail to age out or be wrapped again.
- **Refusal:** `inbound_gcm_params` in `src/components/email/shared/decrypt_envelope.ts` calls `unbound_gcm` in `src/services/format_retirement/policies.ts`.

### `inbound_pq_floor`

- **Meaning:** the account has opened at least one bound post-quantum inbound envelope (marker `0x06` or `0x07`). Once that is true, the server writes bound post-quantum envelopes for this account, so an envelope with marker `0x02` to `0x05` is either old mail or a downgrade.
- **Marker:** detect-only. No client writes the marker automatically. An earlier build wrote it the first time a `0x06` or `0x07` envelope opened, but that one observation on one device said nothing about mail still held for the account, and the marker is account-wide, so `settle_inbound_floor` in `src/components/email/shared/inbound_envelope_floor.ts` no longer records it. An account that already carries the marker keeps it.
- **Effect:** after the marker, an envelope with marker `0x02` to `0x05` still opens and shows exactly as before. The marker says nothing about whether the sender signed the message, so the client doesn't relabel it; development builds log it instead. The client doesn't refuse these envelopes, because the only date it could compare against is the row's server time, and the server can set that to anything. Refusing would make old mail unreadable. This matches Android and iOS, which open `0x02` the same way as `0x03`. `always` logs every such envelope, and `accept` turns the logging off.

### `inbound_item_floor`

- **Stored in:** `mail_items.encrypted_envelope` for received mail. Markers `0x08`, `0x09`, and `0x0a` authenticate `aster-inbound-v3` || marker || owner id || mail item id || header, so a body opens only under the item it was sealed for. The backend picks the item id with `Uuid::now_v7()` before it seals, and inserts the row with that id. It writes these markers only when every device on the account reports bound envelope version 3.
- **Marker:** `settle_inbound_floor` in `src/components/email/shared/inbound_envelope_floor.ts` records the class the first time an item-bound envelope opens, and the envelope settles only after the vault write finishes. The device also keeps the floor in local storage, under `aster_format_floor:<user id>:inbound_item_floor`. The floor is the creation time carried in the id of the item-bound message that opened, which the envelope authenticates, and never more than 30 days before the device clock. Each later item-bound message can only lower it, by the same rule. A later vault copy can lower the floor but never removes or raises it, and the vault copy alone never arms a device. A build that sets `VITE_INBOUND_ITEM_FLOOR_EPOCH` keeps the floor under a new key, which starts every device over.
- **Effect:** after the floor, a body on an item whose id is a UUIDv7 created after the floor logs a warning and shows the sender as unverified when it opens as marker `0x02` to `0x07`, as plain JSON, or as a PGP message. None of those forms can carry the item id. The message view, the mail list, and search apply the same check. Older items, and items with ids that carry no time, open as before. The class never refuses a body, whatever the switch says: the backend still writes older forms during an honest fallback, for example after its switch is turned off or when a device on the account reports an older version, and refusing those would make real mail unreadable. Search never reseals a plain JSON or PGP body into a stored envelope, because the server wrote that body and a resealed copy would open later with no notice. Bodies sealed with the account's own keys (the stored-envelope sentinel, the passphrase envelope, the identity-key envelope, keys recovered from history, and the legacy iOS envelope under a storage key) are not checked, because only the account's own clients can write them. A legacy iOS envelope that opens only under the key derived from the login hash is different: the server knows that hash, so it can write such a body. The opener marks those bodies `legacy_unverified`, and the message view, the mail list, and search treat a marked body on an item created after the floor like a plain JSON body, under the `inbound_plaintext` rules below. The stored-envelope sentinel is bound to its item already; the others aren't, so the server can still move one of them to a different item.
- **Limits:** the server chooses item ids, so it can still pick an id that sorts before the floor, or one that carries no time; the check covers mail delivered after the floor, not stored mail it reassigns to an older id. A device that has never opened an item-bound envelope has no local floor, so on that device a server that serves an older vault copy can hide the floor. Because the class only flags, a server can still serve a downgraded body; the user sees the notice but still reads the text. Binding protects stored mail from being moved, swapped, or downgraded after it is sealed. It doesn't authenticate the receipt itself: mail from outside senders arrives over SMTP in plain text, and the server writes the stored body at receipt.

### `inbound_plaintext`

- **Stored in:** received mail whose envelope has no nonce and holds plain JSON.
- **Refusal:** `settle_server_readable_body` in `src/components/email/shared/inbound_envelope_floor.ts` returns false for these envelopes when `is_format_refused("inbound_plaintext")` is true, and the message view, the mail list, and search then return nothing. PGP bodies aren't part of this class. No client writes the marker yet, so with the default `after_marker` they keep opening.
- **Server-derivable bodies:** `settle_server_derivable_body` applies the same switch to a body marked `legacy_unverified` (opened with the login-hash key) on an item created after the item floor. It flags the sender as unverified, or returns nothing once the class is refused. Items created before the floor, and items with no id, open as before, so older iOS mail stays readable. iOS builds before the old-app cutoff still write sent copies and drafts this way, so refusing the class also hides those copies when they were written after the floor; refuse it only after that cutoff. Turning off `mail_public_kek` removes the login-hash key altogether.
- **Resealing:** the legacy mail migration never reseals a marked received body created after the floor into a stored envelope. It reseals marked sent copies and drafts, and older items, with the mark kept, so readers still flag them.

### `ratchet_unbound`

- **Stored in:** ratchet sessions in local encrypted storage. A session that isn't marked `header_bound` still opens messages without header AAD.
- **Pinning:** a session is marked `header_bound` when it is created with a session binding (a v5 handshake, which only clients that always write bound headers can run), or after its first bound message opens. The handshake version alone never pins a session, because desktop builds for Mac before 1.4.72 ran handshake v2 and v3 but sealed ratchet ciphertext without AAD under v2 headers. A marked session refuses unbound headers and unbound ciphertexts.
- **Migrator** (`migrators/ratchet_unbound.ts`): detect-only. It rewrites nothing, because the old items are the peer's future messages. `count` loads every session in the ratchet index, including archived states, and counts the conversations that still have an unmarked session, for the remaining report. A storage error stops the count. `verify` never passes, so the client never writes the marker, even when the count is zero. The index is local to one device: a new browser, cleared site data, or a device whose sessions are all bound counts zero while the account still needs unbound decryption on other devices, for peers on builds before 1.4.72 and for opening older mail again. The marker is account-wide, so writing it from one device's count would turn off the fallback everywhere.
- **Refusing on purpose:** set `VITE_FORMAT_REFUSAL_RATCHET_UNBOUND=always` or `VITE_REFUSE_UNBOUND_STORED_DATA=true` at build time. That is the only way to refuse unbound ratchet messages in unmarked sessions.
- **Refusal:** `ratchet_unbound_policy` in `policies.ts`, used by `decrypt_with_key` in `double_ratchet.ts` for sessions that aren't marked.

### `recovery_lane_unbound`

This class has a refusal switch only (`ratchet_recovery_lane.ts`). It needs a migrator before a marker can be written.

### `vault_unbound`

- **Migrator** (`migrators/vault_unbound.ts`): when vault writes bind and the last open of the account's own vault was unbound, it writes the vault again in the bound form and checks that the server copy is bound.
- **Effect:** once the class is in the record, `vault_write_binds` in `vault_binding.ts` always writes the bound form.

## Backend additions

These additions are specified here and aren't built yet.

- `POST /crypto/v1/format_retirement/remaining`
  - Request body: `{ "v": 1, "counts": { "<class_id>": <non-negative integer> } }`.
  - Only known class ids are accepted, with at most one entry per class. The body carries no content, message ids, or device ids.
  - The server stores the latest counts per account (`account_format_remaining(user_id, class_id, remaining, reported_at)`) and keeps only the newest row.
  - It is rate-limited to one report per account per hour.
  - The client sends it only when `FORMAT_REMAINING_REPORT_ENABLED` is on.
- `GET /admin/format_retirement/summary` returns, for each class, the number of accounts that reported a nonzero count, the total remaining, and the newest report time. It returns no account ids.

## Production count queries

These queries are read-only. Run them against a replica, or in a read-only transaction (`BEGIN READ ONLY; ... ROLLBACK;`).

The vault is encrypted, so the server can't see the record. These queries count what the server can observe.

```sql
SELECT count(*) AS rows, count(DISTINCT user_id) AS accounts
FROM message_plaintext_escrow
WHERE message_id NOT LIKE 'v3:%'
  AND (expires_at IS NULL OR expires_at > now());
```

This is the upper bound for `escrow_unbound`. The server can't tell a v2-bound row from an unbound one.

```sql
SELECT get_byte(encrypted_envelope, 0) AS marker, count(*) AS items,
       count(DISTINCT user_id) AS accounts
FROM mail_items
WHERE item_type = 'received' AND octet_length(encrypted_envelope) > 0
GROUP BY 1 ORDER BY 1;
```

This counts `inbound_unbound_marker` items: markers 2, 3, and 4 are unbound. The query assumes that the stored envelope starts with the marker byte.

```sql
SELECT bound_envelope_version, count(*) AS accounts
FROM client_envelope_capabilities GROUP BY 1 ORDER BY 1;
```

This shows which clients can receive bound envelopes (backend migration 692).

```sql
SELECT count(*) AS accounts FROM recovery_key_escrow_blobs;
```

This counts accounts that have a recovery escrow blob. The format is inside the vault, so the per-account remaining count comes from the report endpoint.

```sql
SELECT vault_kdf_iterations, count(*) AS accounts
FROM encrypted_key_vault GROUP BY 1 ORDER BY 1;
```

This approximates the `storage_password_v1` population (backend migration 684). `NULL` means the account hasn't reported yet.

```sql
SELECT storage_rekey_level, count(*) AS accounts FROM users GROUP BY 1 ORDER BY 1;
```

This shows storage rekey progress (backend migration 682).

## Removal phases

Each class moves through four phases in order. A class doesn't advance until it meets the exit criteria for its current phase.

1. **Migrated.** The migrator ships on every client that writes the class, and every writer produces the bound form.
   - Exit criteria: release adoption above 95% on all platforms.
2. **Counts at zero.** The remaining report is turned on, and the counts above are watched.
   - Exit criteria: for 30 days, no account reports a nonzero count, and the server-side queries show no growth.
3. **Refused by config.** The class switch moves from `accept` to `after_marker`, and then to `always`.
   - Exit criteria: no support reports of unreadable mail for 30 days after the switch moves to `always`.
4. **Code deleted.** Remove the old read path, the migrator, and the switch. Keep the class id in the record, because old vaults may still list it.

To roll back a class, change its switch in `switches.ts`. Record entries stay in place, and moving a switch back to `accept` reopens old items right away.
