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
import type { UseComposeReturn } from "@/components/compose/use_compose";

import { QuoteCheckRow } from "@/components/compose/quote_check_row";
import { use_i18n } from "@/lib/i18n/context";

interface ComposeQuoteCheckProps {
  compose: Pick<
    UseComposeReturn,
    | "quote_needs_confirmation"
    | "confirm_quote"
    | "lacks_quote"
    | "add_missing_quote"
  >;
}

export function ComposeQuoteCheck({ compose }: ComposeQuoteCheckProps) {
  const { t } = use_i18n();

  if (compose.lacks_quote) {
    return (
      <QuoteCheckRow
        action={t("mail.include_quoted_text")}
        message={t("mail.reply_without_quote")}
        on_action={() => void compose.add_missing_quote()}
      />
    );
  }

  if (!compose.quote_needs_confirmation) return null;

  return (
    <QuoteCheckRow
      action={t("mail.confirm_quote_recipients")}
      message={t("mail.quote_check_recipients")}
      on_action={compose.confirm_quote}
    />
  );
}
