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
import type { LanguageCode } from "./engine_types";

import { beforeEach, describe, expect, it } from "vitest";

import {
  clear_detection_cache,
  decide_translation,
  detect_language,
  detect_translatable_language,
  MIN_DETECTION_CONFIDENCE,
  should_keep_translation,
  strip_for_detection,
} from "./language_detect";

const SAMPLES: ReadonlyArray<[string, string]> = [
  [
    "de",
    "Guten Tag, wir haben Ihre Bestellung erhalten und werden sie in den nächsten Tagen versenden. Bitte beachten Sie die beigefügte Rechnung.",
  ],
  [
    "fr",
    "Bonjour, nous avons bien reçu votre commande et nous vous remercions pour votre confiance. Vous trouverez la facture dans les pièces jointes.",
  ],
  [
    "es",
    "Hola, hemos recibido su pedido y le agradecemos su confianza. Puede consultar la factura que se adjunta con este mensaje para más detalles.",
  ],
  [
    "pt",
    "Olá, recebemos o seu pedido e agradecemos a sua confiança. Você pode consultar a fatura anexada a esta mensagem para obter mais detalhes.",
  ],
  [
    "it",
    "Buongiorno, abbiamo ricevuto il suo ordine e la ringraziamo per la fiducia. Nella fattura allegata a questo messaggio trova tutti i dettagli.",
  ],
  [
    "nl",
    "Goedendag, wij hebben uw bestelling ontvangen en danken u voor het vertrouwen. In de bijgevoegde factuur vindt u alle details van deze aankoop.",
  ],
  [
    "en",
    "Hello, we have received your order and we will ship it in the next few days. Please review the attached invoice for the full details of this purchase.",
  ],
  [
    "ru",
    "Здравствуйте, мы получили ваш заказ и отправим его в ближайшие дни. Пожалуйста, ознакомьтесь с приложенным счетом.",
  ],
  [
    "ar",
    "مرحبا، لقد تلقينا طلبك وسنقوم بشحنه في الأيام القليلة القادمة. يرجى الاطلاع على الفاتورة المرفقة بهذه الرسالة.",
  ],
  [
    "ja",
    "こんにちは、ご注文を承りました。数日以内に発送いたしますので、添付の請求書をご確認ください。よろしくお願いいたします。",
  ],
  [
    "ko",
    "안녕하세요, 주문이 접수되었습니다. 며칠 안에 발송할 예정이오니 첨부된 청구서를 확인해 주시기 바랍니다. 감사합니다.",
  ],
  [
    "zh",
    "您好，我们已收到您的订单，将在几天内发货。请查看随附的发票以了解详细信息，感谢您的支持。",
  ],
];

describe("detect_language", () => {
  beforeEach(() => {
    clear_detection_cache();
  });

  for (const [language, text] of SAMPLES) {
    it(`identifies ${language} with usable confidence`, () => {
      const result = detect_language(text);

      expect(result?.language).toBe(language);
      expect(result?.confidence).toBeGreaterThanOrEqual(
        MIN_DETECTION_CONFIDENCE,
      );
    });
  }

  it("returns nothing for text below the length gate", () => {
    expect(detect_language("Guten Tag")).toBeNull();
  });

  it("detects the primary language despite a trailing english footer", () => {
    const french =
      "Bonjour, decouvrez nos nouvelles offres pour cette semaine. Profitez de la livraison gratuite sur toutes vos commandes. Shop now. Best deals of the week. Merci de votre confiance et a bientot.";

    const result = detect_language(french);

    expect(result?.language).toBe("fr");
    expect(result?.confidence).toBeGreaterThanOrEqual(MIN_DETECTION_CONFIDENCE);
  });

  it("detects a foreign body interleaved with english calls to action", () => {
    const spanish =
      "Hola, tu pedido ha sido enviado y llegara pronto a tu casa. Gracias por tu compra con nosotros. Track your order here. Download our app today.";

    const result = detect_language(spanish);

    expect(result?.language).toBe("es");
    expect(result?.confidence).toBeGreaterThanOrEqual(MIN_DETECTION_CONFIDENCE);
  });

  it("stays below the gate for an even multilingual jumble", () => {
    const jumble = "und les der des die une das vous ein pour mit dans";

    expect(detect_language(jumble)?.confidence).toBeLessThan(
      MIN_DETECTION_CONFIDENCE,
    );
  });

  it("returns nothing when only urls and addresses remain", () => {
    const text =
      "https://example.com/a/b/c/d/e/f support@example.com https://example.org/x";

    expect(detect_language(text)).toBeNull();
  });

  it("strips quoted lines and signatures before detecting", () => {
    const stripped = strip_for_detection(
      "Bonjour tout le monde\n> ceci est une citation\n--\nma signature",
    );

    expect(stripped).not.toContain("citation");
    expect(stripped).not.toContain("signature");
  });
});

describe("detect_translatable_language", () => {
  beforeEach(() => {
    clear_detection_cache();
  });

  const german = SAMPLES[0][1];

  it("offers a language the reader has not accepted", () => {
    expect(detect_translatable_language("m1", german, ["en"])?.language).toBe(
      "de",
    );
  });

  it("stays silent for a language the reader already accepts", () => {
    expect(detect_translatable_language("m1", german, ["en", "de"])).toBeNull();
  });

  it("caches a negative result for the same message and accepted set", () => {
    expect(detect_translatable_language("m2", german, ["en", "de"])).toBeNull();
    expect(detect_translatable_language("m2", german, ["en", "de"])).toBeNull();
  });

  it("does not poison the cache when the first body is too short to judge", () => {
    expect(detect_translatable_language("m2b", "zu kurz", ["en"])).toBeNull();
    expect(detect_translatable_language("m2b", german, ["en"])?.language).toBe(
      "de",
    );
  });

  it("does not let a negative result leak across accepted sets", () => {
    expect(detect_translatable_language("m3", "zu kurz", ["en"])).toBeNull();
    expect(detect_translatable_language("m3", german, ["fr"])?.language).toBe(
      "de",
    );
  });

  it("stays silent when detection confidence is below the gate", () => {
    const ambiguous = "und les der des die une das vous ein pour mit dans";
    const raw = detect_language(ambiguous);

    expect(raw).not.toBeNull();
    expect(raw!.confidence).toBeLessThan(MIN_DETECTION_CONFIDENCE);
    expect(detect_translatable_language("m4", ambiguous, ["en"])).toBeNull();
  });
});

describe("decide_translation", () => {
  beforeEach(() => {
    clear_detection_cache();
  });

  const german = SAMPLES[0][1];
  const no_never: ReadonlySet<LanguageCode> = new Set();

  const base = {
    message_id: "d1",
    body_text: german,
    target: "en" as LanguageCode,
    configured_accepted: [] as LanguageCode[],
    never_languages: no_never,
  };

  it("offers in ask mode when only implicit browser languages would suppress it", () => {
    const decision = decide_translation({
      ...base,
      mode: "ask",
      translatable: true,
    });

    expect(decision).toEqual({ kind: "offer", language: "de" });
  });

  it("auto-translates in always mode for the same message", () => {
    const decision = decide_translation({
      ...base,
      mode: "always",
      translatable: true,
    });

    expect(decision).toEqual({ kind: "translate", language: "de" });
  });

  it("treats ask and always identically for what counts as translatable", () => {
    const ask = decide_translation({
      ...base,
      mode: "ask",
      translatable: true,
    });

    clear_detection_cache();

    const always = decide_translation({
      ...base,
      mode: "always",
      translatable: true,
    });

    expect(ask.kind).toBe("offer");
    expect(always.kind).toBe("translate");
    expect(ask.kind === "offer" ? ask.language : null).toBe(
      always.kind === "translate" ? always.language : "x",
    );
  });

  it("suppresses a read language in ask mode but still translates it in always mode", () => {
    const configured = ["de"] as LanguageCode[];

    expect(
      decide_translation({
        ...base,
        mode: "ask",
        translatable: true,
        configured_accepted: configured,
      }),
    ).toEqual({ kind: "idle" });

    clear_detection_cache();

    expect(
      decide_translation({
        ...base,
        mode: "always",
        translatable: true,
        configured_accepted: configured,
      }),
    ).toEqual({ kind: "translate", language: "de" });
  });

  it("keeps a read language untouched in always mode when it is also on the never list", () => {
    expect(
      decide_translation({
        ...base,
        mode: "always",
        translatable: true,
        configured_accepted: ["de"] as LanguageCode[],
        never_languages: new Set<LanguageCode>(["de"]),
      }),
    ).toEqual({ kind: "idle" });
  });

  it("never offers a language on the never list", () => {
    expect(
      decide_translation({
        ...base,
        mode: "ask",
        translatable: true,
        never_languages: new Set<LanguageCode>(["de"]),
      }),
    ).toEqual({ kind: "idle" });
  });

  it("stays idle when the mode is off or the message is not translatable", () => {
    expect(
      decide_translation({ ...base, mode: "off", translatable: true }),
    ).toEqual({ kind: "idle" });
    expect(
      decide_translation({ ...base, mode: "always", translatable: false }),
    ).toEqual({ kind: "idle" });
  });
});

describe("should_keep_translation", () => {
  const keep_base = {
    mode: "always" as const,
    translatable: true,
    source: "de" as LanguageCode,
    target: "en" as LanguageCode,
    configured_accepted: [] as LanguageCode[],
    never_languages: new Set<LanguageCode>(),
  };

  it("keeps an active translation while its preconditions still hold", () => {
    expect(should_keep_translation(keep_base)).toBe(true);
  });

  it("revokes when the mode flips to off", () => {
    expect(should_keep_translation({ ...keep_base, mode: "off" })).toBe(false);
  });

  it("revokes when the source language is added to the never list", () => {
    expect(
      should_keep_translation({
        ...keep_base,
        never_languages: new Set<LanguageCode>(["de"]),
      }),
    ).toBe(false);
  });

  it("keeps a read language translated in always mode", () => {
    expect(
      should_keep_translation({
        ...keep_base,
        configured_accepted: ["de"],
      }),
    ).toBe(true);
  });

  it("revokes a read language in ask mode", () => {
    expect(
      should_keep_translation({
        ...keep_base,
        mode: "ask",
        configured_accepted: ["de"],
      }),
    ).toBe(false);
  });

  it("revokes when the render is no longer translatable", () => {
    expect(should_keep_translation({ ...keep_base, translatable: false })).toBe(
      false,
    );
  });

  it("revokes when there is no detected source", () => {
    expect(should_keep_translation({ ...keep_base, source: null })).toBe(false);
  });
});

describe("single stopword false positives", () => {
  beforeEach(() => {
    clear_detection_cache();
  });

  it("does not call an English message Spanish because of a surname", () => {
    const text =
      "Hello,\nYES! It works without errors now, thanks a lot!\n\nBest regards,\nBruno Del Frate";

    expect(detect_language(text)).toBeNull();
  });

  it("does not call an English message Dutch because of a surname", () => {
    const text =
      "Hi there, quick update: the report is ready and I will send it over shortly.\n\nRegards,\nJan Van Dijk";

    expect(detect_language(text)?.language).not.toBe("nl");
  });

  it("does not call an English message Italian because of the word per", () => {
    const text =
      "Unfortunately, still same result.\nFile version 1.4.59 as per windows properties of downloaded file.\n\nSecured by Aster Mail";

    expect(detect_language(text)).toBeNull();
  });

  it("still detects a genuine Italian message", () => {
    const text =
      "Ciao, grazie per la risposta. Non sono riuscito a completare la procedura che mi hai indicato, quindi vorrei chiedere anche un altro chiarimento sulla configurazione del dominio.";

    expect(detect_language(text)?.language).toBe("it");
  });

  it("still detects a genuine Spanish message", () => {
    const text =
      "Hola, hemos recibido su pedido y le agradecemos su confianza. Puede consultar la factura adjunta para mas detalles.";

    expect(detect_language(text)?.language).toBe("es");
  });

  it("offers nothing for an English message signed with a foreign surname", () => {
    const decision = decide_translation({
      mode: "ask",
      translatable: true,
      message_id: "surname-only",
      body_text:
        "Hello,\nYES! It works without errors now, thanks a lot!\n\nBest regards,\nBruno Del Frate",
      target: "en",
      configured_accepted: [],
      never_languages: new Set<LanguageCode>(),
    });

    expect(decision.kind).toBe("idle");
  });
});

const PORTUGUESE_FIRST_MESSAGE =
  "Olá, bom dia. Não consigo aceder à minha conta desde ontem e gostaria de saber o que posso fazer para resolver este problema. Obrigada pela vossa ajuda.";

const PORTUGUESE_SECOND_MESSAGE =
  "Boa tarde. O único email onde me perseguem, neste momento é o institucional, ... Agradeço desde já o vosso esforço. Teresa Silva Teresa";

describe("portuguese messages in one thread", () => {
  beforeEach(() => {
    clear_detection_cache();
  });

  it("detects the reported european portuguese reply", () => {
    const result = detect_language(PORTUGUESE_SECOND_MESSAGE);

    expect(result?.language).toBe("pt");
    expect(result?.confidence).toBeGreaterThanOrEqual(MIN_DETECTION_CONFIDENCE);
  });

  it("detects a short courtesy reply", () => {
    expect(
      detect_language(
        "Boa tarde. Agradeço desde já o vosso esforço. Teresa Silva",
      )?.language,
    ).toBe("pt");
  });

  it("does not treat words shared by spanish and portuguese as spanish", () => {
    const text =
      "Boa tarde, escrevo desde casa porque o sistema não abre neste momento e já tentei várias vezes.";

    expect(detect_language(text)?.language).toBe("pt");
  });

  it("detects portuguese written mostly with nasal vowel endings", () => {
    const text =
      "As condições da promoção e a duração da campanha mudaram, e as instruções novas seguem em anexo para revisão.";

    expect(detect_language(text)?.language).toBe("pt");
  });

  it("detects spanish written mostly with words that use the letter ñ", () => {
    const text =
      "Mañana el señor Muñoz enviará el año fiscal al equipo de diseño, sin ningún cambio importante.";

    expect(detect_language(text)?.language).toBe("es");
  });

  it("translates both messages of the thread the same way", () => {
    const decide = (message_id: string, body_text: string) =>
      decide_translation({
        mode: "always",
        translatable: true,
        message_id,
        body_text,
        target: "en",
        configured_accepted: [],
        never_languages: new Set<LanguageCode>(),
      });

    expect(decide("thread-1", PORTUGUESE_FIRST_MESSAGE)).toEqual({
      kind: "translate",
      language: "pt",
    });
    expect(decide("thread-2", PORTUGUESE_SECOND_MESSAGE)).toEqual({
      kind: "translate",
      language: "pt",
    });
  });

  it("still leaves an english message signed with a portuguese name alone", () => {
    const text =
      "Hi there, thanks for the quick reply. The invoice is attached and I will call you tomorrow.\n\nBest regards,\nJoão Simões";

    expect(detect_language(text)?.language).toBe("en");
  });
});

const SPANISH_SHORT_REPLY =
  "Desde el navegador sí se ven y descifran bien, no entiendo qué puede estar ocurriendo.";

const SPANISH_SHORT_REPLY_WITH_FOOTER = `${SPANISH_SHORT_REPLY}\n\nAsegurado por Aster Mail`;

const SPANISH_LONG_REPLY =
  "Hola Fran,\n\nGracias por escribirnos y por los detalles. Hemos revisado tu cuenta y tus mensajes están completos y seguros. No se ha perdido nada, y por eso se abren bien desde el navegador.\n\nUn saludo,\nEl equipo de Aster";

describe("short spanish replies in one thread", () => {
  beforeEach(() => {
    clear_detection_cache();
  });

  const decide = (message_id: string, body_text: string) =>
    decide_translation({
      mode: "always",
      translatable: true,
      message_id,
      body_text,
      target: "en",
      configured_accepted: [],
      never_languages: new Set<LanguageCode>(),
    });

  it("detects the reported short reply", () => {
    const result = detect_language(SPANISH_SHORT_REPLY);

    expect(result?.language).toBe("es");
    expect(result?.confidence).toBeGreaterThanOrEqual(MIN_DETECTION_CONFIDENCE);
  });

  it("detects the reported short reply with its footer", () => {
    expect(detect_language(SPANISH_SHORT_REPLY_WITH_FOOTER)?.language).toBe(
      "es",
    );
  });

  it("translates every message of the reported thread", () => {
    expect(decide("fran-1", SPANISH_LONG_REPLY)).toEqual({
      kind: "translate",
      language: "es",
    });
    expect(decide("fran-2", SPANISH_SHORT_REPLY_WITH_FOOTER)).toEqual({
      kind: "translate",
      language: "es",
    });
    expect(decide("fran-3", SPANISH_LONG_REPLY)).toEqual({
      kind: "translate",
      language: "es",
    });
  });

  it("offers the short reply in ask mode", () => {
    expect(
      decide_translation({
        mode: "ask",
        translatable: true,
        message_id: "fran-ask",
        body_text: SPANISH_SHORT_REPLY_WITH_FOOTER,
        target: "en",
        configured_accepted: [],
        never_languages: new Set<LanguageCode>(),
      }),
    ).toEqual({ kind: "offer", language: "es" });
  });

  it("treats inverted question and exclamation marks as spanish", () => {
    const text =
      "¿Podrías revisar la configuración otra vez? ¡Funciona perfectamente en el móvil!";

    expect(detect_language(text)?.language).toBe("es");
  });

  it("does not remember an inconclusive result for the message", () => {
    const partial =
      "Navegador vemos descifran bien, entiendo ocurriendo Fran Castillo Madrid";

    expect(
      detect_translatable_language("fran-partial", partial, ["en"]),
    ).toBeNull();
    expect(
      detect_translatable_language(
        "fran-partial",
        SPANISH_SHORT_REPLY_WITH_FOOTER,
        ["en"],
      )?.language,
    ).toBe("es");
  });

  it("still leaves an english reply with the english footer alone", () => {
    const text =
      "It still does not open on my phone, but it works fine in the browser.\n\nSecured by Aster Mail";

    expect(decide("english-reply", text)).toEqual({ kind: "idle" });
  });

  it("does not call portuguese spanish because of the new words", () => {
    const text =
      "Olá, ainda não consigo abrir as mensagens no telemóvel, mas no navegador está tudo bem.";

    expect(detect_language(text)?.language).toBe("pt");
  });

  it("does not call italian or french text spanish", () => {
    expect(
      detect_language(
        "Ciao, il messaggio non si apre sul telefono ma nel browser funziona tutto bene.",
      )?.language,
    ).toBe("it");
    expect(
      detect_language(
        "Bonjour, je ne peux pas ouvrir le message sur mon téléphone mais tout va bien dans le navigateur.",
      )?.language,
    ).toBe("fr");
  });

  it("detects short german and dutch replies", () => {
    expect(
      detect_language(
        "Danke, ich kann die Nachricht jetzt im Browser lesen, aber noch nicht in der App.",
      )?.language,
    ).toBe("de");
    expect(
      detect_language(
        "Bedankt, ik kan het bericht nu wel lezen in de browser, maar nog niet op mijn telefoon.",
      )?.language,
    ).toBe("nl");
  });
});

const PARAGRAPHS = {
  en: "Hello everyone, the summer schedule for the community garden is ready and you can find it below. We have moved the watering hours to the evening because it is cooler, and we would like you to tell us if this works for you.",
  de: "Hallo zusammen, der Sommerplan für den Gemeinschaftsgarten ist fertig und Sie finden ihn unten. Wir haben die Zeiten zum Gießen auf den Abend verlegt, weil es dann kühler ist, und wir bitten Sie um eine kurze Antwort.",
  fr: "Bonjour à tous, le programme du jardin est prêt et vous pouvez le consulter dans le document joint. Nous avons déplacé les heures pour le soir, merci de nous dire si cette solution est bonne pour vous.",
  ja: "こんにちは。夏の予定表ができましたのでお知らせします。水やりの時間は夕方に変更しました。ご都合が悪い場合はご連絡ください。",
};

function offered(
  body_text: string,
  accepted: LanguageCode[] = ["en"],
  never: LanguageCode[] = [],
): LanguageCode | null {
  const decision = decide_translation({
    mode: "ask",
    translatable: true,
    message_id: body_text,
    body_text,
    target: accepted[0],
    configured_accepted: accepted,
    never_languages: new Set(never),
  });

  return decision.kind === "idle" ? null : decision.language;
}

describe("mixed language mail", () => {
  beforeEach(clear_detection_cache);

  it("leaves mail written only in an accepted language alone", () => {
    const accepted_mail: Array<[LanguageCode, string]> = [
      ["en", PARAGRAPHS.en],
      ["de", PARAGRAPHS.de],
      ["fr", PARAGRAPHS.fr],
      ["ja", `${PARAGRAPHS.ja}\n\n東京都千代田区丸の内一丁目九番一号`],
    ];

    for (const [language, text] of accepted_mail) {
      expect(offered(text, [language])).toBeNull();
      expect(offered(`${text}\n\n${text}`, [language])).toBeNull();
    }
  });

  it("offers mail written only in another language", () => {
    expect(offered(PARAGRAPHS.de)).toBe("de");
    expect(offered(PARAGRAPHS.fr)).toBe("fr");
    expect(offered(PARAGRAPHS.ja)).toBe("ja");
  });

  it.each(["de", "fr", "ja"] as const)(
    "offers %s in a half and half mail in either order",
    (language) => {
      expect(offered(`${PARAGRAPHS.en}\n\n${PARAGRAPHS[language]}`)).toBe(
        language,
      );
      expect(offered(`${PARAGRAPHS[language]}\n\n${PARAGRAPHS.en}`)).toBe(
        language,
      );
    },
  );

  it("offers a half and half mail that has no line breaks", () => {
    expect(offered(`${PARAGRAPHS.en} ${PARAGRAPHS.de}`)).toBe("de");
  });

  it("offers a foreign paragraph in a mostly english mail", () => {
    expect(
      offered(
        [PARAGRAPHS.en, PARAGRAPHS.en, PARAGRAPHS.de, PARAGRAPHS.en].join(
          "\n\n",
        ),
      ),
    ).toBe("de");
  });

  it("offers a long foreign section in a very long english mail", () => {
    expect(
      offered(
        [
          ...Array.from({ length: 12 }, () => PARAGRAPHS.en),
          ...Array.from({ length: 3 }, () => PARAGRAPHS.de),
        ].join("\n\n"),
      ),
    ).toBe("de");
  });

  it("offers the unread language when every other part is accepted", () => {
    expect(
      offered([PARAGRAPHS.en, PARAGRAPHS.de, PARAGRAPHS.fr].join("\n\n"), [
        "en",
        "de",
      ]),
    ).toBe("fr");
    expect(
      offered(`${PARAGRAPHS.en}\n\n${PARAGRAPHS.de}`, ["en", "de"]),
    ).toBeNull();
  });

  it("skips never translated languages and offers the other one", () => {
    expect(
      offered(`${PARAGRAPHS.en}\n\n${PARAGRAPHS.de}`, ["en"], ["de"]),
    ).toBeNull();
    expect(
      offered(
        [PARAGRAPHS.de, PARAGRAPHS.de, PARAGRAPHS.fr].join("\n\n"),
        ["en"],
        ["de"],
      ),
    ).toBe("fr");
  });

  it("leaves an english mail with a short foreign quote alone", () => {
    expect(
      offered(
        `${PARAGRAPHS.en}\n\nAs my neighbor says, "Der frühe Vogel fängt den Wurm, und das ist auch gut."\n\n${PARAGRAPHS.en}`,
      ),
    ).toBeNull();
    expect(
      offered(
        `${PARAGRAPHS.en}\n\nThe sign said 本日は休業です.\n\n${PARAGRAPHS.en}`,
      ),
    ).toBeNull();
  });

  it("does not guess on a very short mail in a shared script", () => {
    expect(offered("Danke, bis morgen.")).toBeNull();
    expect(offered("Thanks, see you.")).toBeNull();
    expect(offered("ok 好的")).toBeNull();
  });

  it("offers a short mail written in another script", () => {
    expect(offered("明日の会議は十時からです。")).toBe("ja");
  });

  it("does not guess on mail with little text", () => {
    expect(offered("")).toBeNull();
    expect(
      offered(
        "https://example.com/a\n\nOrder 48213\n\n12:30\n\n+49 30 1234567\n\nBerlin, Hamburg, München",
      ),
    ).toBeNull();
  });

  it("ignores foreign text inside quoted lines and signatures", () => {
    expect(
      offered(`${PARAGRAPHS.en}\n\n> ${PARAGRAPHS.de}\n-- \n${PARAGRAPHS.de}`),
    ).toBeNull();
  });

  it("does not take informal dutch or german for french", () => {
    expect(
      offered(
        "Hiermee ontgrendel je de map en verwijder je de extra beveiligingslaag. Je gegevens blijven versleuteld.",
        ["nl"],
      ),
    ).toBeNull();
    expect(
      offered(
        "Dein Konto hat keinen Rettungscode. Ohne ihn kommst du nicht mehr hinein, wenn du alle Geräte verlierst.",
        ["de"],
      ),
    ).toBeNull();
  });
});
