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
import type { Condition, LeafCondition } from "@/services/api/mail_rules";

import { SIEVE_LIMITS } from "@/lib/sieve/types";

export type Logic =
  | { kind: "constant"; id: number; size: 0; value: boolean }
  | {
      kind: "literal";
      id: number;
      size: 1;
      condition: LeafCondition;
      negated: boolean;
    }
  | { kind: "and" | "or"; id: number; size: number; children: Logic[] };

export class ConditionTooComplex extends Error {}

const ALWAYS: Condition = {
  type: "total_size",
  operator: "greater_than",
  value: -1,
};

export class ConditionBuilder {
  readonly yes: Logic = { kind: "constant", id: 0, size: 0, value: true };
  readonly no: Logic = { kind: "constant", id: 1, size: 0, value: false };

  private readonly nodes = new Map<string, Logic>();
  private readonly negations = new Map<number, Logic>([
    [0, this.no],
    [1, this.yes],
  ]);
  private next_id = 2;

  leaf(condition: LeafCondition, negated = false): Logic {
    return this.intern(`${negated ? "!" : ""}${JSON.stringify(condition)}`, {
      kind: "literal",
      id: this.next_id,
      size: 1,
      condition,
      negated,
    });
  }

  all(...parts: Logic[]): Logic {
    return this.group("and", parts);
  }

  any(...parts: Logic[]): Logic {
    return this.group("or", parts);
  }

  negate(part: Logic): Logic {
    const known = this.negations.get(part.id);

    if (known) return known;
    let negated: Logic;

    if (part.kind === "literal") {
      negated = this.leaf(part.condition, !part.negated);
    } else if (part.kind === "constant") {
      negated = part.value ? this.no : this.yes;
    } else {
      negated = this.group(
        part.kind === "and" ? "or" : "and",
        part.children.map((child) => this.negate(child)),
      );
    }
    this.negations.set(part.id, negated);

    return negated;
  }

  private intern(key: string, node: Logic): Logic {
    const known = this.nodes.get(key);

    if (known) return known;
    if (node.size > SIEVE_LIMITS.rule_nodes) throw new ConditionTooComplex();
    this.nodes.set(key, node);
    this.next_id++;

    return node;
  }

  private group(kind: "and" | "or", parts: Logic[]): Logic {
    const neutral = kind === "and" ? this.yes : this.no;
    const absorbing = kind === "and" ? this.no : this.yes;
    const opposite = kind === "and" ? "or" : "and";
    let children = this.flatten(kind, parts);

    for (;;) {
      if (children.has(absorbing.id)) return absorbing;
      children.delete(neutral.id);
      const opposites = new Set<number>();

      for (const child of children.values()) {
        opposites.add(this.negate(child).id);
      }
      for (const id of children.keys()) if (opposites.has(id)) return absorbing;
      let changed = false;
      const next: Logic[] = [];

      for (const child of children.values()) {
        if (child.kind !== opposite) {
          next.push(child);
          continue;
        }
        const kept = child.children.filter((part) => !opposites.has(part.id));

        if (child.children.some((part) => children.has(part.id))) {
          changed = true;
        } else if (kept.length < child.children.length) {
          changed = true;
          next.push(this.group(opposite, kept));
        } else {
          next.push(child);
        }
      }
      if (!changed) break;
      children = this.flatten(kind, next);
    }
    const sorted = [...children.values()].sort((a, b) => a.id - b.id);

    if (sorted.length === 0) return neutral;
    if (sorted.length === 1) return sorted[0];

    return this.intern(`${kind}:${sorted.map((c) => c.id).join(",")}`, {
      kind,
      id: this.next_id,
      size: sorted.reduce((total, child) => total + child.size, 1),
      children: sorted,
    });
  }

  private flatten(kind: "and" | "or", parts: Logic[]): Map<number, Logic> {
    const out = new Map<number, Logic>();

    for (const part of parts) {
      for (const child of part.kind === kind ? part.children : [part]) {
        out.set(child.id, child);
      }
    }

    return out;
  }
}

function wrap(type: "and" | "or", conditions: Condition[]): Condition {
  return conditions.length === 1 ? conditions[0] : { type, conditions };
}

function limit_level(type: "and" | "or", conditions: Condition[]): Condition[] {
  const width = SIEVE_LIMITS.level_conditions;
  let level = conditions;

  while (level.length > width) {
    const next: Condition[] = [];

    for (let i = 0; i < level.length; i += width) {
      next.push(wrap(type, level.slice(i, i + width)));
    }
    level = next;
  }

  return level;
}

function emit_children(kind: "and" | "or", children: Logic[]): Condition[] {
  const opposite = kind === "and" ? "or" : "and";
  const negated: Condition[] = [];
  const out: Condition[] = [];

  for (const child of children) {
    if (child.kind === "literal" && child.negated) {
      negated.push(child.condition);
    } else {
      out.push(emit_condition(child));
    }
  }
  if (negated.length > 0) {
    out.push({
      type: "not",
      condition: wrap(opposite, limit_level(opposite, negated)),
    });
  }

  return limit_level(kind, out);
}

export function emit_condition(logic: Logic): Condition {
  if (logic.kind === "constant") {
    return logic.value ? ALWAYS : { type: "not", condition: ALWAYS };
  }
  if (logic.kind === "literal") {
    return logic.negated
      ? { type: "not", condition: logic.condition }
      : logic.condition;
  }

  return wrap(logic.kind, emit_children(logic.kind, logic.children));
}

export function emit_rule_conditions(logic: Logic): {
  match_mode: "all" | "any";
  conditions: Condition[];
} {
  if (logic.kind === "and" || logic.kind === "or") {
    return {
      match_mode: logic.kind === "and" ? "all" : "any",
      conditions: emit_children(logic.kind, logic.children),
    };
  }

  return { match_mode: "all", conditions: [emit_condition(logic)] };
}
