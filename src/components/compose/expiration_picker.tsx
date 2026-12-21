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
import { useState, useMemo, useCallback, useEffect } from "react";
import { addHours, addDays, isBefore } from "date-fns";
import {
  ClockIcon,
  CalendarIcon,
  FireIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";

import { is_future_instant } from "@/utils/schedule_targets";
import {
  ExpiryPillIcon,
  expiry_pill_class,
  expiry_pill_style,
  use_expiry_state,
} from "@/components/email/expiration_countdown";
import { submit_on_enter } from "@/lib/commit_on_enter";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
} from "@/components/ui/alert_dialog";
import { use_i18n } from "@/lib/i18n/context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { is_strong_message_password } from "@/services/password_strength_score";
import {
  format_hour_choice,
  format_time,
  format_weekday_date,
  format_weekday_time,
  zoned_calendar_day,
  zoned_instant_from_calendar_day,
  get_zoned_parts,
} from "@/utils/date_format";

interface ExpirationPickerProps {
  expires_at: Date | null;
  on_expiration_change: (date: Date | null) => void;
  password: string | null;
  on_password_change: (password: string | null) => void;
  show_password_option?: boolean;
  disabled?: boolean;
}

interface QuickOption {
  label: string;
  description: string;
  icon: React.ReactNode;
  get_date: () => Date;
}

function get_one_hour(): Date {
  return addHours(new Date(), 1);
}

function get_twenty_four_hours(): Date {
  return addHours(new Date(), 24);
}

function get_seven_days(): Date {
  return addDays(new Date(), 7);
}

function get_thirty_days(): Date {
  return addDays(new Date(), 30);
}

export function ExpirationPicker({
  expires_at,
  on_expiration_change,
  password,
  on_password_change,
  show_password_option = false,
  disabled = false,
}: ExpirationPickerProps) {
  const { t } = use_i18n();
  const { is_feature_locked } = use_plan_limits();
  const expiration_locked = is_feature_locked("has_email_expiration");
  const password_locked = is_feature_locked("has_password_protected_messages");
  const [is_open, set_is_open] = useState(false);
  const [show_custom, set_show_custom] = useState(false);
  const [show_password_dialog, set_show_password_dialog] = useState(false);
  const [selected_date, set_selected_date] = useState<Date | undefined>(
    expires_at ? zoned_calendar_day(expires_at) : undefined,
  );
  const [selected_hour, set_selected_hour] = useState(
    expires_at ? get_zoned_parts(expires_at).hours : 12,
  );
  const [selected_minute, set_selected_minute] = useState(
    expires_at ? get_zoned_parts(expires_at).minutes : 0,
  );
  const [password_input, set_password_input] = useState(password || "");
  const [show_password, set_show_password] = useState(false);
  const [, set_relative_tick] = useState(0);

  useEffect(() => {
    if (!expires_at) return;

    const interval = setInterval(() => {
      set_relative_tick((tick) => tick + 1);
    }, 60000);

    return () => clearInterval(interval);
  }, [expires_at]);

  useEffect(() => {
    if (!is_open) return;

    set_selected_date(expires_at ? zoned_calendar_day(expires_at) : undefined);
    set_selected_hour(expires_at ? get_zoned_parts(expires_at).hours : 12);
    set_selected_minute(expires_at ? get_zoned_parts(expires_at).minutes : 0);
  }, [is_open, expires_at]);

  useEffect(() => {
    if (!show_password_dialog) return;

    set_password_input(password || "");
    set_show_password(false);
  }, [show_password_dialog, password]);

  const quick_options: QuickOption[] = useMemo(() => {
    void is_open;

    return [
      {
        label: t("mail.one_hour_option"),
        description: format_time(get_one_hour()),
        icon: <ClockIcon className="w-4 h-4" />,
        get_date: get_one_hour,
      },
      {
        label: t("mail.twenty_four_hours_option"),
        description: format_weekday_time(get_twenty_four_hours()),
        icon: <ClockIcon className="w-4 h-4" />,
        get_date: get_twenty_four_hours,
      },
      {
        label: t("mail.seven_days_option"),
        description: format_weekday_date(get_seven_days()),
        icon: <CalendarIcon className="w-4 h-4" />,
        get_date: get_seven_days,
      },
      {
        label: t("mail.thirty_days_option"),
        description: format_weekday_date(get_thirty_days()),
        icon: <CalendarIcon className="w-4 h-4" />,
        get_date: get_thirty_days,
      },
    ];
  }, [t, is_open]);

  const handle_quick_select = useCallback(
    (option: QuickOption) => {
      const date = option.get_date();

      on_expiration_change(date);
      set_is_open(false);
      set_show_custom(false);
    },
    [on_expiration_change],
  );

  const handle_custom_confirm = useCallback(() => {
    if (!selected_date) return;

    const expiry = zoned_instant_from_calendar_day(
      selected_date,
      selected_hour,
      selected_minute,
    );

    if (!is_future_instant(expiry)) {
      return;
    }

    on_expiration_change(expiry);
    set_is_open(false);
    set_show_custom(false);
  }, [selected_date, selected_hour, selected_minute, on_expiration_change]);

  const handle_clear = useCallback(() => {
    on_expiration_change(null);
    on_password_change(null);
    set_selected_date(undefined);
    set_password_input("");
    set_is_open(false);
    set_show_custom(false);
  }, [on_expiration_change, on_password_change]);

  const password_too_weak =
    password_input.trim().length > 0 &&
    !is_strong_message_password(password_input.trim());

  const handle_password_save = useCallback(() => {
    if (password_input.trim()) {
      if (!is_strong_message_password(password_input.trim())) return;
      on_password_change(password_input.trim());
    } else {
      on_password_change(null);
    }
    set_show_password_dialog(false);
  }, [password_input, on_password_change]);

  const hours = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);

  const minutes = useMemo(() => [0, 15, 30, 45], []);

  const format_hour = (hour: number) =>
    format_hour_choice(hour, t("common.am"), t("common.pm"));

  const is_valid_custom_time = useMemo(() => {
    if (!selected_date) return false;
    const expiry = zoned_instant_from_calendar_day(
      selected_date,
      selected_hour,
      selected_minute,
    );

    return is_future_instant(expiry);
  }, [selected_date, selected_hour, selected_minute]);

  const has_protection = !!expires_at || !!password;
  const expiry = use_expiry_state(expires_at);
  const is_disabled = disabled || expiration_locked;

  return (
    <>
      <Popover open={is_open} onOpenChange={set_is_open}>
        <div className="flex items-center gap-1">
          <Tooltip
            tip={
              expiration_locked
                ? t("settings.feature_requires_upgrade")
                : t("mail.self_destruct")
            }
          >
            <PopoverTrigger asChild>
              {has_protection ? (
                <button
                  className={`${expiry_pill_class("md", expiry.urgency)} transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50`}
                  data-testid="compose-expiry-pill"
                  data-urgency={expires_at ? expiry.urgency : "later"}
                  disabled={is_disabled}
                  style={expiry_pill_style(
                    expires_at ? expiry.urgency : "later",
                  )}
                  type="button"
                >
                  {expires_at ? (
                    <>
                      <ExpiryPillIcon size="md" />
                      <span>
                        {expiry.urgency === "expired"
                          ? t("common.expired")
                          : t("mail.expires_in_time", {
                              time: expiry.remaining,
                            })}
                      </span>
                    </>
                  ) : (
                    <>
                      <LockClosedIcon
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0"
                      />
                      <span>{t("common.password_protected")}</span>
                    </>
                  )}
                  {password && expires_at && (
                    <LockClosedIcon
                      aria-label={t("common.password_protected")}
                      className="h-3 w-3 shrink-0"
                      role="img"
                    />
                  )}
                </button>
              ) : (
                <button
                  aria-label={t("mail.self_destruct")}
                  className="press_scale w-9 h-9 p-0 inline-flex items-center justify-center flex-shrink-0 rounded-full transition-transform duration-150 hover:bg-[var(--aster-hover)] text-txt-tertiary hover:text-txt-primary disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={is_disabled}
                  type="button"
                >
                  <FireIcon className="size-[18px] shrink-0" />
                </button>
              )}
            </PopoverTrigger>
          </Tooltip>
          {has_protection && (
            <button
              aria-label={t("common.clear")}
              className="rounded-full p-1 text-txt-tertiary transition-colors hover:bg-[var(--aster-hover)] hover:text-txt-primary disabled:cursor-not-allowed disabled:opacity-50"
              disabled={disabled}
              type="button"
              onClick={handle_clear}
            >
              <XMarkIcon className="w-3 h-3" />
            </button>
          )}
        </div>
        <PopoverContent align="end" className="w-auto p-1.5" side="top">
          {!show_custom ? (
            <div className="p-2 min-w-[280px]">
              <div className="px-2 py-1.5 mb-1">
                <span className="text-xs font-medium text-txt-muted">
                  {t("mail.self_destruct_after")}
                </span>
              </div>
              {quick_options.map((option) => (
                <button
                  key={option.label}
                  className="w-full flex items-center gap-3 px-2 py-2 rounded-[var(--aster-radius-item)] transition-colors hover:bg-[var(--aster-floating-hover)]"
                  type="button"
                  onClick={() => handle_quick_select(option)}
                >
                  <span className="text-txt-muted">{option.icon}</span>
                  <div className="flex-1 text-start">
                    <div className="text-sm font-medium text-txt-primary">
                      {option.label}
                    </div>
                    <div className="text-xs text-txt-muted">
                      {option.description}
                    </div>
                  </div>
                </button>
              ))}
              <div className="aster_floating_divider -mx-3.5" />
              <button
                className="w-full flex items-center gap-3 px-2 py-2 rounded-[var(--aster-radius-item)] transition-colors hover:bg-[var(--aster-floating-hover)]"
                type="button"
                onClick={() => set_show_custom(true)}
              >
                <span className="text-txt-muted">
                  <CalendarIcon className="w-4 h-4" />
                </span>
                <div className="flex-1 text-start">
                  <div className="text-sm font-medium text-txt-primary">
                    {t("mail.pick_date_time")}
                  </div>
                  <div className="text-xs text-txt-muted">
                    {t("common.choose_specific_expiration")}
                  </div>
                </div>
              </button>
              {show_password_option && !password_locked && (
                <>
                  <div className="aster_floating_divider -mx-3.5" />
                  <button
                    className="w-full flex items-center gap-3 px-2 py-2 rounded-[var(--aster-radius-item)] transition-colors hover:bg-[var(--aster-floating-hover)]"
                    type="button"
                    onClick={() => {
                      set_is_open(false);
                      set_show_password_dialog(true);
                    }}
                  >
                    <span className="text-txt-muted">
                      {password ? (
                        <LockClosedIcon className="w-4 h-4" />
                      ) : (
                        <EyeIcon className="w-4 h-4" />
                      )}
                    </span>
                    <div className="flex-1 text-start">
                      <div className="text-sm font-medium text-txt-primary">
                        {password
                          ? t("settings.change_password")
                          : t("mail.add_password")}
                      </div>
                      <div className="text-xs text-txt-muted">
                        {password
                          ? t("common.password_protected")
                          : t("mail.require_password_to_view")}
                      </div>
                    </div>
                  </button>
                </>
              )}
            </div>
          ) : (
            <div className="p-3">
              <div className="flex items-center justify-between mb-3">
                <button
                  className="text-xs font-medium hover:underline text-txt-muted"
                  type="button"
                  onClick={() => set_show_custom(false)}
                >
                  {t("common.back")}
                </button>
                <span className="text-xs font-medium text-txt-primary">
                  {t("mail.pick_expiration")}
                </span>
                <div className="w-8" />
              </div>
              <Calendar
                initialFocus
                disabled={(date) =>
                  isBefore(date, zoned_calendar_day(new Date()))
                }
                mode="single"
                selected={selected_date}
                onSelect={set_selected_date}
              />
              <div className="aster_floating_divider -mx-[18px]" />
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-txt-muted">
                  {t("common.time_label")}
                </span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="h-8 w-20" size="md" variant="outline">
                      {format_hour(selected_hour)}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="max-h-60 overflow-y-auto">
                    {hours.map((hour) => (
                      <DropdownMenuItem
                        key={hour}
                        onClick={() => set_selected_hour(hour)}
                      >
                        {format_hour(hour)}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <span className="text-txt-muted">:</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="h-8 w-16" size="md" variant="outline">
                      {selected_minute.toString().padStart(2, "0")}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="max-h-60 overflow-y-auto">
                    {minutes.map((minute) => (
                      <DropdownMenuItem
                        key={minute}
                        onClick={() => set_selected_minute(minute)}
                      >
                        {minute.toString().padStart(2, "0")}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex justify-end mt-4 gap-2">
                <Button
                  size="md"
                  variant="ghost"
                  onClick={() => {
                    set_show_custom(false);
                    set_is_open(false);
                  }}
                >
                  {t("common.cancel")}
                </Button>
                <Button
                  disabled={!is_valid_custom_time}
                  size="md"
                  variant="depth"
                  onClick={handle_custom_confirm}
                >
                  {t("mail.set_expiration")}
                </Button>
              </div>
            </div>
          )}
        </PopoverContent>
      </Popover>

      <AlertDialog
        open={show_password_dialog}
        onOpenChange={set_show_password_dialog}
      >
        <AlertDialogContent className="p-0 gap-0">
          <AlertDialogHeader className="p-4 pb-3">
            <AlertDialogTitle>
              {password
                ? t("settings.change_password")
                : t("settings.set_password")}
            </AlertDialogTitle>
          </AlertDialogHeader>
          <div className="px-4 pb-4">
            <p className="text-sm mb-3 text-txt-muted">
              {t("mail.password_description")}
            </p>
            <div className="relative">
              <Input
                autoFocus
                className="pe-10"
                placeholder={t("mail.enter_password_placeholder")}
                type={show_password ? "text" : "password"}
                value={password_input}
                onChange={(e) => set_password_input(e.target.value)}
                onKeyDown={submit_on_enter(handle_password_save)}
              />
              <button
                aria-label={
                  show_password
                    ? t("settings.hide_password_toggle")
                    : t("settings.show_password_toggle")
                }
                className="absolute end-3 top-1/2 -translate-y-1/2 text-txt-muted hover:text-txt-primary"
                tabIndex={-1}
                type="button"
                onClick={() => set_show_password((v) => !v)}
              >
                {show_password ? (
                  <EyeSlashIcon className="w-4 h-4" />
                ) : (
                  <EyeIcon className="w-4 h-4" />
                )}
              </button>
            </div>
            {password_too_weak && (
              <p
                className="mt-2 text-xs text-txt-muted"
                data-testid="message-password-hint"
                role="status"
              >
                {t("mail.message_password_requirements")}
              </p>
            )}
          </div>
          <AlertDialogFooter className="flex-row gap-3 px-4 pb-4 sm:justify-end">
            <Button
              className="max-sm:flex-1"
              variant="ghost"
              onClick={() => {
                set_password_input(password || "");
                set_show_password_dialog(false);
              }}
            >
              {t("common.cancel")}
            </Button>
            <Button
              className="max-sm:flex-1"
              disabled={password_too_weak}
              onClick={handle_password_save}
            >
              {password_input.trim()
                ? t("settings.set_password")
                : t("mail.no_password")}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
