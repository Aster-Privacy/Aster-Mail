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
import type { AliasDelivery } from "@/hooks/use_sidebar_aliases";

import { AliasAtIcon } from "@/components/icons/alias_icons";
import { email_tag_variants } from "@/components/ui/email_tag";
import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

interface AliasDeliveryTagProps {
  delivery: AliasDelivery;
  className?: string;
}

export function AliasDeliveryTag({
  delivery,
  className,
}: AliasDeliveryTagProps) {
  const { t } = use_i18n();
  const description = t("mail.received_via_alias", {
    address: delivery.address,
  });

  return (
    <span
      aria-label={description}
      className={cn(
        email_tag_variants({ variant: "blue" }),
        "mail_label_chip min-w-0 max-w-[10rem] flex-shrink",
        className,
      )}
      data-testid="alias-delivery-tag"
      role="img"
      title={description}
    >
      <AliasAtIcon className="flex-shrink-0" />
      <span className="min-w-0 truncate">{delivery.label}</span>
    </span>
  );
}
