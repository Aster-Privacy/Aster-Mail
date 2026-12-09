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
const LOADER_ID = "initial-loader";
const ROOT_ID = "root";
const FALLBACK_ID = "initial-loader-fallback";
const FALLBACK_VISIBLE_CLASS = "visible";

export interface BootLoaderLabels {
  loading: string;
  stuck: string;
  reload: string;
  clear_cache: string;
}

function current_document(): Document | undefined {
  return typeof document === "undefined" ? undefined : document;
}

export function boot_root_has_content(
  doc: Document | undefined = current_document(),
): boolean {
  const root = doc?.getElementById(ROOT_ID);

  return !!root && root.childElementCount > 0;
}

export function reveal_boot_fallback(
  doc: Document | undefined = current_document(),
): boolean {
  if (!doc) return false;
  const fallback = doc.getElementById(FALLBACK_ID);

  if (!fallback || !doc.getElementById(LOADER_ID)) return false;
  fallback.classList.add(FALLBACK_VISIBLE_CLASS);

  return true;
}

export function when_boot_root_has_content(
  run: () => void,
  doc: Document | undefined = current_document(),
): () => void {
  if (!doc || boot_root_has_content(doc)) {
    run();

    return () => {};
  }

  const root = doc.getElementById(ROOT_ID);

  if (!root) {
    run();

    return () => {};
  }

  const observer = new MutationObserver(() => {
    if (!boot_root_has_content(doc)) return;
    observer.disconnect();
    run();
  });

  observer.observe(root, { childList: true });

  return () => observer.disconnect();
}

function set_text(doc: Document, id: string, text: string): void {
  const el = doc.getElementById(id);

  if (el && text) el.textContent = text;
}

export function localize_boot_loader(
  labels: BootLoaderLabels,
  doc: Document | undefined = current_document(),
): void {
  if (!doc) return;
  const label = doc.getElementById("initial-loader-text");
  const first = label?.firstChild;

  if (first && first.nodeType === Node.TEXT_NODE && labels.loading) {
    first.textContent = labels.loading;
  }

  set_text(doc, "initial-loader-fallback-text", labels.stuck);
  set_text(doc, "initial-loader-reload", labels.reload);
  set_text(doc, "initial-loader-hard-reset", labels.clear_cache);
}
