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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";

import { evaluate_sender_trust } from "@/lib/sender_trust";
import { en } from "@/lib/i18n/translations/en";

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_exact_datetime: () => "Today" }),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string) => {
      const [group, name] = key.split(".");

      return (
        (en as unknown as Record<string, Record<string, string>>)[group]?.[
          name
        ] ?? key
      );
    },
    language: "en",
  }),
}));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({ get_tag_by_token: () => undefined }),
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/services/crypto/ratchet_verification_status", async (original) => ({
  ...(await original<object>()),
  is_repeated_delivery: () => true,
}));

const { PopupEmailHeader } = await import("./popup/popup_email_header");
const { EmailAuthCheckPill } = await import("./message_details_sections");
const { SenderTrustBanner } = await import("./banners/sender_trust_banner");
const { RepeatedDeliveryNotice } =
  await import("./banners/repeated_delivery_notice");
const { SpamReasonsBanner } = await import("./banners/spam_reasons_banner");
const { SendFailureBanner } = await import("./banners/send_failure_banner");
const { ReplyFromMismatchBanner } =
  await import("@/components/modals/reply/reply_from_mismatch_banner");
const { RecordStatusChip } =
  await import("@/components/settings/aliases/record_status_chip");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("ResizeObserver", ResizeObserverStub);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

async function render(element: ReactElement) {
  await act(async () => root.render(element));
}

async function wait(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

function bordered(): string[] {
  return Array.from(container.querySelectorAll("*"))
    .filter(
      (node) =>
        Array.from(node.classList).some((name) => /^border(-|$)/.test(name)) ||
        !!(node as HTMLElement).style?.borderColor,
    )
    .map((node) => node.outerHTML.slice(0, 120));
}

function tip_text(): string | undefined {
  return document.querySelector(".aster_tip_portal")?.textContent ?? undefined;
}

function header(value?: string) {
  return (
    <PopupEmailHeader
      email={
        {
          id: "1",
          subject: "You won",
          sender: "Prize desk",
          sender_email: "prizes@example.com",
          to: [],
          cc: [],
          timestamp: "2026-10-01T09:16:00Z",
          raw_headers: value ? [{ name: "X-Aster-Spam", value }] : [],
        } as never
      }
      is_fullscreen={false}
      is_hint_visible={() => true}
      label_tokens={[]}
      mail_item={{ id: "1", is_spam: true } as never}
      on_close={() => {}}
      t={((key: string) => (key === "mail.spam_label" ? "Spam" : key)) as never}
      thread_messages={[]}
      timestamp_date={{ current: null }}
    />
  );
}

function spam_tag(): HTMLElement {
  return Array.from(container.querySelectorAll<HTMLElement>("span")).find(
    (node) =>
      node.textContent === "Spam" && node.parentElement?.querySelector("h1"),
  )!;
}

const CAUTION =
  "Don't open links or attachments, or share personal details, unless you trust the sender.";

describe("sender check chips", () => {
  it.each(["pass", "fail", "none", "missing", "other"] as const)(
    "fills the %s chip like the domain setup chips",
    async (status) => {
      await render(
        <>
          <EmailAuthCheckPill
            result={{ check: "spf", status, value: "TEMPERROR" }}
          />
          <RecordStatusChip
            about="common.dns_status_verified_note"
            label="SPF"
            status="verified"
          />
        </>,
      );
      const [chip, domain_chip] = Array.from(
        container.querySelectorAll("button"),
      );

      expect(bordered()).toEqual([]);
      for (const name of domain_chip.classList) {
        expect(chip.classList.contains(name)).toBe(true);
      }
    },
  );
});

describe("Spam tag on an open message", () => {
  it("gives the reason and a caution on keyboard focus", async () => {
    await render(header("Yes; score=1; threshold=1; reason=rule"));
    const tag = spam_tag();

    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
      tag.focus();
    });
    await wait(50);

    expect(document.activeElement).toBe(tag);
    expect(tip_text()).toContain(
      `One of your rules or address settings sent this message to Spam. ${CAUTION}`,
    );
    expect(tip_text()).not.toMatch(/score|threshold/);
  });

  it("opens on tap and stays general without a known reason", async () => {
    await render(header());
    const tag = spam_tag();

    await act(async () => {
      const down = new MouseEvent("pointerdown", { bubbles: true });

      Object.defineProperty(down, "pointerType", { value: "touch" });
      tag.dispatchEvent(down);
      tag.dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
      tag.click();
    });
    await wait(50);

    expect(tip_text()).toContain(
      `This message is in your Spam folder. ${CAUTION}`,
    );
  });
});

describe("message alerts", () => {
  const warned = evaluate_sender_trust({
    spf_result: "pass",
    dkim_result: "pass",
    dmarc_result: "pass",
    sender_aligned: true,
    own_addresses: ["me@astermail.org"],
    contacts: [],
    name: "billing@bank.example",
    email: "x9@mailer.example",
    reply_to: "desk@elsewhere.example",
  });

  it.each([
    ["sender address", <SenderTrustBanner key="a" trust={warned} />],
    ["repeated delivery", <RepeatedDeliveryNotice key="b" message_id="m1" />],
    [
      "spam reasons",
      <SpamReasonsBanner
        key="d"
        signals={[{ name: "sender_marked_spam", score: 1, category: "user" }]}
      />,
    ],
    ["send failure", <SendFailureBanner key="e" send_status="failed" />],
    [
      "reply address",
      <ReplyFromMismatchBanner
        key="c"
        can_use_received
        visible
        on_dismiss={() => {}}
        on_use_received={() => {}}
        received="a@example.com"
        selected="b@example.com"
      />,
    ],
  ])("shows the %s alert filled, without a border", async (_name, element) => {
    await render(element);

    expect(container.querySelector("svg")).not.toBeNull();
    expect(bordered()).toEqual([]);
  });
});
