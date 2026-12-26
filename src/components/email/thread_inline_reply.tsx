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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";
import type { InlineReplyComposerProps } from "@/components/email/inline_reply_composer";

import { InlineReplyComposer } from "@/components/email/inline_reply_composer";
import { build_reply_recipient_for_message } from "@/components/email/build_reply_recipient";
import { remember_inline_forward_from } from "@/components/email/delivery_reply_address";
import { use_delivered_to_address } from "@/components/email/delivered_to_address";
import { is_ratchet_undecryptable_message } from "@/components/email/ratchet_undecryptable";
import { SenderLogoBoundary } from "@/contexts/sender_logo_context";
import { use_auth_safe } from "@/contexts/auth_context";
import { catch_all_reply_address } from "@/services/catch_all_sender";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";
import { quotable_source } from "@/lib/html_text";

type ForwardedProps = Pick<
  InlineReplyComposerProps,
  | "existing_draft"
  | "inline_mode"
  | "is_external"
  | "on_close"
  | "on_draft_saved"
  | "on_set_inline_mode"
  | "original_rfc_message_id"
  | "reply_target_id"
  | "thread_token"
>;

interface ThreadInlineReplyProps extends ForwardedProps {
  message: DecryptedThreadMessage;
  omit_quote: boolean;
}

export function ThreadInlineReply({
  message,
  omit_quote,
  ...composer_props
}: ThreadInlineReplyProps): React.ReactElement {
  const auth = use_auth_safe();
  const { delivered_to_address } = use_delivered_to_address(message);
  const is_own_message = message.item_type === "sent";
  const { recipient_name, recipient_email } = build_reply_recipient_for_message(
    message,
    auth?.user?.email ? [auth.user.email] : undefined,
  );
  const original_cc =
    message.cc_recipients?.map((r) => r.email).filter(Boolean) ?? [];
  const original_to =
    message.to_recipients?.map((r) => r.email).filter(Boolean) ?? [];
  const reply_from_address = is_own_message
    ? message.sender_email
    : (delivered_to_address ??
      catch_all_reply_address(message.raw_headers, [
        ...original_to,
        ...original_cc,
      ]));

  if (composer_props.inline_mode === "forward") {
    remember_inline_forward_from(message, reply_from_address);
  }

  return (
    <SenderLogoBoundary allowed={sender_logo_auth_ok(message)}>
      <div
        className="overflow-hidden"
        role="presentation"
        onClick={(e) => e.stopPropagation()}
      >
        <InlineReplyComposer
          {...composer_props}
          original_body={
            omit_quote || is_ratchet_undecryptable_message(message)
              ? ""
              : quotable_source(message)
          }
          original_cc={original_cc}
          original_email_id={message.id}
          original_subject={message.subject}
          original_timestamp={message.timestamp}
          original_to={original_to}
          quote_sender_email={
            is_own_message ? undefined : message.display_sender_email
          }
          quote_sender_name={
            !is_own_message && message.display_sender_email
              ? message.display_sender_name || message.sender_name
              : undefined
          }
          recipient_email={recipient_email}
          recipient_name={recipient_name}
          reply_from_address={reply_from_address}
          sender_email={message.sender_email}
          sender_name={message.sender_name}
        />
      </div>
    </SenderLogoBoundary>
  );
}
