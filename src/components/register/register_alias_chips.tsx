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
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";
import type { use_alias_chips } from "@/components/register/hooks/use_alias_chips";

import { useRef, useState, type MutableRefObject } from "react";
import { Button, IslandRow, IslandSection } from "@aster/ui";
import {
  AtSymbolIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  PlusCircleIcon,
} from "@heroicons/react/24/solid";

import {
  TurnstileWidget,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import { AddressStatusLine } from "@/components/register/address_status_line";
import { use_alias_status } from "@/components/register/hooks/use_alias_status";
import { DomainDropdown } from "@/components/register/domain_dropdown";
import { OnboardingInput } from "@/components/register/register_shared";
import { sanitize_username_input } from "@/services/sanitize";

const MIN_ALIAS_LENGTH = 3;
const PLACEHOLDER_ROWS = [0, 1, 2];

export type CommitTypedAlias = () => Promise<string | false | null>;

interface RegisterAliasChipsProps {
  reg: UseRegistrationReturn;
  chips: ReturnType<typeof use_alias_chips>;
  commit_ref: MutableRefObject<CommitTypedAlias | null>;
}

export const RegisterAliasChips = ({
  reg,
  chips,
  commit_ref,
}: RegisterAliasChipsProps) => {
  const [custom, set_custom] = useState<string | null>(null);
  const [custom_domain, set_custom_domain] = useState<string>(reg.email_domain);
  const [custom_error, set_custom_error] = useState("");
  const [is_busy, set_is_busy] = useState(false);
  const custom_ref = useRef<HTMLInputElement>(null);
  const custom_message = custom_error || chips.error;
  const custom_status = use_alias_status(
    custom ?? "",
    custom_domain,
    chips.addresses.includes(`${custom}@${custom_domain}`),
  );
  const is_refused = !!custom_message || custom_status === "taken";

  const close_custom = () => {
    set_custom(null);
    set_custom_error("");
    chips.clear_error();
  };

  const focus_custom = () => {
    window.setTimeout(() => custom_ref.current?.focus(), 0);
  };

  const add_custom: CommitTypedAlias = async () => {
    if (!custom) return null;
    if (is_busy) return false;
    if (custom_status === "taken") {
      focus_custom();

      return false;
    }

    if (custom.replace(/\./g, "").length < MIN_ALIAS_LENGTH) {
      set_custom_error(reg.t("auth.username_min_length"));
      focus_custom();

      return false;
    }
    set_is_busy(true);
    const is_added = await chips.add_own(custom, custom_domain);

    set_is_busy(false);
    if (!is_added) {
      focus_custom();

      return false;
    }
    close_custom();

    return `${custom}@${custom_domain}`;
  };

  commit_ref.current = add_custom;

  return (
    <IslandSection
      description={reg.t("auth.setup_alias_help")}
      title={reg.t("auth.setup_alias_title")}
    >
      {chips.is_loading &&
        PLACEHOLDER_ROWS.map((row) => (
          <IslandRow
            key={row}
            disabled
            icon={<AtSymbolIcon className="h-5 w-5" />}
            label={
              <span
                className="block h-[1lh] w-44 max-w-full"
                aria-hidden="true"
              >
                <span
                  className="block h-full scale-y-50 rounded"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--text-primary) 10%, transparent)",
                  }}
                />
              </span>
            }
            toggle={{
              size: "lg",
              checked: false,
              aria_label: reg.t("common.loading"),
              on_change: () => undefined,
            }}
          />
        ))}
      {chips.addresses.map((address) => (
        <IslandRow
          key={address}
          disabled={chips.saved.includes(address)}
          icon={<AtSymbolIcon className="h-5 w-5" />}
          label={
            <span className="notranslate break-all" translate="no">
              {address}
            </span>
          }
          toggle={{
            size: "lg",
            checked: chips.shown.includes(address),
            aria_label: address,
            on_change: () => chips.toggle(address),
          }}
        />
      ))}
      <IslandRow
        disabled={is_busy}
        description={
          <span aria-live="polite">
            {reg.t("auth.setup_alias_count", {
              used: chips.shown.length,
              limit: chips.limit,
            })}
          </span>
        }
        icon={<PlusCircleIcon className="h-5 w-5" />}
        label={reg.t("auth.setup_alias_own")}
        trailing={
          custom === null ? (
            <ChevronDownIcon className="h-4 w-4 text-txt-muted" />
          ) : (
            <ChevronUpIcon className="h-4 w-4 text-txt-muted" />
          )
        }
        on_press={() => (custom === null ? set_custom("") : close_custom())}
      />
      {custom !== null && (
        <form
          noValidate
          className="p-3"
          onSubmit={(event) => {
            event.preventDefault();
            void add_custom();
          }}
        >
          <div className="relative">
            <OnboardingInput
              ref={custom_ref}
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
              aria-describedby="register_custom_alias_status"
              aria-invalid={is_refused || undefined}
              aria-label={reg.t("auth.setup_alias_own")}
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              className="notranslate pe-40"
              disabled={is_busy}
              id="register_custom_alias"
              maxLength={40}
              placeholder={reg.t("auth.username_placeholder")}
              spellCheck={false}
              status={is_refused ? "error" : "default"}
              translate="no"
              value={custom}
              onChange={(e) => {
                set_custom_error("");
                chips.clear_error();
                set_custom(sanitize_username_input(e.target.value));
              }}
              onKeyDown={(event) => {
                if (event["key"] === "Escape" && !is_busy) close_custom();
              }}
            />
            <DomainDropdown
              disabled={is_busy}
              domain={custom_domain}
              label={reg.t("auth.switch_domain")}
              on_close={() => custom_ref.current?.focus()}
              on_select={(domain) => {
                set_custom_error("");
                chips.clear_error();
                set_custom_domain(domain);
              }}
            />
          </div>
          <AddressStatusLine
            is_alias
            error={custom_message}
            id="register_custom_alias_status"
            status={custom_status}
          />
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button
              disabled={is_busy}
              size="md"
              type="button"
              variant="secondary"
              onClick={close_custom}
            >
              {reg.t("common.cancel")}
            </Button>
            <Button
              disabled={!custom || is_busy || custom_status === "taken"}
              is_loading={is_busy}
              size="md"
              type="submit"
              variant="primary"
            >
              {reg.t("common.add")}
            </Button>
          </div>
        </form>
      )}

      {chips.error && custom === null && (
        <p
          className="px-4 py-3 text-[13px]"
          role="alert"
          style={{ color: "var(--color-danger)" }}
        >
          {chips.error}
        </p>
      )}

      {TURNSTILE_SITE_KEY && (
        <div className="flex justify-center">
          <TurnstileWidget
            ref={chips.turnstile_ref}
            on_expire={() => chips.set_token(null)}
            on_verify={(token) => chips.set_token(token)}
          />
        </div>
      )}
    </IslandSection>
  );
};
