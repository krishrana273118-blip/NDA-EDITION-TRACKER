import React from 'react';

const SUB_SUPER_STOP_CHARS = new Set([
  ' ',
  '\t',
  '\n',
  '+',
  '-',
  '−',
  '×',
  '·',
  '÷',
  '=',
  '<',
  '>',
  '≤',
  '≥',
  '≠',
  '≈',
  '∝',
  '/',
  '|',
  '(',
  ')',
  '[',
  ']',
  '{',
  '}',
  '′',
  '²',
  '³',
  '¹',
  '⁰',
  '⁴',
  '⁵',
  '⁶',
  '⁷',
  '⁸',
  '⁹',
  '⁻',
  '⁺',
  '₀',
  '₁',
  '₂',
  '₃',
  '₄',
  '₅',
  '₆',
  '₇',
  '₈',
  '₉',
  '_',
  '^',
]);

const TRAILING_PUNCT_CHARS = new Set(['.', ',', ';', ':', '!', '?', "'", '"', '’', '”']);

function findBalancedParenEnd(str: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === '(') depth += 1;
    else if (str[i] === ')') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Safely renders textbook-style subscripts and superscripts from `_` and `^` notation
 * into React `<sub>` and `<sup>` elements without HTML injection.
 */
export function renderReadableMath(text: string, keyPrefix = 'm'): React.ReactNode {
  if (!text || (!text.includes('_') && !text.includes('^'))) {
    return text;
  }

  const nodes: React.ReactNode[] = [];
  let buffer = '';
  let i = 0;
  let tokenIdx = 0;

  const flushBuffer = () => {
    if (buffer) {
      nodes.push(<React.Fragment key={`${keyPrefix}-t-${tokenIdx++}`}>{buffer}</React.Fragment>);
      buffer = '';
    }
  };

  while (i < text.length) {
    const ch = text[i];

    if (ch !== '_' && ch !== '^') {
      buffer += ch;
      i += 1;
      continue;
    }

    const next = text[i + 1];
    if (!next || /\s/.test(next) || TRAILING_PUNCT_CHARS.has(next) || next === ')' || next === ']') {
      buffer += ch;
      i += 1;
      continue;
    }

    const isSuper = ch === '^';

    // Balanced parenthesized group e.g. 2^(m−n), log_(a^k), ^(n)C_r
    if (next === '(') {
      const closeIdx = findBalancedParenEnd(text, i + 1);
      if (closeIdx > i + 1) {
        flushBuffer();
        const inner = text.slice(i + 2, closeIdx);
        const child = renderReadableMath(inner, `${keyPrefix}-g-${tokenIdx}`);
        nodes.push(
          isSuper ? (
            <sup
              key={`${keyPrefix}-sup-${tokenIdx++}`}
              className="text-[0.76em] leading-none font-semibold align-super ml-[0.5px]"
            >
              {child}
            </sup>
          ) : (
            <sub
              key={`${keyPrefix}-sub-${tokenIdx++}`}
              className="text-[0.76em] leading-none font-medium align-sub ml-[0.5px]"
            >
              {child}
            </sub>
          )
        );
        i = closeIdx + 1;
        continue;
      }
    }

    // Prefix superscript before P or C combinatorics like ^qP_p or ^nC_r
    const prevChar = i > 0 ? text[i - 1] : '';
    if (isSuper && (i === 0 || /[\s=(×·+\-−\[]/.test(prevChar))) {
      const combMatch = text.slice(i + 1).match(/^([a-z0-9]+)(?=[PC]_)/);
      if (combMatch) {
        flushBuffer();
        nodes.push(
          <sup
            key={`${keyPrefix}-comb-${tokenIdx++}`}
            className="text-[0.76em] leading-none font-semibold align-super mr-[0.5px]"
          >
            {combMatch[1]}
          </sup>
        );
        i += 1 + combMatch[1].length;
        continue;
      }
    }

    // Function exponent like [f(x)]^g(x)
    if (isSuper) {
      const fnExpMatch = text.slice(i + 1).match(/^([A-Za-z]+)\(([^()]+)\)/);
      if (fnExpMatch) {
        flushBuffer();
        const child = renderReadableMath(fnExpMatch[0], `${keyPrefix}-fn-${tokenIdx}`);
        nodes.push(
          <sup
            key={`${keyPrefix}-sup-${tokenIdx++}`}
            className="text-[0.76em] leading-none font-semibold align-super ml-[0.5px]"
          >
            {child}
          </sup>
        );
        i += 1 + fnExpMatch[0].length;
        continue;
      }
    }

    // Standard inline token
    let end = i + 1;
    while (end < text.length) {
      const c = text[end];
      if (SUB_SUPER_STOP_CHARS.has(c)) break;
      if (TRAILING_PUNCT_CHARS.has(c)) {
        if (c === ',' && !isSuper && end + 1 < text.length && /[A-Za-z0-9]/.test(text[end + 1])) {
          end += 1;
          continue;
        }
        break;
      }
      end += 1;
    }

    if (end > i + 1) {
      flushBuffer();
      const token = text.slice(i + 1, end);
      nodes.push(
        isSuper ? (
          <sup
            key={`${keyPrefix}-sup-${tokenIdx++}`}
            className="text-[0.76em] leading-none font-semibold align-super ml-[0.5px]"
          >
            {token}
          </sup>
        ) : (
          <sub
            key={`${keyPrefix}-sub-${tokenIdx++}`}
            className="text-[0.76em] leading-none font-medium align-sub ml-[0.5px]"
          >
            {token}
          </sub>
        )
      );
      i = end;
      continue;
    }

    buffer += ch;
    i += 1;
  }

  flushBuffer();
  return nodes;
}

export function renderConceptLine(text: string, keyPrefix: string): React.ReactNode {
  const colonIdx = text.indexOf(': ');
  if (colonIdx > 1 && colonIdx <= 54) {
    const label = text.slice(0, colonIdx);
    const body = text.slice(colonIdx + 2);
    const looksLikeHeading =
      !/[=<>≤≥]/.test(label) && !/^\d/.test(label) && !label.includes(' : ');
    if (looksLikeHeading) {
      return (
        <>
          <span className="font-bold text-[var(--text-main)]">
            {renderReadableMath(label, `${keyPrefix}-lbl`)}:
          </span>{' '}
          <span>{renderReadableMath(body, `${keyPrefix}-bdy`)}</span>
        </>
      );
    }
  }
  return renderReadableMath(text, keyPrefix);
}
