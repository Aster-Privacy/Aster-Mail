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
import type { DecryptedSignature } from "@/services/api/signatures";
import type { SenderOption } from "@/hooks/use_sender_aliases";

import { Checkbox } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import {
  address_owner,
  build_address_groups,
  includes_address,
  toggle_address,
  toggle_address_group,
  used_addresses,
} from "@/lib/signature_addresses";

interface SignatureAddressPickerProps {
  options: SenderOption[];
  signatures: DecryptedSignature[];
  editing_id: string | null;
  selected: string[];
  make_default: boolean;
  multiple: boolean;
  on_change: (selected: string[]) => void;
  on_make_default: (make_default: boolean) => void;
}

export function default_checkbox_state(
  signatures: DecryptedSignature[],
  editing_id: string | null,
  selected: string[],
  make_default: boolean,
  multiple: boolean,
): { checked: boolean; locked: boolean } {
  if (!multiple) {
    const checked = selected.length === 0;

    return { checked, locked: checked };
  }

  const edited = signatures.find((signature) => signature.id === editing_id);
  const forced =
    !!edited?.is_default ||
    (editing_id === null &&
      selected.length === 0 &&
      !signatures.some((signature) => signature.is_default));

  return { checked: forced || make_default, locked: forced };
}

function AddressRow({
  checked,
  disabled,
  label,
  notes,
  on_toggle,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  notes: string[];
  on_toggle: () => void;
}) {
  return (
    <label
      className={`flex min-w-0 items-start gap-3 px-3 py-2 ${disabled ? "cursor-default opacity-60" : "cursor-pointer"}`}
    >
      <Checkbox
        aria-label={label}
        checked={checked}
        className="mt-0.5"
        disabled={disabled}
        onCheckedChange={on_toggle}
      />
      <span className="flex min-w-0 flex-col">
        <span className="self-start break-all text-sm text-txt-primary" dir="auto">
          {label}
        </span>
        {notes.map((note) => (
          <span key={note} className="text-xs text-txt-muted">
            {note}
          </span>
        ))}
      </span>
    </label>
  );
}

export function SignatureAddressPicker({
  options,
  signatures,
  editing_id,
  selected,
  make_default,
  multiple,
  on_change,
  on_make_default,
}: SignatureAddressPickerProps) {
  const { t } = use_i18n();
  const groups = build_address_groups(options, selected, multiple);
  const default_state = default_checkbox_state(
    signatures,
    editing_id,
    selected,
    make_default,
    multiple,
  );
  const default_locked_by_current = !!signatures.find(
    (signature) => signature.id === editing_id,
  )?.is_default;

  return (
    <div className="max-h-[240px] overflow-y-auto rounded-md border border-input-border bg-input-bg py-1">
      <AddressRow
        checked={default_state.checked}
        disabled={default_state.locked}
        label={t("settings.signature_other_addresses")}
        notes={
          multiple && default_locked_by_current
            ? [t("settings.signature_default_help")]
            : []
        }
        on_toggle={() => {
          if (multiple) on_make_default(!make_default);
          else on_change([]);
        }}
      />
      {groups.map((group) => (
        <div key={group.domain} data-domain={group.domain}>
          <div className="flex items-center justify-between gap-3 px-3 pb-1 pt-2">
            <span
              className="truncate text-xs font-medium text-txt-muted"
              dir="auto"
            >
              {group.domain}
            </span>
            {multiple && (
              <button
                aria-label={`${t("common.select_all")} ${group.domain}`}
                className="flex-shrink-0 text-xs font-medium text-[var(--accent-color,#3b82f6)]"
                type="button"
                onClick={() => on_change(toggle_address_group(selected, group))}
              >
                {t("common.select_all")}
              </button>
            )}
          </div>
          {group.addresses.map((address) => {
            const checked = includes_address(selected, address.id);
            const owner = address_owner(signatures, address.id, editing_id);
            const notes = [
              ...(address.is_primary
                ? [t("settings.signature_primary_address")]
                : []),
              ...(address.is_off ? [t("settings.signature_address_off")] : []),
              ...(owner
                ? [
                    checked
                      ? t("settings.signature_moves_from", { name: owner.name })
                      : t("settings.signature_used_by_name", {
                          name: owner.name,
                        }),
                  ]
                : []),
            ];

            return (
              <AddressRow
                key={address.id}
                checked={checked}
                disabled={!multiple && !!owner && !checked}
                label={address.email}
                notes={notes}
                on_toggle={() =>
                  on_change(toggle_address(selected, address.id, multiple))
                }
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function SignatureUsage({
  signature,
  options,
}: {
  signature: DecryptedSignature;
  options: SenderOption[];
}) {
  const { t } = use_i18n();
  const emails = used_addresses(signature, options);

  return (
    <span className="flex min-w-0 flex-col" data-signature-usage={signature.id}>
      {signature.is_default && (
        <span>{t("settings.signature_used_for_other")}</span>
      )}
      {emails.length > 0 && (
        <span className="break-words" dir="auto">
          {t("settings.signature_used_by", { addresses: emails.join(", ") })}
        </span>
      )}
      {!signature.is_default && emails.length === 0 && (
        <span>{t("settings.signature_not_used")}</span>
      )}
    </span>
  );
}
