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
import { AccountChooserPanel } from "@/components/auth/account_chooser_panel";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import {
  account_index_path,
  account_index_url,
  app_pathname,
  is_signed_in_entry_path,
} from "@/lib/account_index_url";
import { hard_redirect } from "@/lib/hard_redirect";

function account_destination(index: number): string {
  const path = app_pathname();

  if (!is_signed_in_entry_path(path)) return account_index_url(index);

  return `${account_index_path(index, path)}${window.location.search}${window.location.hash}`;
}

export function AccountChooser(): JSX.Element {
  const { t } = use_i18n();
  const { accounts } = use_auth();

  return (
    <AccountChooserPanel
      accounts={accounts}
      body={
        accounts.length > 0
          ? t("auth.account_chooser_body")
          : t("auth.account_chooser_empty")
      }
      on_add={() =>
        hard_redirect(account_index_path(accounts.length, "/sign-in"))
      }
      on_choose={(account) =>
        hard_redirect(account_destination(accounts.indexOf(account)))
      }
    />
  );
}
