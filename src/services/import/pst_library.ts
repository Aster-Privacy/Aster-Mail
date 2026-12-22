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
import { Buffer as RuntimeBuffer } from "buffer";

const MAX_READS_PER_STEP = 10_000_000;
const MAX_TABLE_ROWS = 5_000;
const MAX_FAILED_CHILDREN = 1_000;
const MAX_FOLDER_DEPTH = 64;
const MAX_EMBEDDED_DEPTH = 3;
const MAX_LISTED_ATTACHMENTS = 200;
const ROW_ID_PROPERTY = 0x67f2;
const ATTACHMENT_DATA_PROPERTY = 0x3701;
const BINARY_VALUE = 0x0102;
const METHOD_BY_VALUE = 1;
const METHOD_EMBEDDED = 5;
const COMPRESSED_FILE_TYPE = 36;
const FOLDER_NODE_TYPE = 0x02;

interface LongValue {
  toNumber(): number;
}

interface NodeStream {
  pstFile: { pstFileType: number; byte_length?: number };
  length: LongValue;
  seek(position: LongValue): void;
  read(target?: Uint8Array): number;
  readFromOffset(target: Uint8Array, offset: number, length: number): number;
  readCompletely(target: Uint8Array): void;
}

interface DescriptorItem {
  subNodeOffsetIndexIdentifier: number;
}

type DescriptorMap = Map<number, DescriptorItem>;

interface TableItem {
  data?: Uint8Array;
  entryValueReference: number;
  entryValueType: number;
  isExternalValueReference: boolean;
}

export interface PstAttachmentNode {
  filename?: string;
  longFilename?: string;
  displayName?: string;
  mimeTag?: string;
  contentId?: string;
  size?: number;
  attachMethod?: number;
  fileInputStream?: NodeStream | null;
  pstTableItems?: Map<number, TableItem>;
  localDescriptorItems?: DescriptorMap;
}

export interface PstMessageNode {
  messageClass?: string;
  descriptorNodeId?: LongValue;
  internetMessageId?: string;
  senderEmailAddress?: string;
  senderName?: string;
  displayTo?: string;
  displayCC?: string;
  displayBCC?: string;
  subject?: string;
  clientSubmitTime?: Date | null;
  messageDeliveryTime?: Date | null;
  bodyHTML?: string;
  body?: string;
  numberOfAttachments?: number;
  getAttachment?(index: number): PstAttachmentNode;
}

interface PstFolderNode {
  displayName?: string;
  contentCount: number;
  hasSubfolders: boolean;
  descriptorNodeId?: LongValue;
  emailCount?: number;
  subFolderCount?: number;
  currentEmailIndex?: number;
  subfoldersTable?: { getItems(): Map<number, TableItem>[] } | null;
  getNextChild(): PstMessageNode | null;
  moveChildCursorTo?(index: number): void;
}

interface PstFileNode {
  pstFileType: number;
  getRootFolder(): PstFolderNode;
  getPSTDescriptorItems(id: LongValue): DescriptorMap;
  readSync(target: Uint8Array, length: number, position: number): number;
}

interface PstLibrary {
  PSTFile: new (bytes: Uint8Array) => PstFileNode;
  PSTNodeInputStream: {
    new (file: PstFileNode, item: DescriptorItem): NodeStream;
    prototype: NodeStream & { detectZlib(): void };
  };
  PSTTableBC: new (stream: NodeStream) => unknown;
  PSTUtil: {
    convertLittleEndianBytesToLong(bytes: Uint8Array): LongValue;
    detectAndLoadPSTObject(file: PstFileNode, id: LongValue): unknown;
    createAppropriatePSTMessageObject(
      file: PstFileNode,
      node: null,
      table: unknown,
      items: DescriptorMap,
    ): PstMessageNode;
  };
}

export interface PstAttachmentLimits {
  max_bytes: number;
  max_total_bytes: number;
  max_count: number;
}

export interface PstAttachmentData {
  name: string;
  mime_type: string;
  content_id: string;
  size: number;
  content: Uint8Array | null;
  embedded: PstEmbeddedMessage | null;
}

export interface PstEmbeddedMessage {
  message: PstMessageNode;
  attachments: PstAttachmentData[];
}

export type PstEntry =
  | { kind: "message"; message: PstMessageNode; path: string; expected: number }
  | { kind: "damaged"; error: unknown };

interface ContentBudget {
  bytes: number;
  count: number;
}

let library: Promise<PstLibrary> | null = null;

function with_runtime<T>(task: () => T): T {
  const scope = globalThis as { Buffer?: unknown };
  const had_buffer = "Buffer" in scope;
  const previous = scope.Buffer;

  scope.Buffer = RuntimeBuffer;
  try {
    return task();
  } finally {
    if (had_buffer) scope.Buffer = previous;
    else delete scope.Buffer;
  }
}

function long_value(lib: PstLibrary, value: number): LongValue {
  const bytes = RuntimeBuffer.alloc(8);

  bytes.writeUInt32LE(value % 0x100000000, 0);
  bytes.writeUInt32LE(Math.floor(value / 0x100000000), 4);

  return lib.PSTUtil.convertLittleEndianBytesToLong(bytes);
}

function guard_streams(lib: PstLibrary): void {
  const prototype = lib.PSTNodeInputStream.prototype;
  const detect_compression = prototype.detectZlib;

  prototype.detectZlib = function (this: NodeStream) {
    if (this.pstFile.pstFileType === COMPRESSED_FILE_TYPE) {
      detect_compression.call(this);

      return;
    }

    const limit = this.pstFile.byte_length;

    if (limit !== undefined && this.length.toNumber() > limit) {
      throw new Error("Data is longer than the file");
    }
  };
  prototype.readCompletely = function (this: NodeStream, target: Uint8Array) {
    let offset = 0;

    while (offset < target.length) {
      const count = this.readFromOffset(target, offset, target.length - offset);

      if (!(count > 0)) throw new Error("Unexpected end of data");
      offset += count;
    }
  };
}

async function load_library(): Promise<PstLibrary> {
  const main = await import("pst-extractor");
  const util = await import("pst-extractor/dist/PSTUtil.class.js");
  const stream = await import("pst-extractor/dist/PSTNodeInputStream.class.js");
  const table = await import("pst-extractor/dist/PSTTableBC.class.js");
  const lib = {
    PSTFile: main.PSTFile,
    PSTNodeInputStream: stream.PSTNodeInputStream,
    PSTTableBC: table.PSTTableBC,
    PSTUtil: util.PSTUtil,
  } as unknown as PstLibrary;

  guard_streams(lib);

  return lib;
}

function get_library(): Promise<PstLibrary> {
  library ??= load_library().catch((error: unknown) => {
    library = null;
    throw error;
  });

  return library;
}

function open_file(
  lib: PstLibrary,
  bytes: Uint8Array,
): { file: PstFileNode; reset_reads: () => void } {
  let reads = 0;

  class BoundedFile extends lib.PSTFile {
    get byte_length(): number {
      return bytes.length;
    }

    readSync(target: Uint8Array, length: number, position: number): number {
      reads++;
      if (reads > MAX_READS_PER_STEP) throw new Error("Too many reads");
      if (
        !(position >= 0) ||
        !(length >= 0) ||
        position + length > bytes.length
      ) {
        throw new Error("Data is outside the file");
      }

      return super.readSync(target, length, position);
    }
  }

  return {
    file: new BoundedFile(bytes),
    reset_reads: () => {
      reads = 0;
    },
  };
}

function safe_text(read: () => string | undefined): string {
  try {
    return read() ?? "";
  } catch {
    return "";
  }
}

export class PstReader {
  private constructor(
    private readonly lib: PstLibrary,
    private readonly file: PstFileNode,
    private readonly reset_reads: () => void,
  ) {}

  static async open(source: ArrayBuffer): Promise<PstReader> {
    const lib = await get_library();

    return with_runtime(() => {
      const bytes = RuntimeBuffer.from(source);
      const { file, reset_reads } = open_file(lib, bytes);

      return new PstReader(lib, file, reset_reads);
    });
  }

  step<T>(task: () => T): T {
    this.reset_reads();

    return with_runtime(task);
  }

  *entries(): Generator<PstEntry> {
    const root = this.step(() => this.file.getRootFolder());

    yield* this.folder_entries(root, "", new Set(), 0);
  }

  private *folder_entries(
    folder: PstFolderNode,
    path: string,
    visited: Set<number>,
    depth: number,
  ): Generator<PstEntry> {
    const id = folder.descriptorNodeId?.toNumber();

    if (id !== undefined) {
      if (visited.has(id)) return;
      visited.add(id);
    }

    yield* this.folder_messages(folder, path);

    if (depth >= MAX_FOLDER_DEPTH) return;

    let child_ids: number[] = [];

    try {
      child_ids = this.step(() => this.child_folder_ids(folder));
    } catch (error) {
      yield { kind: "damaged", error };
    }

    for (const child_id of child_ids) {
      let child: PstFolderNode;
      let name: string;

      try {
        child = this.step(
          () =>
            this.lib.PSTUtil.detectAndLoadPSTObject(
              this.file,
              long_value(this.lib, child_id),
            ) as PstFolderNode,
        );
        name = this.step(() => (child.displayName || "").trim());
      } catch (error) {
        yield { kind: "damaged", error };
        continue;
      }

      yield* this.folder_entries(
        child,
        path && name ? `${path}/${name}` : name || path,
        visited,
        depth + 1,
      );
    }
  }

  private child_folder_ids(folder: PstFolderNode): number[] {
    if (!folder.hasSubfolders) return [];

    const count = folder.subFolderCount ?? 0;

    if (!Number.isSafeInteger(count) || count > MAX_TABLE_ROWS) {
      throw new Error("Folder list is damaged");
    }

    return (folder.subfoldersTable?.getItems() ?? [])
      .map((row) => row.get(ROW_ID_PROPERTY)?.entryValueReference ?? 0)
      .filter((id) => (id & 0x1f) === FOLDER_NODE_TYPE);
  }

  private *folder_messages(
    folder: PstFolderNode,
    path: string,
  ): Generator<PstEntry> {
    let expected = 0;
    let failures = 0;

    try {
      expected = this.step(() => folder.contentCount);
    } catch (error) {
      yield { kind: "damaged", error };
    }

    if (!(expected > 0)) return;

    while (failures < MAX_FAILED_CHILDREN) {
      const before = folder.currentEmailIndex;
      let message: PstMessageNode | null;

      try {
        message = this.step(() => folder.getNextChild());
      } catch (error) {
        const next = (folder.currentEmailIndex ?? expected) + 1;

        if (!folder.moveChildCursorTo || next > this.message_limit(folder)) {
          yield { kind: "damaged", error };

          return;
        }
        failures++;
        yield { kind: "damaged", error };
        try {
          this.step(() => folder.moveChildCursorTo?.(next));
        } catch {
          return;
        }
        continue;
      }

      const after = folder.currentEmailIndex;
      const consumed =
        before === undefined || after === undefined ? 0 : after - before;
      const lost = message ? consumed - 1 : consumed;

      for (let i = 0; i < lost; i++) {
        yield { kind: "damaged", error: new Error("Message is damaged") };
      }

      if (!message) return;

      yield { kind: "message", message, path, expected };
    }
  }

  private message_limit(folder: PstFolderNode): number {
    try {
      const rows = this.step(() => folder.emailCount ?? -1);

      return rows >= 0
        ? Math.min(rows, folder.contentCount)
        : folder.contentCount;
    } catch {
      return 0;
    }
  }

  list_attachments(message: PstMessageNode): PstAttachmentData[] {
    return this.step(() =>
      this.read_attachments(message, {
        max_bytes: 0,
        max_total_bytes: 0,
        max_count: 0,
      }),
    );
  }

  load_attachments(
    descriptor_id: number,
    limits: PstAttachmentLimits,
  ): PstAttachmentData[] {
    return this.step(() => {
      const message = this.lib.PSTUtil.detectAndLoadPSTObject(
        this.file,
        long_value(this.lib, descriptor_id),
      ) as PstMessageNode;

      return this.read_attachments(message, limits);
    });
  }

  private read_attachments(
    message: PstMessageNode,
    limits: PstAttachmentLimits,
    budget: ContentBudget = {
      bytes: limits.max_total_bytes,
      count: limits.max_count,
    },
    depth = 0,
  ): PstAttachmentData[] {
    const count = message.numberOfAttachments ?? 0;
    const found: PstAttachmentData[] = [];

    if (!message.getAttachment || !(count > 0) || count > MAX_TABLE_ROWS) {
      return found;
    }

    for (let i = 0; i < Math.min(count, MAX_LISTED_ATTACHMENTS); i++) {
      try {
        const node = message.getAttachment(i);

        if (node) found.push(this.read_attachment(node, limits, budget, depth));
      } catch {
        continue;
      }
    }

    return found;
  }

  private read_attachment(
    node: PstAttachmentNode,
    limits: PstAttachmentLimits,
    budget: ContentBudget,
    depth: number,
  ): PstAttachmentData {
    const is_embedded = node.attachMethod === METHOD_EMBEDDED;
    const size = node.size ?? 0;
    const entry: PstAttachmentData = {
      name:
        safe_text(() => node.longFilename) ||
        safe_text(() => node.filename) ||
        safe_text(() => node.displayName),
      mime_type: is_embedded ? "message/rfc822" : safe_text(() => node.mimeTag),
      content_id: safe_text(() => node.contentId),
      size: size > 0 ? size : 0,
      content: null,
      embedded: null,
    };

    if (budget.count <= 0) return entry;

    try {
      if (is_embedded) {
        if (depth >= MAX_EMBEDDED_DEPTH) return entry;
        const message = this.open_embedded(node);

        if (!message) return entry;
        budget.count--;
        entry.embedded = {
          message,
          attachments: this.read_attachments(
            message,
            limits,
            budget,
            depth + 1,
          ),
        };
      } else {
        entry.content = this.read_content(node, limits, budget);
      }
    } catch {
      entry.content = null;
      entry.embedded = null;
    }

    return entry;
  }

  private read_content(
    node: PstAttachmentNode,
    limits: PstAttachmentLimits,
    budget: ContentBudget,
  ): Uint8Array | null {
    const item = node.pstTableItems?.get(ATTACHMENT_DATA_PROPERTY);

    if (
      item?.entryValueType !== BINARY_VALUE ||
      (node.attachMethod ?? METHOD_BY_VALUE) > METHOD_BY_VALUE
    ) {
      return null;
    }

    const stream = node.fileInputStream;
    const length = stream?.length.toNumber() ?? 0;

    if (
      !stream ||
      !(length > 0) ||
      length > Math.min(limits.max_bytes, budget.bytes)
    ) {
      return null;
    }

    const target = RuntimeBuffer.alloc(length);

    stream.readCompletely(target);
    budget.bytes -= length;
    budget.count--;

    return new Uint8Array(target.buffer, target.byteOffset, target.byteLength);
  }

  private open_embedded(node: PstAttachmentNode): PstMessageNode | null {
    const item = node.pstTableItems?.get(ATTACHMENT_DATA_PROPERTY);

    if (!item) return null;

    let reference = item.entryValueReference;

    if (!item.isExternalValueReference) {
      if (!item.data || item.data.length < 4) return null;
      reference = RuntimeBuffer.from(item.data).readUInt32LE(0);
    }

    const nested = node.localDescriptorItems?.get(reference);

    if (!nested) return null;

    const table = new this.lib.PSTTableBC(
      new this.lib.PSTNodeInputStream(this.file, nested),
    );
    const sub_node = nested.subNodeOffsetIndexIdentifier;
    const items: DescriptorMap =
      sub_node > 0
        ? this.file.getPSTDescriptorItems(long_value(this.lib, sub_node))
        : new Map();

    return this.lib.PSTUtil.createAppropriatePSTMessageObject(
      this.file,
      null,
      table,
      items,
    );
  }
}
