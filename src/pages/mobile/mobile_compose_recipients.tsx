//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedContact } from "@/types/contacts";
import type { DecryptedRecentRecipient } from "@/types/recent_recipients";

import { useEffect, useRef } from "react";
import { XMarkIcon } from "@heroicons/react/20/solid";

import { use_i18n } from "@/lib/i18n/context";
import { EmailAutocomplete } from "@/components/common/email_autocomplete";
import { ProfileAvatar } from "@/components/ui/profile_avatar";

export function MobileRecipientRow({
  label,
  recipients,
  input_value,
  is_expanded,
  contact_avatar_map,
  contacts,
  recent_recipients,
  on_remove,
  on_input_change,
  on_select,
  on_blur,
  on_expand,
  placeholder,
  tab_stop,
}: {
  label: string;
  recipients: string[];
  input_value: string;
  is_expanded: boolean;
  contact_avatar_map: Map<string, string>;
  contacts: DecryptedContact[];
  recent_recipients: DecryptedRecentRecipient[];
  on_remove: (email: string) => void;
  on_input_change: (value: string) => void;
  on_select: (email: string) => void;
  on_blur: () => void;
  on_expand: () => void;
  placeholder?: string;
  tab_stop?: string;
}) {
  const { t } = use_i18n();
  const input_wrap_ref = useRef<HTMLDivElement>(null);
  const focus_pending_ref = useRef(false);

  const expand_and_focus = () => {
    focus_pending_ref.current = true;
    on_expand();
  };

  useEffect(() => {
    if (!is_expanded || !focus_pending_ref.current) return;
    focus_pending_ref.current = false;
    input_wrap_ref.current?.querySelector("input")?.focus();
  }, [is_expanded]);

  return (
    <div className="flex items-center gap-2">
      <span className="text-[13px] leading-none text-[var(--text-muted)]">
        {label}:
      </span>
      {recipients.length <= 1 || is_expanded ? (
        <div
          className={`flex min-w-0 flex-1 items-center gap-1 ${is_expanded && recipients.length > 1 ? "flex-wrap" : "overflow-hidden"}`}
        >
          {recipients.map((email) => (
            <span
              key={email}
              className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-tertiary)] ps-0.5 pe-2 py-0.5 text-[13px] text-[var(--text-primary)]"
            >
              <ProfileAvatar
                use_domain_logo
                email={email}
                image_url={contact_avatar_map.get(email.toLowerCase())}
                name=""
                size="xs"
              />
              <span className="max-w-[140px] truncate">{email}</span>
              <button
                aria-label={t("common.remove")}
                className="-me-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--text-muted)] active:bg-[var(--bg-secondary)]"
                type="button"
                onClick={() => on_remove(email)}
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
            </span>
          ))}
          <div
            ref={input_wrap_ref}
            className="min-w-[40px] flex-1"
            onBlur={on_blur}
          >
            <EmailAutocomplete
              contacts={contacts}
              existing_emails={recipients}
              on_change={on_input_change}
              on_select={on_select}
              placeholder={recipients.length === 0 ? placeholder || "" : ""}
              recent_recipients={recent_recipients}
              tab_stop={tab_stop}
              value={input_value}
            />
          </div>
        </div>
      ) : (
        <button
          className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden cursor-pointer text-start"
          data-compose-tab={tab_stop}
          type="button"
          onClick={expand_and_focus}
          onFocus={expand_and_focus}
        >
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-tertiary)] ps-0.5 pe-2 py-0.5 text-[13px] text-[var(--text-primary)]">
            <ProfileAvatar
              use_domain_logo
              email={recipients[0]}
              image_url={contact_avatar_map.get(recipients[0].toLowerCase())}
              name=""
              size="xs"
            />
            <span className="max-w-[140px] truncate">{recipients[0]}</span>
          </span>
          <span className="shrink-0 text-[13px] font-medium text-[var(--accent-color,#3b82f6)]">
            {t("common.n_more", { count: recipients.length - 1 })}
          </span>
        </button>
      )}
    </div>
  );
}
