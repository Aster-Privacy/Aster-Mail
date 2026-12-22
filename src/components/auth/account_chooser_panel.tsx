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
import type { StoredAccount } from "@/services/account_manager";

import { PlusIcon } from "@heroicons/react/24/outline";

import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { ScrollablePage } from "@/components/common/scrollable_page";
import { use_i18n } from "@/lib/i18n/context";

interface AccountChooserPanelProps {
  accounts: StoredAccount[];
  body: string;
  on_choose: (account: StoredAccount) => void;
  on_add: () => void;
}

export function AccountChooserPanel({
  accounts,
  body,
  on_choose,
  on_add,
}: AccountChooserPanelProps): JSX.Element {
  const { t } = use_i18n();

  return (
    <ScrollablePage
      as="main"
      class_name="bg-[var(--bg-primary)]"
      inner_class_name="px-4 py-10"
    >
      <section className="w-full max-w-[420px]">
        <h1 className="text-[20px] font-semibold text-[var(--text-primary)]">
          {t("auth.account_chooser_title")}
        </h1>
        <p className="mt-2 text-[14px] text-[var(--text-secondary)]">{body}</p>
        <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]">
          {accounts.map((account) => {
            const name =
              account.user.display_name ||
              account.user.username ||
              account.user.email.split("@")[0];

            return (
              <button
                key={account.id}
                className="flex w-full items-center gap-3 border-b border-[var(--border-primary)] px-4 py-3 text-start hover:bg-[var(--bg-tertiary)]"
                data-testid="account_chooser_option"
                type="button"
                onClick={() => on_choose(account)}
              >
                <ProfileAvatar
                  email={account.user.email}
                  image_url={account.user.profile_picture}
                  name={name}
                  profile_color={account.user.profile_color}
                  size="sm"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-medium text-[var(--text-primary)]">
                    {name}
                  </span>
                  <span className="block truncate text-[12px] text-[var(--text-muted)]">
                    {account.user.email}
                  </span>
                </span>
              </button>
            );
          })}
          <button
            className="flex w-full items-center gap-3 px-4 py-3 text-start hover:bg-[var(--bg-tertiary)]"
            data-testid="account_chooser_add"
            type="button"
            onClick={on_add}
          >
            <PlusIcon className="h-5 w-5 text-[var(--text-muted)]" />
            <span className="flex-1 text-[14px] text-[var(--text-primary)]">
              {t("auth.add_another_account")}
            </span>
          </button>
        </div>
      </section>
    </ScrollablePage>
  );
}
