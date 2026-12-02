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
const NAMES_BY_LABEL: Record<string, string[]> = {
  inbox: [
    "boîte de réception",
    "boite de reception",
    "posteingang",
    "bandeja de entrada",
    "recibidos",
    "posta in arrivo",
    "caixa de entrada",
    "postvak in",
    "входящие",
    "inkorgen",
    "indbakke",
    "innboks",
    "saapuneet",
    "odebrane",
    "doručená pošta",
    "gelen kutusu",
    "受信トレイ",
    "收件箱",
    "收件匣",
    "받은편지함",
  ],
  sent: [
    "messages envoyés",
    "envoyés",
    "éléments envoyés",
    "gesendet",
    "gesendete elemente",
    "enviados",
    "mensajes enviados",
    "posta inviata",
    "inviati",
    "mensagens enviadas",
    "verzonden",
    "verzonden items",
    "отправленные",
    "skickat",
    "sendt",
    "lähetetyt",
    "wysłane",
    "odeslaná pošta",
    "gönderilmiş öğeler",
    "送信済みメール",
    "已发邮件",
    "已发送",
    "보낸편지함",
  ],
  drafts: [
    "brouillons",
    "entwürfe",
    "borradores",
    "bozze",
    "rascunhos",
    "concepten",
    "черновики",
    "utkast",
    "kladder",
    "luonnokset",
    "wersje robocze",
    "koncepty",
    "taslaklar",
    "下書き",
    "草稿",
    "임시보관함",
  ],
  trash: [
    "corbeille",
    "papierkorb",
    "papelera",
    "cestino",
    "lixeira",
    "prullenbak",
    "корзина",
    "papperskorgen",
    "papirkurv",
    "roskakori",
    "kosz",
    "koš",
    "çöp kutusu",
    "ゴミ箱",
    "已删除邮件",
    "垃圾桶",
    "휴지통",
  ],
  spam: [
    "courrier indésirable",
    "indésirables",
    "spam-ordner",
    "correo no deseado",
    "posta indesiderata",
    "lixo eletrônico",
    "e-mail indesejado",
    "ongewenste e-mail",
    "спам",
    "skräppost",
    "uønsket e-post",
    "roskaposti",
    "wiadomości-śmieci",
    "nevyžádaná pošta",
    "gereksiz",
    "迷惑メール",
    "垃圾邮件",
    "스팸함",
  ],
  starred: [
    "favoris",
    "suivis",
    "markiert",
    "mit stern",
    "destacados",
    "speciali",
    "com estrela",
    "met ster",
    "помеченные",
    "stjärnmärkta",
    "stjernemerket",
    "tähdellä merkityt",
    "oznaczone gwiazdką",
    "スター付き",
    "已加星标",
    "별표편지함",
  ],
  unread: [
    "non lu",
    "ungelesen",
    "no leído",
    "da leggere",
    "não lido",
    "ongelezen",
    "непрочитанные",
    "oläst",
    "ulest",
    "lukematon",
    "nieprzeczytane",
    "未読",
    "未读",
    "읽지 않음",
  ],
  opened: [
    "ouvert",
    "geöffnet",
    "abierto",
    "aperto",
    "aberto",
    "geopend",
    "открытые",
    "öppnad",
    "åpnet",
    "avattu",
    "otwarte",
    "開封済み",
    "已打开",
  ],
  archived: [
    "archivés",
    "archivé",
    "archiviert",
    "archivados",
    "archiviati",
    "arquivados",
    "gearchiveerd",
    "архивные",
    "arkiverade",
    "arkivert",
    "arkistoidut",
    "zarchiwizowane",
    "アーカイブ",
    "已存档",
  ],
};

function build_names(): Record<string, string> {
  const out: Record<string, string> = {};

  for (const [label, names] of Object.entries(NAMES_BY_LABEL)) {
    for (const name of names) out[name.normalize("NFC")] = label;
  }

  return out;
}

export const LOCALIZED_SYSTEM_LABELS: Record<string, string> = build_names();
