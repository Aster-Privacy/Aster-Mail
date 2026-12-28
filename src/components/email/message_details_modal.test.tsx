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
import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const copy_text_or_throw = vi.fn((_text: string) => Promise.resolve());
const trigger_download = vi.fn((_blob: Blob, _name: string) => {});

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      params ? `${key}(${Object.values(params).join(",")})` : key,
    language: "en",
  }),
}));
vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_exact_datetime: () => "today" }),
}));
vi.mock("@/components/common/encryption_info_dropdown", () => ({
  EncryptionInfoDropdown: () => null,
}));
vi.mock("@/utils/copy_text", () => ({ copy_text_or_throw }));
vi.mock("@/utils/download_blob", () => ({ trigger_download }));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: () => {} }));

const { MessageDetailsModal } = await import("./message_details_modal");

const LOCALES = Object.entries(
  import.meta.glob<Record<string, Record<string, Record<string, string>>>>(
    ["../../lib/i18n/translations/*.ts", "!**/index.ts"],
    { eager: true },
  ),
).map(([file, table]) => [file, Object.values(table)[0]] as const);

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  document.body.innerHTML = "";
  copy_text_or_throw.mockClear();
  trigger_download.mockClear();
});

const LONG_RECEIVED =
  "from mail-out-7.shop.example (mail-out-7.shop.example [192.0.2.25])\r\n\tby mx.example.org with ESMTPS id 4AbCdEfGhIjKlMnOpQrStUvWxYz0123456789AbCdEfGhIjKlMnOpQrStUvWxYz for <alex@example.org>; Wed, 30 Sep 2026 09:21:04 +0000";

const HEADERS = [
  { name: "Return-Path", value: "<bounce@mail.shop.example>" },
  {
    name: "Authentication-Results",
    value: "stalwart.internal; dkim=fail (body hash did not verify)",
  },
  { name: "Received", value: LONG_RECEIVED },
  {
    name: "Authentication-Results",
    value: "mx.example.org; dkim=pass header.d=shop.example; spf=pass",
  },
  {
    name: "ARC-Seal",
    value: `i=1; a=rsa-sha256; cv=none; b=${"Q".repeat(400)}`,
  },
  { name: "DKIM-Signature", value: "v=1; d=shop.example; b=abc" },
  {
    name: "X-Evil",
    value: '<script>alert(1)</script><img src=x onerror="alert(2)">',
  },
  { name: "From", value: "Shop <news@shop.example>" },
];

function render(
  results: Record<string, string>,
  headers = HEADERS,
  on_close = () => {},
) {
  const container = document.createElement("div");

  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <MessageDetailsModal
        is_open
        message={
          {
            id: "m1",
            item_type: "received",
            sender_name: "Shop",
            sender_email: "news@shop.example",
            subject: "Hi",
            body: "",
            timestamp: "2026-09-30T09:21:00Z",
            is_read: true,
            is_starred: false,
            is_deleted: false,
            is_external: true,
            raw_headers: headers,
            ...results,
          } as never
        }
        on_close={on_close}
      />,
    );
  });
}

const pills = () =>
  [...document.querySelectorAll<HTMLElement>("button[data-check]")].map(
    (pill) => [
      pill.dataset.check,
      pill.querySelector<HTMLElement>("[data-status]")?.dataset.status,
    ],
  );
const summary = () =>
  document.querySelector<HTMLElement>("[data-auth-summary]")?.dataset
    .authSummary;
const box = () =>
  document.querySelector<HTMLElement>('[data-testid="message-headers"]')!;
const raw = HEADERS.map((h) => `${h.name}: ${h.value}`).join("\n");

describe("MessageDetailsModal authentication", () => {
  it("shows a pill per check from the results recorded on arrival", () => {
    render({ spf_result: "pass", dkim_result: "pass", dmarc_result: "pass" });

    expect(pills()).toEqual([
      ["spf", "pass"],
      ["dkim", "pass"],
      ["dmarc", "pass"],
    ]);
    expect(summary()).toBe("authenticated");
    expect(document.body.textContent).toContain(
      "mail.email_auth_summary_authenticated(shop.example)",
    );
  });

  it("ignores Authentication-Results headers that disagree with the recorded results", () => {
    render({ spf_result: "pass", dkim_result: "pass", dmarc_result: "pass" });

    expect(pills().find(([check]) => check === "dkim")?.[1]).toBe("pass");
  });

  it("shows failures and the failed summary", () => {
    render({ spf_result: "fail", dkim_result: "none", dmarc_result: "fail" });

    expect(pills()).toEqual([
      ["spf", "fail"],
      ["dkim", "none"],
      ["dmarc", "fail"],
    ]);
    expect(summary()).toBe("failed");
  });

  it("follows the shared verdict rules for mixed results", () => {
    render({ spf_result: "fail", dkim_result: "pass", dmarc_result: "pass" });

    expect(summary()).toBe("authenticated");
  });

  it("shows the stored SPF result and a summary that does not claim SPF passed", () => {
    render({ spf_result: "none", dkim_result: "pass", dmarc_result: "pass" }, [
      {
        name: "Authentication-Results",
        value:
          "mx.example.org; spf=pass smtp.mailfrom=bounce@mail.shop.example; dkim=pass header.d=shop.example; dmarc=pass",
      },
      ...HEADERS,
    ]);

    expect(pills()).toEqual([
      ["spf", "none"],
      ["dkim", "pass"],
      ["dmarc", "pass"],
    ]);
    expect(summary()).toBe("authenticated");
    for (const [file, table] of LOCALES) {
      expect(table.mail.email_auth_summary_authenticated, file).not.toMatch(
        /SPF/,
      );
    }
  });

  it("never names a check in the summary unless its pill passed", () => {
    const values = ["pass", "fail", "none", "softfail", undefined];

    expect(LOCALES).toHaveLength(18);
    for (const spf of values) {
      for (const dkim of values) {
        for (const dmarc of values) {
          render(
            Object.fromEntries(
              Object.entries({
                spf_result: spf,
                dkim_result: dkim,
                dmarc_result: dmarc,
              }).filter(([, value]) => value !== undefined),
            ) as Record<string, string>,
          );
          const shown = pills();
          const key = document
            .querySelector<HTMLElement>("[data-auth-summary]")
            ?.textContent?.match(/^mail\.(\w+)/)?.[1];

          expect(key).toBeTruthy();
          for (const [file, table] of LOCALES) {
            const text = table.mail[key!];

            expect(text, `${file} ${key}`).toBeTruthy();
            for (const [check, status] of shown) {
              if (text.includes(check!.toUpperCase())) {
                expect(status, `${file} ${key} ${spf}/${dkim}/${dmarc}`).toBe(
                  "pass",
                );
              }
            }
          }
          act(() => root?.unmount());
          root = null;
          document.body.innerHTML = "";
        }
      }
    }
  });

  it("calls unusual results inconclusive", () => {
    render({
      spf_result: "softfail",
      dkim_result: "none",
      dmarc_result: "none",
    });

    expect(pills()[0]).toEqual(["spf", "other"]);
    expect(summary()).toBe("partial");
  });

  it("says when no results were recorded", () => {
    render({});

    expect(pills()).toEqual([]);
    expect(summary()).toBe("unavailable");
  });

  it("names the DKIM signer and the Return-Path domain", () => {
    render({ spf_result: "pass", dkim_result: "pass", dmarc_result: "pass" });

    expect(document.body.textContent).toContain("mail.signed_by_label");
    expect(document.body.textContent).toContain("mail.mailed_by_label");
    expect(document.body.textContent).toContain("mail.shop.example");
  });

  it("leaves out the Return-Path domain when SPF failed", () => {
    render({ spf_result: "fail", dkim_result: "pass", dmarc_result: "pass" });

    expect(document.body.textContent).not.toContain("mail.mailed_by_label");
  });

  it("explains a pill in a labelled popover", () => {
    render({ spf_result: "pass", dkim_result: "fail", dmarc_result: "pass" });
    const dkim = document.querySelector<HTMLButtonElement>(
      'button[data-check="dkim"]',
    )!;

    act(() => dkim.click());
    const dialogs =
      document.querySelectorAll<HTMLElement>("[aria-describedby]");
    const dialog = dialogs[dialogs.length - 1];
    const desc = document.getElementById(
      dialog.getAttribute("aria-describedby")!,
    );

    expect(desc?.textContent).toBe("mail.email_auth_dkim_fail");
  });
});

describe("MessageDetailsModal headers", () => {
  it("wraps long lines with a hanging indent instead of scrolling sideways", () => {
    render({});
    const el = box();

    expect(el.className).toContain("whitespace-pre-wrap");
    expect(el.className).toContain("[overflow-wrap:anywhere]");
    expect(el.className).toContain("overflow-x-hidden");
    expect(el.querySelector("[data-header-line]")?.className).toContain(
      "-indent-[2ch]",
    );
  });

  it("renders header values as text, never as HTML", () => {
    render({});

    expect(box().querySelector("script, img")).toBeNull();
    expect(box().textContent).toContain("<script>alert(1)</script>");
    act(() =>
      document
        .querySelectorAll<HTMLButtonElement>("button[aria-pressed]")[1]
        .click(),
    );
    expect(box().dataset.headersMode).toBe("raw");
    expect(box().querySelector("script, img")).toBeNull();
    expect(box().textContent).toBe(raw.replace(/\n/g, ""));
  });

  it("decodes encoded words in the formatted view only, as text", () => {
    const encoded = [
      {
        name: "Subject",
        value: "=?utf-8?Q?CAF=C3=89=20CONCERTS=202026=20|=20Spring=20season?=",
      },
      {
        name: "Reply-To",
        value: "=?utf-8?Q?Example_Tickets?= <reply@shop.example>",
      },
      {
        name: "X-Evil",
        value: "=?utf-8?Q?=3Cimg_src=3Dx_onerror=3Dalert(1)=3E?=",
      },
    ];

    render({}, encoded);

    const lines = [
      ...box().querySelectorAll<HTMLElement>("[data-header-line]"),
    ].map((line) => line.textContent);

    expect(lines).toEqual([
      "Subject: CAFÉ CONCERTS 2026 | Spring season",
      "Reply-To: Example Tickets <reply@shop.example>",
      "X-Evil: <img src=x onerror=alert(1)>",
    ]);
    expect(box().querySelector("img")).toBeNull();

    act(() =>
      document
        .querySelectorAll<HTMLButtonElement>("button[aria-pressed]")[1]
        .click(),
    );
    expect(box().textContent).toBe(
      encoded.map((h) => `${h.name}: ${h.value}`).join(""),
    );
  });

  it("copies and downloads the exact raw headers", async () => {
    render({});
    const buttons = [...document.querySelectorAll("button")];

    act(() =>
      buttons.find((b) => b.textContent === "mail.copy_headers")!.click(),
    );
    act(() =>
      buttons.find((b) => b.textContent === "mail.download_headers")!.click(),
    );

    expect(copy_text_or_throw).toHaveBeenCalledWith(raw);
    const blob = trigger_download.mock.calls[0][0];

    expect(await blob.text()).toBe(raw);
  });
});

describe("MessageDetailsModal results added before Aster", () => {
  const arrived = [
    { name: "X-Aster-Spam", value: "verdict=inbox; score=1.2" },
    {
      name: "Received",
      value:
        "from mail-out.shop.example\r\n\tby mx.astermail.org (Stalwart SMTP) with ESMTPS id 4AbCdE",
    },
    {
      name: "Authentication-Results",
      value: "mx.astermail.org; dkim=pass; spf=fail; dmarc=fail",
    },
    { name: "Return-Path", value: "<bounce@shop.example>" },
    { name: "X-Spam-Status", value: "Yes, score=9.1" },
    { name: "DKIM-Signature", value: "v=1; d=shop.example; b=abc" },
    {
      name: "Authentication-Results",
      value: "mx.astermail.org; dkim=pass; spf=pass; dmarc=pass",
    },
    {
      name: "Authentication-Results",
      value: "mx.microsoft.com 1; spf=pass smtp.mailfrom=shop.example",
    },
    { name: "From", value: "Shop <news@shop.example>" },
  ];
  const lines = () => [
    ...box().querySelectorAll<HTMLElement>("[data-header-line]"),
  ];
  const noted = () =>
    lines().map((line) => !!line.querySelector("[data-added-before-aster]"));
  const coloured = () =>
    lines().map((line) =>
      [...line.querySelectorAll<HTMLElement>("[data-result]")].map(
        (el) => el.dataset.result,
      ),
    );

  it("notes results a sender added and leaves them uncoloured", () => {
    render({}, arrived);

    expect(noted()).toEqual([
      false,
      false,
      false,
      false,
      false,
      false,
      true,
      true,
      false,
    ]);
    expect(coloured()).toEqual([
      [],
      [],
      ["pass", "fail", "fail"],
      [],
      [],
      [],
      [],
      [],
      [],
    ]);
    expect(lines()[6].textContent).toContain("mail.header_added_before_aster");
    expect(lines()[6].textContent).toContain(
      "mx.astermail.org; dkim=pass; spf=pass; dmarc=pass",
    );
  });

  it("notes every result when Aster's Received header is missing", () => {
    render({}, arrived.slice(2));

    expect(noted()).toEqual([true, false, true, false, true, true, false]);
    expect(coloured().flat()).toEqual([]);
  });

  it("leaves the raw view exactly as stored", () => {
    render({}, arrived);
    act(() =>
      document
        .querySelectorAll<HTMLButtonElement>("button[aria-pressed]")[1]
        .click(),
    );

    expect(box().querySelector("[data-added-before-aster]")).toBeNull();
    expect(box().textContent).toBe(
      arrived
        .map((h) => `${h.name}: ${h.value}`)
        .join("\n")
        .replace(/\n/g, ""),
    );
  });

  it("has the note in every language", () => {
    for (const [file, table] of LOCALES) {
      expect(table.mail?.header_added_before_aster, file).toBeTruthy();
    }
  });
});

describe("MessageDetailsModal layout", () => {
  const TALL = "[@media(min-height:800px)]:";
  const classes = (el: Element) => el.className.split(/\s+/);
  const scroll_classes = (el: Element) =>
    classes(el).filter((c) =>
      /(^|:)(overflow(-[xy])?-(auto|scroll)|max-h-)/.test(c),
    );

  it("scrolls only the headers list, which fills the space left in the modal", () => {
    render({ spf_result: "pass", dkim_result: "pass", dmarc_result: "pass" });
    const body = box().closest<HTMLElement>(".aster_modal_body")!;
    const section = document.querySelector<HTMLElement>(
      '[data-testid="message-headers-section"]',
    )!;

    expect(box().parentElement).toBe(section);
    expect(section.parentElement).toBe(body);
    expect(classes(body)).toEqual(
      expect.arrayContaining([`${TALL}flex`, `${TALL}flex-col`]),
    );
    expect(classes(section)).toEqual(
      expect.arrayContaining([
        `${TALL}flex`,
        `${TALL}flex-col`,
        `${TALL}flex-1`,
        `${TALL}min-h-0`,
      ]),
    );
    expect(classes(box())).toEqual(
      expect.arrayContaining([`${TALL}flex-1`, `${TALL}min-h-32`]),
    );
    expect(scroll_classes(box())).toEqual(["overflow-y-auto"]);
    expect(
      [body, ...body.querySelectorAll("*")]
        .filter((el) => el !== box())
        .flatMap(scroll_classes),
    ).toEqual([]);
  });
});

describe("MessageDetailsModal popovers", () => {
  const RESULTS = {
    spf_result: "pass",
    dkim_result: "pass",
    dmarc_result: "pass",
  };
  const pill = (check: string) =>
    document.querySelector<HTMLButtonElement>(`button[data-check="${check}"]`)!;
  const help = () =>
    box().querySelector<HTMLButtonElement>("button[aria-haspopup]")!;
  const open_cards = () =>
    document.querySelectorAll("[data-radix-popper-content-wrapper]").length;
  const settle = () =>
    act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  const hit_target = (el: HTMLElement) => {
    for (let node: HTMLElement | null = el; node; node = node.parentElement) {
      if (node.style.pointerEvents === "auto") return el;
      if (node.style.pointerEvents === "none") return document.documentElement;
    }

    return el;
  };
  const press = async (el: HTMLElement) => {
    const target = hit_target(el);
    const init = { bubbles: true, cancelable: true, button: 0 };

    await act(async () => {
      target.dispatchEvent(
        new PointerEvent("pointerdown", { ...init, pointerType: "mouse" }),
      );
      target.dispatchEvent(new MouseEvent("mousedown", init));
      target.dispatchEvent(
        new PointerEvent("pointerup", { ...init, pointerType: "mouse" }),
      );
      target.dispatchEvent(new MouseEvent("mouseup", init));
      target.dispatchEvent(new MouseEvent("click", init));
      await Promise.resolve();
    });
  };
  const open = async (trigger: HTMLElement) => {
    await press(trigger);
    await settle();
    expect(open_cards()).toBe(1);
  };

  it("closes a pill's card on a press elsewhere in the modal", async () => {
    render(RESULTS);
    await open(pill("spf"));

    await press(document.querySelector<HTMLElement>("h4")!);

    expect(open_cards()).toBe(0);
  });

  it("closes a header help card on a press elsewhere in the modal", async () => {
    render(RESULTS);
    await open(help());

    await press(document.querySelector<HTMLElement>("h4")!);

    expect(open_cards()).toBe(0);
  });

  it("keeps a card open when pressing its contents", async () => {
    render(RESULTS);
    await open(pill("spf"));

    await press(
      document.querySelector<HTMLElement>(
        "[data-radix-popper-content-wrapper] p",
      )!,
    );

    expect(open_cards()).toBe(1);
    expect(pill("spf").getAttribute("aria-expanded")).toBe("true");
  });

  it("never leaves two cards open", async () => {
    render(RESULTS);
    await open(pill("spf"));

    await press(pill("dkim"));
    await settle();

    expect(pill("spf").getAttribute("aria-expanded")).toBe("false");
    expect(open_cards()).toBeLessThanOrEqual(1);
  });

  it("closes the card when its pill is pressed again", async () => {
    render(RESULTS);
    await open(pill("spf"));

    await press(pill("spf"));

    expect(open_cards()).toBe(0);
  });

  it("closes the card on Escape and keeps the modal open", async () => {
    const on_close = vi.fn();

    render(RESULTS, HEADERS, on_close);
    await open(pill("spf"));

    act(() => {
      (document.activeElement ?? document.body).dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });

    expect(open_cards()).toBe(0);
    expect(on_close).not.toHaveBeenCalled();
    expect(document.querySelector('[aria-modal="true"]')).not.toBeNull();
  });
});
