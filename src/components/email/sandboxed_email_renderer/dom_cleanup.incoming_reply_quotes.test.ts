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
import { describe, expect, it } from "vitest";

import {
  collapse_forwarded_content,
  collapse_quoted_replies,
  convert_plain_quotes,
  reveal_orphaned_hidden_quotes,
} from "./dom_cleanup";

import { sanitize_html } from "@/lib/html_sanitizer";
import { plain_text_to_html } from "@/lib/html_text";

type translate_fn = Parameters<typeof collapse_quoted_replies>[1];

const t = ((key: string) => key) as unknown as translate_fn;

const REPLY_TEXT = "Thanks, that works for me.";
const OUR_REPLY_TEXT = "Our earlier reply text.";
const ORIGINAL_TEXT = "Original question from Bob.";

const ASTER_SENT_REPLY = [
  `<div>${OUR_REPLY_TEXT}</div><br><br>`,
  '<div class="aster_quote">',
  '<div class="aster_quote_attr">On Mon, Dec 14, 2026 at 9:00 AM, Bob &lt;bob@example.com&gt; wrote:</div>',
  '<blockquote class="aster_quote_body" style="margin:0 0 0 0.8ex;border-left:1px solid #ccc;padding-left:1ex">',
  `<div>${ORIGINAL_TEXT}</div>`,
  "</blockquote></div>",
].join("");

const QUOTE_SCOPE =
  "blockquote, .aster_quote, .gmail_quote, .yahoo_quoted, .protonmail_quote, .moz-cite-prefix";

function render_like_viewer(raw_html: string): Document {
  const sanitized = sanitize_html(raw_html, {
    external_content_mode: "never",
    sandbox_mode: true,
  });
  const doc = document.implementation.createHTMLDocument("");

  doc.body.innerHTML = sanitized.html;
  collapse_forwarded_content(doc, t);
  collapse_quoted_replies(doc, t);
  convert_plain_quotes(doc);
  reveal_orphaned_hidden_quotes(doc);

  return doc;
}

function render_plain_like_viewer(text: string): Document {
  const doc = document.implementation.createHTMLDocument("");

  doc.body.innerHTML = plain_text_to_html(text);
  collapse_forwarded_content(doc, t);
  collapse_quoted_replies(doc, t);
  convert_plain_quotes(doc);
  reveal_orphaned_hidden_quotes(doc);

  return doc;
}

function visible_text(doc: Document): string {
  const clone = doc.body.cloneNode(true) as HTMLElement;

  clone
    .querySelectorAll(".aster-quoted-content, .aster-forwarded-content")
    .forEach((el) => el.remove());

  return (clone.textContent || "").replace(/\s+/g, " ").trim();
}

function expect_whole_thread_folded(doc: Document): void {
  const wrappers = doc.body.querySelectorAll("details.aster-quoted-wrapper");

  expect(wrappers.length).toBe(1);

  const wrapper = wrappers[0];

  expect(wrapper.parentElement?.closest(QUOTE_SCOPE)).toBeNull();
  expect(wrapper.hasAttribute("open")).toBe(false);

  const shown = visible_text(doc);

  expect(shown).toContain(REPLY_TEXT);
  expect(shown).not.toContain(OUR_REPLY_TEXT);
  expect(shown).not.toContain(ORIGINAL_TEXT);

  const folded = wrapper.textContent || "";

  expect(folded).toContain(OUR_REPLY_TEXT);
  expect(folded).toContain(ORIGINAL_TEXT);
}

describe("incoming replies that quote an Aster thread", () => {
  it("folds a reply quoted in a gmail_quote container", () => {
    const doc = render_like_viewer(
      [
        `<div dir="ltr">${REPLY_TEXT}</div><br>`,
        '<div class="gmail_quote gmail_quote_container">',
        '<div dir="ltr" class="gmail_attr">On Tue, Dec 15, 2026 at 10:00 AM Adam &lt;<a href="mailto:adam@astermail.org">adam@astermail.org</a>&gt; wrote:<br></div>',
        '<blockquote class="gmail_quote" style="margin:0px 0px 0px 0.8ex;border-left:1px solid rgb(204,204,204);padding-left:1ex">',
        ASTER_SENT_REPLY,
        "</blockquote></div>",
      ].join(""),
    );

    expect_whole_thread_folded(doc);
  });

  it("folds a reply with a cite blockquote and an attribution line inside it", () => {
    const doc = render_like_viewer(
      [
        `<div dir="ltr">${REPLY_TEXT}</div>`,
        '<div dir="ltr"><br><blockquote type="cite">On Dec 15, 2026, at 10:00, Adam &lt;adam@astermail.org&gt; wrote:<br><br></blockquote></div>',
        `<blockquote type="cite"><div dir="ltr">${ASTER_SENT_REPLY}</div></blockquote>`,
      ].join(""),
    );

    expect_whole_thread_folded(doc);
  });

  it("folds a reply under a From, Sent, To, Subject header block", () => {
    const doc = render_like_viewer(
      [
        '<div class="WordSection1">',
        `<p class="MsoNormal">${REPLY_TEXT}</p><p class="MsoNormal">&nbsp;</p>`,
        '<div><div style="border:none;border-top:solid #E1E1E1 1.0pt;padding:3.0pt 0in 0in 0in">',
        '<p class="MsoNormal"><b>From:</b> Adam &lt;adam@astermail.org&gt; <br><b>Sent:</b> Tuesday, December 15, 2026 10:00 AM<br><b>To:</b> Bob &lt;bob@example.com&gt;<br><b>Subject:</b> RE: Plans</p>',
        "</div></div>",
        '<p class="MsoNormal">&nbsp;</p>',
        `<div>${ASTER_SENT_REPLY}</div>`,
        "</div>",
      ].join(""),
    );

    expect_whole_thread_folded(doc);
  });

  it("folds a reply under a divRplyFwdMsg header after a rule", () => {
    const doc = render_like_viewer(
      [
        `<div dir="ltr"><div>${REPLY_TEXT}</div></div>`,
        '<div id="appendonsend"></div>',
        '<hr style="display:inline-block;width:98%" tabindex="-1">',
        '<div id="divRplyFwdMsg" dir="ltr"><font face="Calibri, sans-serif" style="font-size:11pt" color="#000000"><b>From:</b> Adam &lt;adam@astermail.org&gt;<br><b>Sent:</b> Tuesday, December 15, 2026 10:00 AM<br><b>To:</b> Bob &lt;bob@example.com&gt;<br><b>Subject:</b> Re: Plans</font><div>&nbsp;</div></div>',
        `<div>${ASTER_SENT_REPLY}</div>`,
      ].join(""),
    );

    expect_whole_thread_folded(doc);
  });

  it("folds a reply under a moz-cite-prefix attribution", () => {
    const doc = render_like_viewer(
      [
        `<p>${REPLY_TEXT}</p>`,
        '<div class="moz-cite-prefix">On 12/15/26 10:00 AM, Adam wrote:<br></div>',
        `<blockquote type="cite" cite="mid:abc@astermail.org">${ASTER_SENT_REPLY}</blockquote>`,
      ].join(""),
    );

    expect_whole_thread_folded(doc);
  });

  it("folds a reply quoted in a yahoo_quoted container", () => {
    const doc = render_like_viewer(
      [
        `<div>${REPLY_TEXT}</div>`,
        '<div id="yahoo_quoted_1234" class="yahoo_quoted"><div style="font-family:Helvetica, Arial, sans-serif;font-size:13px;color:#26282a;">',
        "<div>On Tuesday, December 15, 2026 at 10:00:00 AM EST, Adam &lt;adam@astermail.org&gt; wrote:</div>",
        "<div><br></div><div><br></div>",
        `<div>${ASTER_SENT_REPLY}</div>`,
        "</div></div>",
      ].join(""),
    );

    expect_whole_thread_folded(doc);
  });

  it("folds a reply whose quote sits inside extra wrapper divs", () => {
    const doc = render_like_viewer(
      [
        '<div><div style="font-family:Arial">',
        `<div>${REPLY_TEXT}</div>`,
        "<div><br></div>",
        "<div><div>On Tue, Dec 15, 2026 at 10:00 AM Adam &lt;adam@astermail.org&gt; wrote:</div>",
        `<blockquote style="margin:0 0 0 .8ex;border-left:1px #ccc solid;padding-left:1ex">${ASTER_SENT_REPLY}</blockquote>`,
        "</div></div></div>",
      ].join(""),
    );

    expect_whole_thread_folded(doc);
  });

  it("folds a protonmail_quote reply that carries the Aster quote", () => {
    const doc = render_like_viewer(
      [
        `<div>${REPLY_TEXT}</div><br>`,
        '<div class="protonmail_quote">On Tuesday, December 15th, 2026 at 10:00 AM, Adam &lt;adam@astermail.org&gt; wrote:<br>',
        `<blockquote class="protonmail_quote" type="cite">${ASTER_SENT_REPLY}</blockquote></div>`,
      ].join(""),
    );

    expect_whole_thread_folded(doc);
  });

  it("folds a plain-text reply with an attribution and quoted lines", () => {
    const doc = render_plain_like_viewer(
      [
        REPLY_TEXT,
        "",
        "On Tue, Dec 15, 2026 at 10:00 AM Adam <adam@astermail.org> wrote:",
        `> ${OUR_REPLY_TEXT}`,
        ">",
        "> On Mon, Dec 14, 2026 at 9:00 AM, Bob <bob@example.com> wrote:",
        `>> ${ORIGINAL_TEXT}`,
        "",
      ].join("\n"),
    );

    expect_whole_thread_folded(doc);
  });

  it("folds a plain-text reply under an Original Message header", () => {
    const doc = render_plain_like_viewer(
      [
        REPLY_TEXT,
        "",
        "-----Original Message-----",
        "From: Adam <adam@astermail.org>",
        "Sent: Tuesday, December 15, 2026 10:00 AM",
        "To: Bob <bob@example.com>",
        "Subject: RE: Plans",
        "",
        OUR_REPLY_TEXT,
        "",
        "On Mon, Dec 14, 2026 at 9:00 AM, Bob <bob@example.com> wrote:",
        `> ${ORIGINAL_TEXT}`,
      ].join("\n"),
    );

    expect_whole_thread_folded(doc);
  });

  it("keeps folding our own sent reply at the top level", () => {
    const doc = render_like_viewer(`<div>${REPLY_TEXT}</div>${ASTER_SENT_REPLY}`);
    const wrappers = doc.body.querySelectorAll("details.aster-quoted-wrapper");

    expect(wrappers.length).toBe(1);
    expect(visible_text(doc)).toContain(REPLY_TEXT);
    expect(visible_text(doc)).toContain(OUR_REPLY_TEXT);
    expect(visible_text(doc)).not.toContain(ORIGINAL_TEXT);
  });

  it("does not fold a message that only mentions header words", () => {
    const doc = render_like_viewer(
      [
        "<div>From: the planning team</div>",
        "<div>Subject: the offsite agenda is attached below.</div>",
        "<div>Bob wrote: the venue is booked.</div>",
        "<div>See you on Friday.</div>",
      ].join(""),
    );

    expect(doc.body.querySelector("details.aster-quoted-wrapper")).toBeNull();
    expect(visible_text(doc)).toContain("See you on Friday.");
  });
});
