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
import type { SieveWarningCode } from "@/lib/sieve/types";
import type { TranslationKey } from "@/lib/i18n";
import type { DecryptedFolder } from "@/hooks/use_folders";
import type { UseRuleScriptReturn } from "@/hooks/use_rule_script";
import type { Rule } from "@/services/api/mail_rules";

import * as React from "react";
import {
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from "@heroicons/react/16/solid";
import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Switch,
} from "@aster/ui";

import {
  EXAMPLE_SCRIPT,
  compile_script,
  create_script_folders,
  describe_effects,
  describe_problem,
  rules_over_limit,
  script_matches_rules,
} from "@/components/mail_rules/sieve_script_model";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { download_text_file } from "@/components/settings/aliases/alias_export_utils";
import { show_toast } from "@/components/toast/simple_toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import {
  Modal,
  ModalBody,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { use_i18n } from "@/lib/i18n/context";
import { export_rules_as_sieve, type SieveExport } from "@/lib/sieve/exporter";
import { build_folder_directory } from "@/lib/sieve/folder_lookup";
import { SIEVE_LIMITS } from "@/lib/sieve/types";

const COMPILE_DELAY_MS = 500;
const SCRIPT_FILE_NAME = "aster-mail.sieve";
const RULES_FILE_NAME = "aster-mail-rules.sieve";
const SIEVE_MIME_TYPE = "application/sieve;charset=utf-8";

const WARNING_KEYS: Record<SieveWarningCode, TranslationKey> = {
  flag_after_delivery: "mail_rules.script_warning_late_flag",
  unreachable: "mail_rules.script_warning_unreachable",
  no_effect: "mail_rules.script_warning_no_effect",
};

const FILTER_NOTE_KEYS: TranslationKey[] = [
  "mail_rules.script_note_aster",
  "mail_rules.script_note_spam",
];

interface SieveScriptModalProps {
  api: UseRuleScriptReturn;
  script_rules: Rule[];
  other_rules: Rule[];
  rules_limit: number;
  folders: DecryptedFolder[];
  label_names: string[];
  folders_ready: boolean;
  create_folder: (
    name: string,
    parent_token?: string,
  ) => Promise<DecryptedFolder | null>;
  on_close: () => void;
}

function ScriptProblem({
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className="flex items-start gap-1.5 text-[12.5px] leading-5 text-rose-500"
    >
      <ExclamationTriangleIcon
        aria-hidden="true"
        className="mt-0.5 h-4 w-4 shrink-0"
      />
      <div className="min-w-0 break-words">{children}</div>
    </div>
  );
}

function ScriptNotes({ note_keys }: { note_keys: TranslationKey[] }) {
  const { t } = use_i18n();
  const title = t("mail_rules.script_notes_title");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          aria-label={title}
          className="-m-1 inline-flex shrink-0 rounded-full p-1 text-txt-muted transition-colors hover:text-txt-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          type="button"
        >
          <InformationCircleIcon aria-hidden="true" className="h-4 w-4" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label={title}
        className="aster_info_popover z-[200]"
        collisionPadding={12}
        data-testid="script_notes"
        sideOffset={6}
      >
        <p className="aster_info_popover_title">{title}</p>
        <div className="flex flex-col gap-2">
          {note_keys.map((key) => (
            <p key={key} className="aster_info_popover_body">
              {t(key)}
            </p>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

function to_lf(text: string): string {
  return text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

function to_crlf(text: string): string {
  return to_lf(text).replace(/\n/g, "\r\n");
}

export function SieveScriptModal({
  api,
  script_rules,
  other_rules,
  rules_limit,
  folders,
  label_names,
  folders_ready,
  create_folder,
  on_close,
}: SieveScriptModalProps) {
  const { t } = use_i18n();
  const script = api.state.status === "ready" ? api.state.script : null;
  const unreadable = script !== null && script.text === null;
  const [initial] = React.useState(() => ({
    source: script?.text?.source ?? "",
    enabled: script?.enabled ?? true,
  }));
  const [source, set_source] = React.useState(initial.source);
  const [checked_source, set_checked_source] = React.useState(initial.source);
  const [enabled, set_enabled] = React.useState(initial.enabled);
  const [busy, set_busy] = React.useState(false);
  const [failure, set_failure] = React.useState<string | null>(null);
  const [confirm, set_confirm] = React.useState<"discard" | "delete" | null>(
    null,
  );
  const [pending_import, set_pending_import] = React.useState<string | null>(
    null,
  );
  const [pending_export, set_pending_export] =
    React.useState<SieveExport | null>(null);
  const textarea_ref = React.useRef<HTMLTextAreaElement>(null);
  const file_ref = React.useRef<HTMLInputElement>(null);
  const field_id = React.useId();

  React.useEffect(() => {
    const timer = setTimeout(
      () => set_checked_source(source),
      COMPILE_DELAY_MS,
    );

    return () => clearTimeout(timer);
  }, [source]);

  const directory = React.useMemo(
    () => build_folder_directory(folders, label_names, t),
    [folders, label_names, t],
  );
  const compiled = React.useMemo(
    () => compile_script(checked_source, directory, t),
    [checked_source, directory, t],
  );
  const saved_folders = script?.text?.folders ?? {};
  const is_empty = source.trim().length === 0;
  const is_checked = checked_source === source;
  const is_changed = source !== initial.source || enabled !== initial.enabled;
  const is_valid = compiled.problems.length === 0;
  const is_out_of_date =
    script !== null &&
    !unreadable &&
    source === initial.source &&
    is_checked &&
    !script_matches_rules(compiled, script_rules);
  const over_limit = rules_over_limit(
    compiled.rules.length,
    script_rules.length,
    script_rules.length + other_rules.length,
    rules_limit,
  );
  const has_no_rules = is_valid && compiled.rules.length === 0;
  const can_save =
    folders_ready &&
    !busy &&
    !is_empty &&
    (is_changed || is_out_of_date) &&
    (!is_checked || (is_valid && !has_no_rules && !over_limit));

  const request_close = () => {
    if (busy) return;
    if (is_changed) {
      set_confirm("discard");

      return;
    }
    on_close();
  };

  const go_to_line = (line: number) => {
    const field = textarea_ref.current;

    if (!field) return;
    const lines = field.value.split("\n");
    const index = Math.min(Math.max(line, 1), lines.length) - 1;
    const start = lines
      .slice(0, index)
      .reduce((total, text) => total + text.length + 1, 0);
    const line_height =
      parseFloat(window.getComputedStyle(field).lineHeight) || 20;

    field.focus();
    field.setSelectionRange(start, start + lines[index].length);
    field.scrollTop = Math.max(0, index * line_height - field.clientHeight / 2);
    field.scrollLeft = 0;
  };

  const handle_save = async () => {
    set_failure(null);
    set_checked_source(source);
    let current = compile_script(source, directory, t);

    if (current.problems.length > 0) {
      const line = current.problems[0].line;

      if (line) go_to_line(line);

      return;
    }
    if (
      current.rules.length === 0 ||
      rules_over_limit(
        current.rules.length,
        script_rules.length,
        script_rules.length + other_rules.length,
        rules_limit,
      )
    ) {
      return;
    }
    set_busy(true);
    try {
      if (current.folders_to_create.length > 0) {
        const created = await create_script_folders(
          current.folders_to_create,
          folders,
          label_names,
          t,
          create_folder,
        );

        if (created.failed !== null) {
          set_failure(
            t("mail_rules.script_folder_failed", { name: created.failed }),
          );

          return;
        }
        current = compile_script(source, created.directory, t);
        if (
          current.problems.length > 0 ||
          current.folders_to_create.length > 0
        ) {
          set_failure(t("mail_rules.script_save_failed"));

          return;
        }
      }
      const outcome = await api.save(
        { source, folders: current.folders },
        enabled,
        current.rules,
      );

      switch (outcome) {
        case "saved":
          show_toast(t("mail_rules.script_saved"), "success");
          on_close();
          break;
        case "held":
          on_close();
          break;
        case "changed":
          set_failure(t("mail_rules.script_changed"));
          break;
        case "plan_limit":
          set_failure(t("mail_rules.rule_limit_body"));
          break;
        case "too_large":
          set_failure(t("mail_rules.script_problem_too_large"));
          break;
        case "too_many_saves":
          set_failure(t("mail_rules.script_too_many_saves"));
          break;
        default:
          set_failure(t("mail_rules.script_save_failed"));
      }
    } catch {
      set_failure(t("mail_rules.script_save_failed"));
    } finally {
      set_busy(false);
    }
  };

  const handle_delete = async () => {
    set_confirm(null);
    set_failure(null);
    set_busy(true);
    const outcome = await api.remove();

    set_busy(false);
    if (outcome === "saved" || outcome === "held") {
      if (outcome === "saved") {
        show_toast(t("mail_rules.script_deleted"), "success");
      }
      on_close();

      return;
    }
    set_failure(
      t(
        outcome === "changed"
          ? "mail_rules.script_changed"
          : "mail_rules.script_delete_failed",
      ),
    );
  };

  const apply_import = (text: string) => {
    set_pending_import(null);
    set_source(text);
    set_checked_source(text);
  };

  const handle_file = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    event.target.value = "";
    if (!file) return;
    set_failure(null);
    if (file.size > SIEVE_LIMITS.script_bytes) {
      set_failure(t("mail_rules.script_problem_too_large"));

      return;
    }
    try {
      const text = to_lf(
        new TextDecoder("utf-8", { fatal: true }).decode(
          await file.arrayBuffer(),
        ),
      );

      if (is_empty || text === source) apply_import(text);
      else set_pending_import(text);
    } catch {
      set_failure(t("mail_rules.script_import_failed"));
    }
  };

  const download_rules = (exported: SieveExport) => {
    set_pending_export(null);
    download_text_file(RULES_FILE_NAME, exported.source, SIEVE_MIME_TYPE);
  };

  const export_other_rules = () => {
    const exported = export_rules_as_sieve(other_rules, directory.export_name);

    if (exported.skipped.length === 0) download_rules(exported);
    else set_pending_export(exported);
  };

  const effects = is_valid ? describe_effects(compiled, directory, t) : [];

  return (
    <>
      <Modal
        is_open
        close_on_overlay={false}
        on_close={request_close}
        size="2xl"
      >
        <ModalHeader>
          <ModalTitle>{t("mail_rules.script_title")}</ModalTitle>
          <ModalDescription>{t("mail_rules.script_subtitle")}</ModalDescription>
        </ModalHeader>
        <ModalBody>
          <div className="flex flex-col gap-3">
            {unreadable && (
              <p className="text-[13px] text-txt-secondary" role="status">
                {t("mail_rules.script_unreadable")}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={file_ref}
                accept=".sieve,.siv,.txt,text/plain,application/sieve"
                aria-hidden="true"
                className="hidden"
                data-testid="script_file"
                tabIndex={-1}
                type="file"
                onChange={(event) => void handle_file(event)}
              />
              <Button
                className="disabled:opacity-50"
                disabled={busy}
                size="md"
                variant="secondary"
                onClick={() => file_ref.current?.click()}
              >
                <ArrowUpTrayIcon
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />
                {t("mail_rules.script_import")}
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    className="disabled:opacity-50"
                    disabled={
                      is_empty && (unreadable || other_rules.length === 0)
                    }
                    size="md"
                    variant="secondary"
                  >
                    <ArrowDownTrayIcon
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    />
                    {t("mail_rules.script_export")}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem
                    disabled={is_empty}
                    onClick={() =>
                      download_text_file(
                        SCRIPT_FILE_NAME,
                        to_crlf(source),
                        SIEVE_MIME_TYPE,
                      )
                    }
                  >
                    {t("mail_rules.script_export_this")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    disabled={other_rules.length === 0 || !folders_ready}
                    onClick={export_other_rules}
                  >
                    {t("mail_rules.script_export_rules")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <label className="ms-auto flex items-center gap-2 text-[13px] text-txt-primary">
                {t("mail_rules.script_turn_on")}
                <Switch
                  aria-label={t("mail_rules.script_turn_on")}
                  checked={enabled}
                  disabled={busy}
                  size="md"
                  onCheckedChange={set_enabled}
                />
              </label>
            </div>
            <div>
              <label className="sr-only" htmlFor={field_id}>
                {t("mail_rules.script_title")}
              </label>
              <textarea
                ref={textarea_ref}
                aria-describedby={`${field_id}_status`}
                aria-invalid={!is_valid && !is_empty}
                autoCapitalize="none"
                autoComplete="off"
                autoCorrect="off"
                className="aster_input w-full h-[220px] !font-mono text-[13px] leading-relaxed resize-none overflow-auto placeholder:whitespace-pre-wrap"
                data-testid="script_source"
                dir="ltr"
                id={field_id}
                placeholder={unreadable ? "" : EXAMPLE_SCRIPT}
                readOnly={busy}
                spellCheck={false}
                style={{ padding: "14px" }}
                value={source}
                wrap="off"
                onChange={(event) => {
                  set_source(event.target.value);
                  set_failure(null);
                }}
              />
            </div>
            {failure && <ScriptProblem role="alert">{failure}</ScriptProblem>}
            <div
              aria-live="polite"
              className="flex flex-col gap-3 text-[12.5px] leading-5 text-txt-secondary"
              id={`${field_id}_status`}
            >
              {!folders_ready && <p>{t("common.loading")}</p>}
              {folders_ready && !is_empty && !is_valid && (
                <ul
                  className="flex flex-col gap-1"
                  data-testid="script_problems"
                >
                  {compiled.problems.map((problem, index) => {
                    const { line, text } = describe_problem(
                      problem,
                      directory,
                      saved_folders,
                      t,
                    );

                    return (
                      <li key={`${problem.code}_${problem.line}_${index}`}>
                        <ScriptProblem>
                          {line === null ? (
                            text
                          ) : (
                            <button
                              className="max-w-full text-start break-words rounded-[var(--aster-radius-control)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,var(--color-blue-500))]"
                              type="button"
                              onClick={() => go_to_line(line)}
                            >
                              {t("mail_rules.script_line", {
                                line,
                                message: text,
                              })}
                            </button>
                          )}
                        </ScriptProblem>
                      </li>
                    );
                  })}
                </ul>
              )}
              {folders_ready && !is_empty && is_valid && (
                <div data-testid="script_effects">
                  {has_no_rules ? (
                    <p>{t("mail_rules.script_no_effect")}</p>
                  ) : (
                    <>
                      <p className="font-medium text-txt-primary">
                        {t("mail_rules.script_effects_title")}
                      </p>
                      <ul>
                        {effects.map((line) => (
                          <li key={line} className="break-words">
                            {line}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {!has_no_rules &&
                    compiled.warnings.map((warning) => (
                      <p key={`${warning.code}_${warning.line}`}>
                        {t("mail_rules.script_line", {
                          line: warning.line,
                          message: t(WARNING_KEYS[warning.code]),
                        })}
                      </p>
                    ))}
                </div>
              )}
              {over_limit && (
                <ScriptProblem>
                  {t("mail_rules.script_over_limit", {
                    needed: over_limit.needed,
                    available: over_limit.available,
                  })}
                </ScriptProblem>
              )}
              {folders_ready && is_out_of_date && is_valid && (
                <p>{t("mail_rules.script_out_of_date")}</p>
              )}
            </div>
            <div className="flex items-start gap-1.5 text-[12.5px] leading-5 text-txt-muted">
              <p className="min-w-0">{t("mail_rules.editor_server_notice")}</p>
              <span className="mt-0.5 inline-flex shrink-0">
                <ScriptNotes
                  note_keys={
                    other_rules.length > 0
                      ? [
                          ...FILTER_NOTE_KEYS,
                          "mail_rules.script_note_other_rules",
                        ]
                      : FILTER_NOTE_KEYS
                  }
                />
              </span>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center">
            {script && (
              <Button
                className="w-full sm:w-auto"
                disabled={busy}
                variant="depth_destructive"
                onClick={() => set_confirm("delete")}
              >
                {t("common.delete")}
              </Button>
            )}
            <div className="grid w-full grid-cols-2 gap-2 sm:ms-auto sm:flex sm:w-auto sm:items-center">
              <Button
                className="w-full sm:w-auto"
                disabled={busy}
                variant="outline"
                onClick={request_close}
              >
                {t("common.cancel")}
              </Button>
              <Button
                className="w-full sm:w-auto"
                disabled={!can_save}
                variant="depth"
                onClick={() => void handle_save()}
              >
                {t("common.save")}
              </Button>
            </div>
          </div>
        </ModalFooter>
      </Modal>

      <ConfirmationModal
        confirm_text={t("mail.discard")}
        is_open={confirm === "discard"}
        message={t("common.discard_changes_message")}
        on_cancel={() => set_confirm(null)}
        on_confirm={on_close}
        title={t("common.discard_changes_title")}
        variant="danger"
      />
      <ConfirmationModal
        confirm_text={t("common.delete")}
        is_open={confirm === "delete"}
        message={t("mail_rules.script_delete_message")}
        on_cancel={() => set_confirm(null)}
        on_confirm={() => void handle_delete()}
        title={t("mail_rules.script_delete_title")}
        variant="danger"
      />
      <ConfirmationModal
        confirm_text={t("mail_rules.script_replace_confirm")}
        is_open={pending_import !== null}
        message={t("mail_rules.script_replace_message")}
        on_cancel={() => set_pending_import(null)}
        on_confirm={() => {
          if (pending_import !== null) apply_import(pending_import);
        }}
        title={t("mail_rules.script_replace_title")}
        variant="danger"
      />
      <Modal
        is_open={pending_export !== null}
        on_close={() => set_pending_export(null)}
        size="md"
      >
        <ModalHeader>
          <ModalTitle>{t("mail_rules.script_skipped_title")}</ModalTitle>
          <ModalDescription>
            {t(
              pending_export?.exported_count
                ? "mail_rules.script_skipped_message"
                : "mail_rules.script_skipped_all",
            )}
          </ModalDescription>
        </ModalHeader>
        <ModalBody>
          <ul className="flex flex-col gap-1 text-[13px] leading-5 text-txt-secondary">
            {pending_export?.skipped.map(({ name, reason }, index) => (
              <li key={`${index}_${name}`} className="break-words">
                {t(
                  reason === "off"
                    ? "mail_rules.script_skipped_off"
                    : "mail_rules.script_skipped_unsupported",
                  { name },
                )}
              </li>
            ))}
          </ul>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => set_pending_export(null)}>
            {t("common.cancel")}
          </Button>
          {!!pending_export?.exported_count && (
            <Button
              variant="depth"
              onClick={() => download_rules(pending_export)}
            >
              {t("mail_rules.script_export")}
            </Button>
          )}
        </ModalFooter>
      </Modal>
    </>
  );
}
