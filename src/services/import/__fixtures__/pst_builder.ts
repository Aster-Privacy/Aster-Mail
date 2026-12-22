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
const PAGE_BYTES = 512;
const BLOCK_CLASS = 0xbc;
const TABLE_CLASS = 0x7c;
const ROOT_FOLDER_NODE = 290;
const NAME_MAP_NODE = 97;
const ATTACHMENT_TABLE_NODE = 0x0671;
const TYPE_INTEGER = 0x0003;
const TYPE_BOOLEAN = 0x000b;
const TYPE_OBJECT = 0x000d;
const TYPE_TEXT = 0x001f;
const TYPE_TIME = 0x0040;
const TYPE_BINARY = 0x0102;

type PropertyValue = number | boolean | string | Date | Buffer;

interface Property {
  id: number;
  type: number;
  value: PropertyValue;
}

interface SubNode {
  id: number;
  data: number;
  sub: number;
}

export interface FixtureAttachment {
  long_name?: string;
  short_name?: string;
  display_name?: string;
  mime_type?: string;
  content_id?: string;
  content?: Buffer;
  declared_size?: number;
  embedded?: FixtureMessage;
  damaged?: boolean;
}

export interface FixtureMessage {
  subject: string;
  body?: string;
  message_class?: string;
  sender_name?: string;
  sender_email?: string;
  to?: string;
  message_id?: string;
  sent_at?: Date;
  has_attachments_flag?: boolean;
  attachments?: FixtureAttachment[];
  damaged_attachment_table?: boolean;
  damaged?: boolean;
}

export interface FixtureFolder {
  name: string;
  messages?: FixtureMessage[];
  folders?: FixtureFolder[];
  damaged?: boolean;
  repeats_root?: boolean;
}

function property_bytes(value: string | Date | Buffer): Buffer {
  if (typeof value === "string") return Buffer.from(value, "utf16le");
  if (value instanceof Date) {
    const ticks = (BigInt(value.getTime()) + 11644473600000n) * 10000n;
    const bytes = Buffer.alloc(8);

    bytes.writeBigUInt64LE(ticks);

    return bytes;
  }

  return value;
}

function heap(client: number, items: Buffer[]): Buffer {
  const body = Buffer.concat(items);
  const map_offset = 12 + body.length;
  const header = Buffer.alloc(12);
  const map = Buffer.alloc(4 + 2 * (items.length + 1));

  header.writeUInt16LE(map_offset, 0);
  header.writeUInt8(0xec, 2);
  header.writeUInt8(client, 3);
  map.writeUInt16LE(items.length, 0);

  let offset = 12;

  items.forEach((item, i) => {
    map.writeUInt16LE(offset, 4 + 2 * i);
    offset += item.length;
  });
  map.writeUInt16LE(offset, 4 + 2 * items.length);

  return Buffer.concat([header, body, map]);
}

function tree_header(key_size: number, value_size: number, root: number) {
  const bytes = Buffer.alloc(8);

  bytes.writeUInt8(0xb5, 0);
  bytes.writeUInt8(key_size, 1);
  bytes.writeUInt8(value_size, 2);
  bytes.writeUInt32LE(root, 4);

  return bytes;
}

class PstBuilder {
  private readonly blocks: { id: number; data: Buffer }[] = [];
  private readonly nodes: SubNode[] = [];
  private next_block = 4;
  private next_node = 0x400;

  private add_block(data: Buffer, internal = false): number {
    const id = this.next_block + (internal ? 2 : 0);

    this.next_block += 4;
    this.blocks.push({ id, data });

    return id;
  }

  private add_data(data: Buffer): number {
    const max = 8176;

    if (data.length <= max) return this.add_block(data);

    const ids: number[] = [];

    for (let start = 0; start < data.length; start += max) {
      ids.push(this.add_block(data.subarray(start, start + max)));
    }

    const index = Buffer.alloc(8 + ids.length * 8);

    index.writeUInt8(1, 0);
    index.writeUInt8(1, 1);
    index.writeUInt16LE(ids.length, 2);
    index.writeUInt32LE(data.length, 4);
    ids.forEach((id, i) => index.writeUInt32LE(id, 8 + i * 8));

    return this.add_block(index, true);
  }

  private add_sub_nodes(items: SubNode[]): number {
    if (items.length === 0) return 0;

    const bytes = Buffer.alloc(8 + items.length * 24);

    bytes.writeUInt8(2, 0);
    bytes.writeUInt16LE(items.length, 2);
    items.forEach((item, i) => {
      bytes.writeUInt32LE(item.id, 8 + i * 24);
      bytes.writeUInt32LE(item.data, 16 + i * 24);
      bytes.writeUInt32LE(item.sub, 24 + i * 24);
    });

    return this.add_block(bytes, true);
  }

  private properties(list: Property[], sub_nodes: SubNode[]): Buffer {
    const values: Buffer[] = [];
    const records = Buffer.alloc(list.length * 8);

    [...list]
      .sort((a, b) => a.id - b.id)
      .forEach(({ id, type, value }, i) => {
        records.writeUInt16LE(id, i * 8);
        records.writeUInt16LE(type, i * 8 + 2);

        if (typeof value === "number" || typeof value === "boolean") {
          records.writeUInt32LE(Number(value), i * 8 + 4);

          return;
        }

        const bytes = property_bytes(value);

        if (bytes.length > 2000) {
          const node = 0x801f + 0x20 * sub_nodes.length;

          sub_nodes.push({ id: node, data: this.add_data(bytes), sub: 0 });
          records.writeUInt32LE(node, i * 8 + 4);
        } else if (bytes.length > 0) {
          values.push(bytes);
          records.writeUInt32LE((values.length + 2) * 0x20, i * 8 + 4);
        }
      });

    const bytes = heap(BLOCK_CLASS, [
      tree_header(2, 6, 0x40),
      records,
      ...values,
    ]);

    bytes.writeUInt32LE(0x20, 4);

    return bytes;
  }

  private id_table(ids: number[]): Buffer {
    const row_bytes = 9;
    const rows = Buffer.alloc(ids.length * row_bytes);
    const header = Buffer.alloc(22 + 16);

    ids.forEach((id, i) => {
      rows.writeUInt32LE(id, i * row_bytes);
      rows.writeUInt32LE(i, i * row_bytes + 4);
      rows.writeUInt8(0xc0, i * row_bytes + 8);
    });
    header.writeUInt8(TABLE_CLASS, 0);
    header.writeUInt8(2, 1);
    header.writeUInt16LE(8, 2);
    header.writeUInt16LE(8, 4);
    header.writeUInt16LE(8, 6);
    header.writeUInt16LE(row_bytes, 8);
    header.writeUInt32LE(0x20, 10);
    header.writeUInt32LE(ids.length > 0 ? 0x60 : 0, 14);
    [0x67f2, 0x67f3].forEach((id, i) => {
      header.writeUInt16LE(TYPE_INTEGER, 22 + i * 8);
      header.writeUInt16LE(id, 24 + i * 8);
      header.writeUInt16LE(i * 4, 26 + i * 8);
      header.writeUInt8(4, 28 + i * 8);
      header.writeUInt8(i, 29 + i * 8);
    });

    const bytes = heap(TABLE_CLASS, [tree_header(4, 4, 0), header, rows]);

    bytes.writeUInt32LE(0x40, 4);

    return bytes;
  }

  private add_node(id: number, data: Buffer, sub_nodes: SubNode[] = []): void {
    this.nodes.push({
      id,
      data: this.add_data(data),
      sub: this.add_sub_nodes(sub_nodes),
    });
  }

  private new_node(type: number): number {
    this.next_node++;

    return this.next_node * 0x20 + type;
  }

  private attachment(attachment: FixtureAttachment): Omit<SubNode, "id"> {
    const sub_nodes: SubNode[] = [];
    const list: Property[] = [
      {
        id: 0x0e20,
        type: TYPE_INTEGER,
        value: attachment.declared_size ?? attachment.content?.length ?? 64,
      },
      {
        id: 0x3705,
        type: TYPE_INTEGER,
        value: attachment.embedded ? 5 : 1,
      },
    ];
    const add_text = (id: number, value: string | undefined) => {
      if (value) list.push({ id, type: TYPE_TEXT, value });
    };

    add_text(0x3001, attachment.display_name);
    add_text(0x3704, attachment.short_name);
    add_text(0x3707, attachment.long_name);
    add_text(0x370e, attachment.mime_type);
    add_text(0x3712, attachment.content_id);

    if (attachment.damaged) {
      return { data: this.add_block(Buffer.from("damaged entry")), sub: 0 };
    }
    if (attachment.embedded) {
      const node = 0x8004;
      const reference = Buffer.alloc(8);

      reference.writeUInt32LE(node, 0);
      sub_nodes.push({ id: node, ...this.message(attachment.embedded) });
      list.push({ id: 0x3701, type: TYPE_OBJECT, value: reference });
    } else if (attachment.content) {
      list.push({ id: 0x3701, type: TYPE_BINARY, value: attachment.content });
    }

    const data = this.add_data(this.properties(list, sub_nodes));

    return { data, sub: this.add_sub_nodes(sub_nodes) };
  }

  private message(message: FixtureMessage): Omit<SubNode, "id"> {
    if (message.damaged) {
      return { data: this.add_block(Buffer.from("damaged message")), sub: 0 };
    }

    const attachments = message.attachments ?? [];
    const flagged = message.has_attachments_flag ?? attachments.length > 0;
    const sub_nodes: SubNode[] = [];
    const list: Property[] = [
      { id: 0x0e07, type: TYPE_INTEGER, value: flagged ? 0x11 : 0x01 },
      {
        id: 0x001a,
        type: TYPE_TEXT,
        value: message.message_class ?? "IPM.Note",
      },
      { id: 0x0037, type: TYPE_TEXT, value: message.subject },
      { id: 0x1000, type: TYPE_TEXT, value: message.body ?? "Sample text" },
      {
        id: 0x0039,
        type: TYPE_TIME,
        value: message.sent_at ?? new Date("2024-03-04T09:30:00Z"),
      },
      {
        id: 0x0c1a,
        type: TYPE_TEXT,
        value: message.sender_name ?? "Maya Lindqvist",
      },
      {
        id: 0x0c1f,
        type: TYPE_TEXT,
        value: message.sender_email ?? "maya@example.com",
      },
      { id: 0x0e04, type: TYPE_TEXT, value: message.to ?? "Theo Barrett" },
    ];

    if (message.message_id) {
      list.push({ id: 0x1035, type: TYPE_TEXT, value: message.message_id });
    }

    const data_block = this.properties(list, sub_nodes);

    if (attachments.length > 0) {
      const ids = attachments.map((_, i) => 0x8005 + i * 0x20);
      const table = message.damaged_attachment_table
        ? Buffer.from("damaged table")
        : this.id_table(ids);

      sub_nodes.push({
        id: ATTACHMENT_TABLE_NODE,
        data: this.add_block(table),
        sub: 0,
      });
      attachments.forEach((attachment, i) => {
        sub_nodes.push({ id: ids[i], ...this.attachment(attachment) });
      });
    }

    return {
      data: this.add_data(data_block),
      sub: this.add_sub_nodes(sub_nodes),
    };
  }

  private folder(folder: FixtureFolder, id: number): void {
    const messages = folder.messages ?? [];
    const folders = folder.folders ?? [];
    const message_ids = messages.map((message) => {
      const node = this.new_node(0x04);

      this.nodes.push({ id: node, ...this.message(message) });

      return node;
    });
    const folder_ids = folders.map((child) => {
      const node = this.new_node(0x02);

      if (child.damaged) {
        this.add_node(node, Buffer.from("damaged folder"));
      } else {
        this.folder(child, node);
      }

      return node;
    });

    if (folder.repeats_root) folder_ids.push(ROOT_FOLDER_NODE);

    this.add_node(
      id,
      this.properties(
        [
          { id: 0x3001, type: TYPE_TEXT, value: folder.name },
          { id: 0x3602, type: TYPE_INTEGER, value: messages.length },
          { id: 0x3603, type: TYPE_INTEGER, value: 0 },
          { id: 0x360a, type: TYPE_BOOLEAN, value: folder_ids.length > 0 },
        ],
        [],
      ),
    );
    this.add_node(id + 11, this.id_table(folder_ids));
    this.add_node(id + 12, this.id_table(message_ids));
  }

  private tree(
    entries: { key: number; bytes: Buffer }[],
    page_type: number,
    start: number,
  ): { pages: Buffer; root: number } {
    const pages: Buffer[] = [];
    let level = 0;
    let current = [...entries].sort((a, b) => a.key - b.key);

    for (;;) {
      const size = current[0].bytes.length;
      const per_page = Math.floor(488 / size);
      const parents: { key: number; bytes: Buffer }[] = [];

      for (let i = 0; i < current.length; i += per_page) {
        const group = current.slice(i, i + per_page);
        const page = Buffer.alloc(PAGE_BYTES);
        const offset = start + pages.length * PAGE_BYTES;
        const link = Buffer.alloc(24);

        Buffer.concat(group.map((entry) => entry.bytes)).copy(page);
        page.writeUInt8(group.length, 488);
        page.writeUInt8(per_page, 489);
        page.writeUInt8(size, 490);
        page.writeUInt8(level, 491);
        page.writeUInt8(page_type, 496);
        page.writeUInt8(page_type, 497);
        pages.push(page);
        link.writeUInt32LE(group[0].key, 0);
        link.writeUInt32LE(offset, 16);
        parents.push({ key: group[0].key, bytes: link });
      }

      if (parents.length === 1) {
        return {
          pages: Buffer.concat(pages),
          root: start + (pages.length - 1) * PAGE_BYTES,
        };
      }
      current = parents;
      level++;
    }
  }

  build(root: FixtureFolder): Buffer {
    this.add_node(
      NAME_MAP_NODE,
      this.properties(
        [
          { id: 2, type: TYPE_BINARY, value: Buffer.alloc(16) },
          { id: 3, type: TYPE_BINARY, value: Buffer.alloc(8) },
          { id: 4, type: TYPE_BINARY, value: Buffer.alloc(8) },
        ],
        [],
      ),
    );
    this.folder(root, ROOT_FOLDER_NODE);

    const header = Buffer.alloc(1024);
    const bodies: Buffer[] = [header];
    let offset = header.length;
    const block_entries = this.blocks.map(({ id, data }) => {
      const padded = Buffer.alloc(Math.ceil(data.length / 64) * 64);
      const bytes = Buffer.alloc(24);

      data.copy(padded);
      bytes.writeUInt32LE(id, 0);
      bytes.writeUInt32LE(offset, 8);
      bytes.writeUInt16LE(data.length, 16);
      bodies.push(padded);
      offset += padded.length;

      return { key: id, bytes };
    });
    const node_entries = this.nodes.map(({ id, data, sub }) => {
      const bytes = Buffer.alloc(32);

      bytes.writeUInt32LE(id, 0);
      bytes.writeUInt32LE(data, 8);
      bytes.writeUInt32LE(sub, 16);

      return { key: id, bytes };
    });
    const block_tree = this.tree(block_entries, 0x80, offset);
    const node_tree = this.tree(
      node_entries,
      0x81,
      offset + block_tree.pages.length,
    );

    header.write("!BDN", 0, "latin1");
    header.writeUInt8(23, 10);
    header.writeUInt32LE(node_tree.root, 224);
    header.writeUInt32LE(block_tree.root, 240);

    return Buffer.concat([...bodies, block_tree.pages, node_tree.pages]);
  }
}

export function build_pst(root: FixtureFolder): Buffer {
  return new PstBuilder().build(root);
}
