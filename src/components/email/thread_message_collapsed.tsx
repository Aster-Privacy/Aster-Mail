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

import type {
  ThreadMessageBlockProps,
  use_thread_message_block,
} from "./use_thread_message_block";

import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";
import { Tooltip } from "@aster/ui";

import { trust_source_for_display, is_aster_trusted_sender } from "@/lib/utils";
import { has_text_selection_within } from "@/lib/text_selection";
import { EmailTag } from "@/components/ui/email_tag";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { MessageDetailsModal } from "@/components/email/message_details_modal";
import { GhostMaskIcon } from "@/components/icons/alias_icons";
import { AliasDeliveryTag } from "@/components/email/alias_delivery_tag";
import { SenderIdentityMark } from "@/components/email/banners/sender_identity_notice";
import {
  MessageHeaderDate,
  message_date_details,
} from "@/components/email/message_header_date";
import {
  MESSAGE_HEADER_AVATAR_CLASS,
  MESSAGE_HEADER_NAME_CLASS,
  MESSAGE_HEADER_ROW_CLASS,
  MESSAGE_HEADER_SECOND_LINE_CLASS,
  MESSAGE_HEADER_TEXT_CLASS,
} from "@/components/email/thread_message_header_layout";

export function render_collapsed_thread_message(
  props: ThreadMessageBlockProps,
  state: ReturnType<typeof use_thread_message_block>,
): React.ReactElement {
  const {
    message,
    on_toggle,
    is_starred = false,
    is_read = true,
    size_bytes,
  } = props;
  const {
    t,
    show_details_modal,
    set_show_details_modal,
    collapsed_preview,
    is_ghost_sender,
    is_own_message,
    show_sender_name,
    show_sender_email,
    sender_trust,
    name,
    alias_delivery,
  } = state;
  const marks_hidden = sender_trust?.show_identity_marks === false;

  return (
    <div
      key="collapsed"
      className={`@container/msg-row group ${MESSAGE_HEADER_ROW_CLASS} pe-4 pb-3.5 cursor-pointer select-none transition-colors hover:bg-[var(--aster-island-hover)] focus-visible:bg-[var(--aster-island-hover)]`}
      data-ripple
      role="button"
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        if (has_text_selection_within(e.currentTarget)) return;
        on_toggle();
      }}
      onKeyDown={(e) => {
        if (e["key"] === "Enter" || e["key"] === " ") {
          e.preventDefault();
          e.stopPropagation();
          on_toggle();
        }
      }}
    >
      <ProfileAvatar
        use_domain_logo
        className={MESSAGE_HEADER_AVATAR_CLASS}
        email={show_sender_email}
        name={show_sender_name}
        plain={marks_hidden}
        sender_authenticated={
          !marks_hidden &&
          is_aster_trusted_sender(
            trust_source_for_display(message, show_sender_email),
          )
        }
        size="md"
      />
      <div className={MESSAGE_HEADER_TEXT_CLASS}>
        <div className="flex items-center gap-2">
          <span
            data-selectable
            className={`min-w-0 truncate text-sm font-semibold text-txt-primary ${MESSAGE_HEADER_NAME_CLASS}`}
          >
            {name}
          </span>
          <SenderIdentityMark show_mismatch message={message} />
          {is_ghost_sender && (
            <Tooltip tip={t("common.ghost_mode_tooltip")}>
              <EmailTag
                className="flex-shrink-0"
                icon={<GhostMaskIcon className="w-full h-full" />}
                label={t("common.ghost_label")}
                muted={is_read}
                size="sm"
                variant="purple"
              />
            </Tooltip>
          )}
          {alias_delivery && <AliasDeliveryTag delivery={alias_delivery} />}
          <span className="ms-auto flex min-w-0 flex-shrink-0 items-center gap-1.5 ps-2">
            {is_starred && (
              <StarIconSolid
                aria-label={t("mail.starred")}
                className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400"
              />
            )}
            <MessageHeaderDate
              class_name="max-w-[45cqw]"
              {...message_date_details(
                message,
                is_own_message,
                show_sender_email,
              )}
              timestamp={message.timestamp}
            />
          </span>
        </div>
        <div className={MESSAGE_HEADER_SECOND_LINE_CLASS}>
          {collapsed_preview && (
            <p className="truncate text-[13px] text-txt-muted">
              {collapsed_preview}
            </p>
          )}
        </div>
      </div>

      <MessageDetailsModal
        is_open={show_details_modal}
        message={message}
        on_close={() => set_show_details_modal(false)}
        size_bytes={size_bytes}
      />
    </div>
  );
}
