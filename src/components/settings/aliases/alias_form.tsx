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
import { useState, useEffect, useCallback, useRef } from "react";
import { ArrowPathIcon, LockClosedIcon } from "@heroicons/react/24/solid";
import { Input } from "@aster/ui";

import { readable_error } from "@/lib/readable_error";
import { Button } from "@/components/ui/button";
import { generate_ghost_local_part } from "@/services/api/ghost_aliases";
import { use_i18n } from "@/lib/i18n/context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import {
  is_alias_domain_plan_error,
  is_alias_limit_error,
  prompt_alias_limit_upgrade,
  prompt_upgrade,
} from "@/components/settings/aliases/feature_lock";
import {
  AddressStatusLine,
  type AddressLineTone,
} from "@/components/settings/aliases/address_status_line";
import {
  AliasDomainMenu,
  domain_menu_inset,
} from "@/components/settings/aliases/alias_domain_menu";
import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { emit_aliases_changed } from "@/hooks/mail_events";
import {
  is_premium_alias_domain,
  min_plan_for_feature,
  plan_allows_premium_alias_domains,
} from "@/components/settings/billing/billing_constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import {
  create_alias,
  check_alias_availability,
  get_alias_min_length,
  validate_local_part,
} from "@/services/api/aliases";
import {
  add_domain_address,
  validate_local_part as validate_domain_local_part,
  type CustomDomain,
  type DecryptedDomainAddress,
} from "@/services/api/domains";
import { DEFAULT_DOMAINS } from "@/components/settings/hooks/use_aliases";
import { is_new_alias_domain } from "@/lib/offered_alias_domains";
import {
  TurnstileWidget,
  type TurnstileWidgetRef,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import { is_composing } from "@/utils/ime";
import { apply_input_transform } from "@/utils/input_transform";

const ALIAS_AVAILABILITY_TIMEOUT_MS = 15_000;

function is_built_in_domain(domain: string): boolean {
  return DEFAULT_DOMAINS.includes(domain) || is_new_alias_domain(domain);
}

export function compute_alias_remaining(
  max_aliases: number | null | undefined,
  total_count: number | null | undefined,
): number | null {
  if (typeof max_aliases !== "number" || !Number.isFinite(max_aliases)) {
    return null;
  }
  if (max_aliases < 0) return Infinity;
  if (typeof total_count !== "number" || !Number.isFinite(total_count)) {
    return null;
  }

  return Math.max(0, max_aliases - total_count);
}

export function compute_alias_at_limit(
  max_aliases: number | null | undefined,
  total_count: number | null | undefined,
  has_active_custom_domains: boolean,
): boolean {
  return (
    compute_alias_remaining(max_aliases, total_count) === 0 &&
    !has_active_custom_domains
  );
}

interface CreateAliasModalProps {
  is_open: boolean;
  on_close: () => void;
  on_created: () => void;
  max_aliases: number | null | undefined;
  current_count: number;
  available_domains: string[];
  custom_domains: CustomDomain[];
  domain_addresses: (DecryptedDomainAddress & { domain_name: string })[];
  initial_domain?: string;
  initial_local_part?: string;
}

export function CreateAliasModal({
  is_open,
  on_close,
  on_created,
  max_aliases,
  current_count,
  available_domains,
  custom_domains,
  domain_addresses,
  initial_domain,
  initial_local_part,
}: CreateAliasModalProps) {
  const { t } = use_i18n();
  const { is_feature_locked, plan_code } = use_plan_limits();
  const display_name_locked = is_feature_locked("has_alias_avatars");
  const display_name_min_plan = min_plan_for_feature("has_alias_avatars");
  const premium_domains_allowed = plan_allows_premium_alias_domains(plan_code);
  const premium_domain_min_plan = min_plan_for_feature("star");
  const [local_part, set_local_part] = useState("");
  const [display_name, set_display_name] = useState("");
  const [note, set_note] = useState("");
  const [alias_format, set_alias_format] = useState<"words" | "uuid">("words");
  const resolve_initial_domain = () => {
    if (
      initial_domain &&
      available_domains.includes(initial_domain) &&
      (premium_domains_allowed || !is_premium_alias_domain(initial_domain))
    )
      return initial_domain;

    const selectable = available_domains.filter(
      (d) => !is_premium_alias_domain(d) || premium_domains_allowed,
    );

    return selectable[0] || DEFAULT_DOMAINS[0];
  };
  const [domain, set_domain] = useState(resolve_initial_domain);
  const [saving, set_saving] = useState(false);
  const [error, set_error] = useState<string | null>(null);
  const [checking, set_checking] = useState(false);
  const [is_available, set_is_available] = useState<boolean | null>(null);
  const [captcha_token, set_captcha_token] = useState<string | null>(null);
  const [show_discard_confirm, set_show_discard_confirm] = useState(false);
  const check_timeout_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const availability_request_ref = useRef(0);
  const turnstile_ref = useRef<TurnstileWidgetRef>(null);
  const input_ref = useRef<HTMLInputElement>(null);
  const turnstile_required = !!TURNSTILE_SITE_KEY;

  const is_custom_domain = !is_built_in_domain(domain);
  const matched_custom_domain = custom_domains.find(
    (d) => d.domain_name === domain && d.status === "active",
  );

  useEffect(() => {
    if (is_open) {
      set_local_part(initial_local_part ?? "");
      set_display_name("");
      set_note("");
      set_domain(resolve_initial_domain());
      set_error(null);
      set_is_available(null);
      set_captcha_token(null);
      set_show_discard_confirm(false);
      turnstile_ref.current?.reset();
    }
  }, [is_open]);

  const check_availability = useCallback(async (lp: string, d: string) => {
    const request_id = ++availability_request_ref.current;

    if (!lp || lp.length < get_alias_min_length()) {
      set_is_available(null);

      return;
    }

    const validation = validate_local_part(lp, d);

    if (!validation.valid) {
      set_is_available(null);

      return;
    }

    set_checking(true);
    let timer: ReturnType<typeof setTimeout> | undefined;

    try {
      const response = await Promise.race([
        check_alias_availability(lp, d),
        new Promise<null>((resolve) => {
          timer = setTimeout(
            () => resolve(null),
            ALIAS_AVAILABILITY_TIMEOUT_MS,
          );
        }),
      ]);

      if (request_id !== availability_request_ref.current) return;
      if (response?.data) {
        set_is_available(response.data.available);
      } else {
        set_is_available(null);
      }
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
      if (request_id !== availability_request_ref.current) return;
      set_is_available(null);
    } finally {
      clearTimeout(timer);
      if (request_id === availability_request_ref.current) set_checking(false);
    }
  }, []);

  useEffect(() => {
    if (check_timeout_ref.current) {
      clearTimeout(check_timeout_ref.current);
    }

    availability_request_ref.current += 1;
    set_is_available(null);

    if (
      is_custom_domain ||
      local_part.length < get_alias_min_length() ||
      !validate_local_part(local_part, domain).valid
    ) {
      set_checking(false);

      return;
    }

    set_checking(true);
    check_timeout_ref.current = setTimeout(() => {
      check_availability(local_part, domain);
    }, 500);

    return () => {
      if (check_timeout_ref.current) {
        clearTimeout(check_timeout_ref.current);
      }
    };
  }, [local_part, domain, check_availability, is_custom_domain]);

  const prompt_premium_domain_upgrade = () => {
    prompt_upgrade(
      t("settings.alias_domain_requires_plan", {
        plan: premium_domain_min_plan?.name ?? "Star",
      }),
      "aliases",
      "has_advanced_aliases",
    );
  };

  const handle_create = async () => {
    if (is_premium_alias_domain(domain) && !premium_domains_allowed) {
      prompt_premium_domain_upgrade();

      return;
    }

    const validation = is_custom_domain
      ? validate_domain_local_part(local_part)
      : validate_local_part(local_part, domain);

    if (!validation.valid) {
      set_error(
        validation.error_key
          ? t(validation.error_key)
          : t("settings.invalid_address"),
      );

      return;
    }

    if (!is_custom_domain && is_available === false) {
      set_error(t("settings.alias_already_taken"));

      return;
    }

    if (is_custom_domain && !matched_custom_domain) {
      set_error(t("settings.domain_not_available"));

      return;
    }

    set_saving(true);
    set_error(null);

    try {
      if (is_custom_domain && matched_custom_domain) {
        const response = await add_domain_address(
          matched_custom_domain.id,
          local_part,
          domain,
          captcha_token ?? undefined,
          display_name.trim() || undefined,
        );

        if (response.error) {
          set_error(
            response.code === "CONFLICT"
              ? t("settings.alias_already_taken")
              : response.error,
          );
          set_captcha_token(null);
          turnstile_ref.current?.reset();
        } else {
          emit_aliases_changed();
          on_created();
          on_close();
        }
      } else {
        const response = await create_alias(
          local_part,
          domain,
          display_name.trim() || undefined,
          captcha_token ?? undefined,
          note.replace(/[\x00-\x08\x0b-\x1f\x7f]/g, "").trim() || undefined,
        );

        if (response.error) {
          if (
            is_alias_domain_plan_error(
              response,
              domain,
              premium_domains_allowed,
            )
          ) {
            set_captcha_token(null);
            turnstile_ref.current?.reset();
            prompt_premium_domain_upgrade();

            return;
          }
          if (is_alias_limit_error(response, domain, premium_domains_allowed)) {
            on_close();
            prompt_alias_limit_upgrade();

            return;
          }
          if (response.code === "CONFLICT") {
            set_is_available(false);
          } else {
            set_error(response.error);
          }
          set_captcha_token(null);
          turnstile_ref.current?.reset();
        } else {
          emit_aliases_changed();
          on_created();
          on_close();
        }
      }
    } catch (err) {
      set_error(readable_error(err, t("settings.failed_create_address")));
      set_captcha_token(null);
      turnstile_ref.current?.reset();
    } finally {
      set_saving(false);
    }
  };

  const has_custom_domains = custom_domains.some((d) => d.status === "active");
  const used_count = current_count + domain_addresses.length;
  const at_limit = compute_alias_at_limit(
    max_aliases,
    used_count,
    has_custom_domains,
  );

  const current_validation = is_custom_domain
    ? validate_domain_local_part(local_part)
    : validate_local_part(local_part, domain);

  const standard_domains = available_domains.filter(
    (d) => is_built_in_domain(d) && !is_premium_alias_domain(d),
  );
  const premium_domains = available_domains.filter((d) =>
    is_premium_alias_domain(d),
  );

  const custom_domain_options = available_domains.filter(
    (d) => !is_built_in_domain(d),
  );

  const handle_local_part_change = (input: HTMLInputElement) => {
    const typed_domain = input.value.split("@")[1]?.trim().toLowerCase();
    const picks_domain =
      !!typed_domain &&
      available_domains.includes(typed_domain) &&
      (premium_domains_allowed || !is_premium_alias_domain(typed_domain));

    set_error(null);
    set_local_part(
      apply_input_transform(input, (value) =>
        (picks_domain ? value.split("@")[0] : value).toLowerCase().trim(),
      ),
    );
    if (picks_domain) set_domain(typed_domain);
  };

  const handle_domain_change = (next: string) => {
    if (is_premium_alias_domain(next) && !premium_domains_allowed) {
      prompt_premium_domain_upgrade();

      return;
    }

    set_error(null);
    set_domain(next);
  };

  const handle_generate = () => {
    set_error(null);
    set_local_part(
      alias_format === "uuid"
        ? crypto.randomUUID().split("-")[0]
        : generate_ghost_local_part(),
    );
  };

  const remaining = is_custom_domain
    ? null
    : compute_alias_remaining(max_aliases, used_count);

  const address_status = (): { tone: AddressLineTone; text?: string } => {
    if (!local_part) return { tone: "muted" };

    if (!current_validation.valid) {
      return {
        tone:
          current_validation.error_key === "errors.alias_too_short" ||
          current_validation.error_key === "errors.address_too_short"
            ? "muted"
            : "refused",
        text: t(current_validation.error_key ?? "settings.invalid_address"),
      };
    }
    if (is_custom_domain) {
      return {
        tone: "muted",
        text: t("settings.alias_availability_on_save"),
      };
    }
    if (checking) {
      return { tone: "checking", text: t("settings.address_change_checking") };
    }
    if (is_available === null) return { tone: "muted" };

    return {
      tone: is_available ? "available" : "refused",
      text: t(
        is_available
          ? "settings.address_change_available"
          : "settings.address_change_unavailable",
        { email: `${local_part}@${domain}` },
      ),
    };
  };
  const status = address_status();

  const can_submit =
    !saving &&
    !!local_part &&
    current_validation.valid &&
    (is_custom_domain || is_available !== false) &&
    (!turnstile_required || !!captcha_token);

  const is_dirty =
    local_part !== (initial_local_part ?? "") || !!display_name || !!note;

  const request_close = () => {
    if (saving) return;

    if (is_dirty) {
      set_show_discard_confirm(true);

      return;
    }
    on_close();
  };

  return (
    <>
      <Modal
        close_on_overlay={!saving}
        is_open={is_open}
        on_close={request_close}
        size="lg"
      >
        <ModalHeader>
          <ModalTitle>
            {at_limit
              ? t("common.alias_limit_reached")
              : t("settings.create_email_alias")}
          </ModalTitle>
          <ModalDescription>
            {at_limit
              ? t("settings.alias_limit_all_used", {
                  used: used_count,
                  count: max_aliases ?? 0,
                })
              : t("settings.alias_forwards_description")}
          </ModalDescription>
        </ModalHeader>

        <ModalBody>
          {at_limit ? (
            <p className="text-sm text-txt-secondary">
              {t("settings.upgrade_plan_more_aliases")}
            </p>
          ) : (
            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    className="text-sm font-medium text-txt-primary"
                    htmlFor="alias-address"
                  >
                    {t("settings.address_label")}
                  </label>
                  {remaining !== null && (
                    <span
                      className="text-end text-xs tabular-nums text-txt-muted"
                      data-testid="alias-remaining"
                    >
                      {remaining === Infinity
                        ? t("settings.unlimited")
                        : t("settings.alias_usage_remaining", {
                            count: remaining,
                          })}
                    </span>
                  )}
                </div>
                <div className="relative w-full">
                  <Input
                    ref={input_ref}
                    autoFocus
                    aria-describedby="alias-address-status"
                    aria-invalid={status.tone === "refused" || undefined}
                    autoCapitalize="none"
                    autoComplete="off"
                    autoCorrect="off"
                    className="notranslate w-full"
                    disabled={saving}
                    id="alias-address"
                    placeholder={t("settings.alias_local_part_placeholder")}
                    spellCheck={false}
                    status={status.tone === "refused" ? "error" : "default"}
                    style={{ paddingInlineEnd: domain_menu_inset(domain) }}
                    translate="no"
                    value={local_part}
                    onChange={(e) => handle_local_part_change(e.target)}
                    onKeyDown={(e) => {
                      if (e["key"] !== "Enter" || is_composing(e)) return;
                      e.preventDefault();
                      if (!can_submit) return;
                      handle_create();
                    }}
                  />
                  <AliasDomainMenu
                    disabled={saving}
                    domain={domain}
                    groups={[
                      {
                        label: t("settings.standard_aliases"),
                        domains: standard_domains,
                      },
                      {
                        label: t("settings.alias_domain_group_extra"),
                        domains: premium_domains,
                        is_locked: !premium_domains_allowed,
                      },
                      {
                        label: t("settings.custom_domains_label"),
                        domains: custom_domain_options,
                      },
                    ]}
                    label={t("settings.address_change_domain_label")}
                    on_close={() => input_ref.current?.focus()}
                    on_select={handle_domain_change}
                  />
                </div>
                <AddressStatusLine id="alias-address-status" tone={status.tone}>
                  {status.text}
                </AddressStatusLine>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Button
                    disabled={saving}
                    size="lg"
                    type="button"
                    variant="secondary"
                    onClick={handle_generate}
                  >
                    <ArrowPathIcon aria-hidden="true" className="h-4 w-4" />
                    {t("settings.alias_generate_random")}
                  </Button>
                  <Select
                    value={alias_format}
                    onValueChange={(v) =>
                      set_alias_format(v as "words" | "uuid")
                    }
                  >
                    <SelectTrigger
                      aria-label={t("settings.alias_generate_random")}
                      className="h-9 w-auto shrink-0"
                      disabled={saving}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="words">
                        {t("settings.alias_format_words")}
                      </SelectItem>
                      <SelectItem value="uuid">
                        {t("settings.alias_format_characters")}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label
                    className="text-[13px] text-txt-secondary"
                    htmlFor="alias-display-name"
                  >
                    {t("settings.create_alias_display_name_label")}
                  </label>
                  {display_name_locked && (
                    <button
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] hover:underline"
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("navigate-settings", {
                            detail: "billing",
                          }),
                        )
                      }
                    >
                      <LockClosedIcon
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                      />
                      {display_name_min_plan
                        ? t("settings.requires_plan", {
                            plan: display_name_min_plan.name,
                          })
                        : t("settings.alias_feature_locked_view_plans")}
                    </button>
                  )}
                </div>
                <Input
                  className="w-full"
                  disabled={display_name_locked || saving}
                  id="alias-display-name"
                  maxLength={128}
                  placeholder={t(
                    "settings.create_alias_display_name_placeholder",
                  )}
                  value={display_name_locked ? "" : display_name}
                  onChange={(e) => set_display_name(e.target.value)}
                />
              </div>
              {!is_custom_domain && (
                <div>
                  <label
                    className="mb-2 block text-[13px] text-txt-secondary"
                    htmlFor="alias-note"
                  >
                    {t("settings.create_alias_note_label")}
                  </label>
                  <Input
                    className="w-full"
                    disabled={saving}
                    id="alias-note"
                    maxLength={500}
                    placeholder={t("settings.create_alias_note_placeholder")}
                    value={note}
                    onChange={(e) => set_note(e.target.value)}
                  />
                </div>
              )}
              {turnstile_required && (
                <div className="flex justify-center">
                  <TurnstileWidget
                    ref={turnstile_ref}
                    on_expire={() => set_captcha_token(null)}
                    on_verify={set_captcha_token}
                  />
                </div>
              )}
            </div>
          )}

          {error && (
            <p
              className="mt-4 px-1 text-[13px] font-medium leading-5"
              role="alert"
              style={{ color: "var(--color-danger)" }}
            >
              {error}
            </p>
          )}
        </ModalBody>

        <ModalFooter>
          <Button disabled={saving} variant="outline" onClick={request_close}>
            {t("common.cancel")}
          </Button>
          {at_limit ? (
            <Button
              variant="depth"
              onClick={() => {
                on_close();
                prompt_alias_limit_upgrade({
                  used: used_count,
                  limit: max_aliases,
                });
              }}
            >
              {t("common.upgrade_plan")}
            </Button>
          ) : (
            <Button
              disabled={!can_submit}
              is_loading={saving}
              variant="depth"
              onClick={handle_create}
            >
              {t("settings.create_alias")}
            </Button>
          )}
        </ModalFooter>
      </Modal>

      <ConfirmModal
        hide_dont_ask
        confirm_text={t("mail.discard")}
        confirm_variant="destructive"
        description={t("common.unsaved_changes_body")}
        dont_ask={false}
        on_cancel={() => set_show_discard_confirm(false)}
        on_confirm={() => {
          set_show_discard_confirm(false);
          on_close();
        }}
        on_dont_ask_change={() => {}}
        show={show_discard_confirm}
        title={t("common.unsaved_changes_title")}
      />
    </>
  );
}
