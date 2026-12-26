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
import type { EditDraftData } from "@/components/compose/compose_shared";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { forward_source_to_load } from "@/components/compose/compose_draft_helpers";
import { show_toast } from "@/components/toast/simple_toast";
import { use_quote_consent } from "@/components/modals/hooks/use_quote_consent";
import { use_i18n } from "@/lib/i18n/context";
import {
  draft_has_quote,
  draft_quote_pieces,
  draft_still_quotes,
  quote_matches_source,
} from "@/lib/draft_quote_text";
import { ignore_error } from "@/lib/ignore_error";
import { reply_includes_quoted_by_default } from "@/lib/reply_defaults";
import { is_quote_basis_settled } from "@/services/quote_basis_store";

export type QuoteSendBlock = "loading" | "confirm";

interface UseComposeQuoteCheckOptions {
  edit_draft?: EditDraftData | null;
  open_key: string;
  message: string;
  recipients: string[];
  own_addresses: string[];
  has_attachments: boolean;
  insert_quote: (html: string, source_id: string) => Promise<boolean>;
}

export function use_compose_quote_check({
  edit_draft,
  open_key,
  message,
  recipients,
  own_addresses,
  has_attachments,
  insert_quote,
}: UseComposeQuoteCheckOptions) {
  const { t } = use_i18n();
  const source_id =
    edit_draft?.reply_to_id || edit_draft?.forward_from_id || undefined;
  const session_id = edit_draft
    ? [
        open_key,
        edit_draft.id,
        edit_draft.restore_key ?? "",
        edit_draft.updated_at,
      ].join("|")
    : "";
  const opened_message = edit_draft?.message ?? "";
  const names_original =
    !!source_id ||
    edit_draft?.draft_type === "reply" ||
    edit_draft?.draft_type === "forward";
  const header_labels = useMemo(
    () => [
      t("common.from_label"),
      t("common.date_label"),
      t("common.subject_label"),
    ],
    [t],
  );
  const [added_quote, set_added_quote] = useState({ session_id: "", html: "" });
  const added_html =
    added_quote.session_id === session_id ? added_quote.html : "";
  const opened_pieces = useMemo(
    () =>
      [opened_message, added_html].flatMap((html) =>
        html ? draft_quote_pieces(html, header_labels, names_original) : [],
      ),
    [opened_message, added_html, header_labels, names_original],
  );
  const opened_with_quote = opened_pieces.length > 0;
  const opened_with_files =
    edit_draft?.draft_type === "forward" &&
    !!edit_draft.forward_from_id &&
    ((edit_draft.attachments?.length ?? 0) > 0 ||
      !!forward_source_to_load(edit_draft));
  const opened_with_original = opened_with_quote || opened_with_files;
  const { is_restricted, may_send, confirm_for } = use_quote_consent({
    is_open: !!edit_draft,
    source_id,
    own_addresses,
    session_id,
  });
  const needs_source_check =
    !!edit_draft?.reply_to_id && draft_has_quote(opened_message, header_labels);
  const source_key = `${session_id}|${source_id ?? ""}`;
  const [resolved, set_resolved] = useState({ key: "", is_match: false });
  const is_resolved = resolved.key === source_key;
  const is_resolving =
    opened_with_original &&
    !!source_id &&
    !is_resolved &&
    (needs_source_check || !is_quote_basis_settled(source_id));
  const is_source_unclear =
    needs_source_check && is_resolved && !resolved.is_match;

  useEffect(() => {
    if (!is_resolving || !source_id) return;

    let cancelled = false;

    void import("@/services/stored_reply_quote")
      .then(async ({ load_stored_quote_source, is_header_of_source }) => {
        const source = await load_stored_quote_source(source_id);

        return (
          !!source &&
          quote_matches_source(
            opened_message,
            header_labels,
            source.html,
            (header) => is_header_of_source(header, source),
          )
        );
      })
      .catch((caught) => {
        ignore_error("components/compose/use_compose_quote_check:open", caught);

        return false;
      })
      .then((is_match) => {
        if (!cancelled) set_resolved({ key: source_key, is_match });
      });

    return () => {
      cancelled = true;
    };
  }, [is_resolving, source_id, source_key]);

  useEffect(() => {
    if (!edit_draft?.is_quote_choice_made) return;

    confirm_for([
      ...edit_draft.to_recipients,
      ...edit_draft.cc_recipients,
      ...edit_draft.bcc_recipients,
    ]);
  }, [session_id]);

  const holds_quote = useMemo(
    () =>
      (is_restricted || is_resolving || is_source_unclear) &&
      ((opened_with_files && has_attachments) ||
        (opened_with_quote && draft_still_quotes(message, opened_pieces))),
    [
      is_restricted,
      is_resolving,
      is_source_unclear,
      opened_with_files,
      has_attachments,
      opened_with_quote,
      message,
      opened_pieces,
    ],
  );

  const quote_send_block = useCallback((): QuoteSendBlock | null => {
    if (!holds_quote) return null;
    if (is_resolving) return "loading";

    return may_send(recipients, is_source_unclear) ? null : "confirm";
  }, [holds_quote, is_resolving, is_source_unclear, may_send, recipients]);

  const confirm_quote = useCallback(
    () => confirm_for(recipients),
    [confirm_for, recipients],
  );

  const lacks_quote = useMemo(
    () =>
      !!source_id &&
      edit_draft?.draft_type === "reply" &&
      !edit_draft.is_quote_choice_made &&
      !added_html &&
      reply_includes_quoted_by_default() &&
      !draft_has_quote(opened_message, header_labels),
    [source_id, edit_draft, added_html, opened_message, header_labels],
  );
  const live_session_ref = useRef(session_id);
  const is_adding_ref = useRef(false);
  const latest_ref = useRef({ confirm_for, insert_quote, recipients });

  live_session_ref.current = session_id;
  latest_ref.current = { confirm_for, insert_quote, recipients };

  useEffect(
    () => () => {
      live_session_ref.current = "";
    },
    [],
  );

  const add_missing_quote = useCallback(async () => {
    if (!source_id || is_adding_ref.current) return;
    is_adding_ref.current = true;

    const chosen_recipients = latest_ref.current.recipients;

    try {
      const { load_stored_reply_quote } = await import(
        "@/services/stored_reply_quote"
      );
      const html = await load_stored_reply_quote(source_id, t);

      if (live_session_ref.current !== session_id) return;

      const is_inserted =
        !!html && (await latest_ref.current.insert_quote(html, source_id));

      if (live_session_ref.current !== session_id) return;
      if (!html || !is_inserted) {
        show_toast(t("common.something_went_wrong"), "error");

        return;
      }

      set_added_quote({ session_id, html });
      latest_ref.current.confirm_for(chosen_recipients);
    } catch (caught) {
      ignore_error("components/compose/use_compose_quote_check:add", caught);
      if (live_session_ref.current === session_id) {
        show_toast(t("common.something_went_wrong"), "error");
      }
    } finally {
      is_adding_ref.current = false;
    }
  }, [source_id, session_id, t]);

  return {
    quote_send_block,
    quote_needs_confirmation:
      recipients.length > 0 && quote_send_block() === "confirm",
    confirm_quote,
    lacks_quote,
    add_missing_quote,
  };
}
