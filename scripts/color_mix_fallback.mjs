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
const text_property = /^(color|fill|stroke|caret-color|.*text-decoration-color|--(text|txt|icon)-.*|--.*-(on-solid|foreground|fg))$/;
const ink_name = /(?:^--(?:color-)?(?:text|txt|icon)-)|(?:(?:foreground|-fg)$)/;
const tints = [
  [/danger|destructive|error/, [239, 68, 68]],
  [/warning/, [245, 158, 11]],
  [/success/, [34, 197, 94]],
  [/^--(color-)?(accent-color|brand|primary|info|aster-info|blue)/, [59, 130, 246]],
];
const neutral = [128, 128, 128];
const solid_share = 0.7;

function split_top_level(value, separator) {
  const parts = [];
  let depth = 0;
  let current = "";

  for (const char of value) {
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;
    if (depth === 0 && separator.test(char)) {
      parts.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  parts.push(current);

  return parts.map((part) => part.trim()).filter(Boolean);
}

function parse_operand(operand) {
  const tokens = split_top_level(operand, /\s/);
  const index = tokens.findIndex((token) => /^-?[\d.]+%$/.test(token));
  const share = index === -1 ? null : parseFloat(tokens[index]) / 100;
  const color = tokens.filter((_, position) => position !== index).join(" ");

  return { color, share };
}

function parse_hex(color) {
  const named = { black: "#000", white: "#fff" }[color] ?? color;
  const match = /^#([\da-f]{3,8})$/i.exec(named);

  if (!match) return null;
  const hex =
    match[1].length < 6 ? [...match[1]].map((c) => c + c).join("") : match[1];

  return [0, 2, 4].map((start) => parseInt(hex.slice(start, start + 2), 16));
}

function tint_for(color) {
  const literal = parse_hex(color);

  if (literal) return literal;
  if (/^currentcolor$/i.test(color)) return neutral;
  const name = /^var\(\s*(--[\w-]+)/.exec(color)?.[1];

  if (!name) return null;
  const tint = tints.find(([pattern]) => pattern.test(name));

  if (tint) return tint[1];

  return ink_name.test(name) ? neutral : null;
}

function approximate_mix(body) {
  const [, first_operand, second_operand] = split_top_level(body, /,/);

  if (!first_operand || !second_operand) return null;
  const first = parse_operand(first_operand);
  const second = parse_operand(second_operand);

  if (
    [first, second].some(
      (operand) => split_top_level(operand.color, /\s/).length !== 1,
    )
  ) {
    return null;
  }
  const first_share = first.share ?? 1 - (second.share ?? 0.5);
  const second_share = second.share ?? 1 - first_share;

  if (first.color !== "transparent" && second.color !== "transparent") {
    return approximate(
      first_share > second_share ? first.color : second.color,
    );
  }

  const [color, share] =
    second.color === "transparent"
      ? [first.color, first_share]
      : [second.color, second_share];
  const solid = approximate(color);

  if (share >= solid_share) return solid;
  const tint = tint_for(solid);

  return tint ? `rgba(${tint.join(", ")}, ${Number(share.toFixed(3))})` : solid;
}

function replace_mixes(value, replace) {
  const start = value.indexOf("color-mix(");

  if (start === -1) return value;
  let depth = 0;
  let end = start + "color-mix".length;

  for (; end < value.length; end += 1) {
    if (value[end] === "(") depth += 1;
    if (value[end] === ")") depth -= 1;
    if (depth === 0) break;
  }
  const mixed = replace(value.slice(start + "color-mix(".length, end));

  if (mixed === null) return value;

  return (
    value.slice(0, start) +
    mixed +
    replace_mixes(value.slice(end + 1), replace)
  );
}

export function approximate(value) {
  return replace_mixes(value, approximate_mix);
}

function first_operand_of(value) {
  return replace_mixes(value, (body) => {
    const operand = split_top_level(body, /,/)[1];

    return operand ? first_operand_of(parse_operand(operand).color) : null;
  });
}

function compact(value) {
  return value.replace(/\s+/g, "");
}

function ancestors_within(node, root) {
  const chain = [];

  for (let current = node.parent; current !== root; current = current.parent) {
    chain.unshift(current);
  }

  return chain;
}

function same_node(a, b) {
  return (
    a.type === b.type &&
    a.selector === b.selector &&
    a.name === b.name &&
    a.params === b.params
  );
}

function find_fallback(container, chain, prop) {
  const nodes = [...(container.nodes ?? [])].reverse();

  if (chain.length === 0) {
    return nodes.find((node) => node.type === "decl" && node.prop === prop);
  }
  for (const node of nodes) {
    if (!same_node(node, chain[0])) continue;
    const found = find_fallback(node, chain.slice(1), prop);

    if (found) return found;
  }

  return undefined;
}

function guarded_fallback(guard, decl) {
  const chain = ancestors_within(decl, guard);
  let sibling = guard.prev();

  while (sibling) {
    const scope = { nodes: [sibling] };
    const found = find_fallback(scope, chain, decl.prop);

    if (found) return found;
    sibling = sibling.prev();
  }

  return chain.length === 1 && guard.parent.selector === chain[0].selector
    ? find_fallback(
        { nodes: guard.parent.nodes.slice(0, guard.parent.index(guard)) },
        [],
        decl.prop,
      )
    : undefined;
}

export function color_mix_fallback() {
  return {
    postcssPlugin: "color_mix_fallback",
    OnceExit(root) {
      root.walkAtRules("supports", (guard) => {
        if (!guard.params.includes("color-mix(")) return;
        guard.walkDecls((decl) => {
          if (text_property.test(decl.prop)) return;
          if (!decl.value.includes("color-mix(")) return;
          const fallback = guarded_fallback(guard, decl);
          const value = approximate(decl.value);

          if (!fallback || value.includes("color-mix(")) return;
          if (compact(fallback.value) !== compact(first_operand_of(decl.value)))
            return;
          fallback.value = value;
        });
      });
    },
  };
}

color_mix_fallback.postcss = true;
