import React, { useMemo, useState } from 'react';
import { CLASS11_MASTER_NOTES } from '../data/class11Notes';
import { STUDY_SUBJECTS } from '../data/defaults';
import type {
  ChapterRevisionNote,
  CoachMessage,
  RevisionProgressItem,
  StudySubjectId,
} from '../types/tracker';
import { DonutChart } from './DonutChart';

interface RevisionNotesSectionProps {
  revisionProgress: Record<string, RevisionProgressItem>;
  onMarkRevised: (noteId: string) => void;
  onToggleBookmark: (noteId: string) => void;
}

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
function renderReadableMath(text: string, keyPrefix = 'm'): React.ReactNode {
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

    // Case 1: Balanced parenthesized group e.g. 2^(m−n), log_(a^k), ^(n)C_r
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

    // Case 2: Prefix superscript before P or C combinatorics like ^qP_p or ^nC_r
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

    // Case 3: Function exponent like [f(x)]^g(x)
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

    // Case 4: Standard inline token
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

function renderConceptLine(text: string, keyPrefix: string): React.ReactNode {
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

function renderSafeNoteMarkdown(text: string): React.ReactNode {
  const lines = text.split('\n');
  const nodes: React.ReactNode[] = [];
  let listItems: string[] = [];

  const formatInline = (line: string, keyPrefix: string) => {
    const parts = line.split(/(\*\*.*?\*\*|`[^`]+`)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={`${keyPrefix}-b-${idx}`}>
            {renderReadableMath(part.slice(2, -2), `${keyPrefix}-bm-${idx}`)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return (
          <span
            key={`${keyPrefix}-c-${idx}`}
            className="px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] font-semibold"
          >
            {renderReadableMath(part.slice(1, -1), `${keyPrefix}-cm-${idx}`)}
          </span>
        );
      }
      return (
        <React.Fragment key={`${keyPrefix}-t-${idx}`}>
          {renderReadableMath(part, `${keyPrefix}-tm-${idx}`)}
        </React.Fragment>
      );
    });
  };

  const flushList = (idx: number) => {
    if (listItems.length > 0) {
      nodes.push(
        <ul key={`ul-${idx}`}>
          {listItems.map((item, liIdx) => (
            <li key={`li-${idx}-${liIdx}`}>{formatInline(item, `li-${idx}-${liIdx}`)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine, idx) => {
    const t = rawLine.trim();
    if (/^[-*] /.test(t)) {
      listItems.push(t.slice(2));
      return;
    }
    flushList(idx);
    if (t === '') {
      nodes.push(<div key={`sp-${idx}`} className="h-2" />);
    } else if (/^#{1,4}\s+/.test(t)) {
      nodes.push(
        <h4 key={`h-${idx}`}>{formatInline(t.replace(/^#{1,4}\s+/, ''), `h-${idx}`)}</h4>
      );
    } else {
      nodes.push(<div key={`p-${idx}`}>{formatInline(t, `p-${idx}`)}</div>);
    }
  });
  flushList(lines.length);
  return nodes;
}

export const RevisionNotesSection: React.FC<RevisionNotesSectionProps> = ({
  revisionProgress,
  onMarkRevised,
  onToggleBookmark,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<'all' | StudySubjectId>('all');
  const [filterMode, setFilterMode] = useState<'all' | 'bookmarked' | 'unrevised'>('all');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(CLASS11_MASTER_NOTES[0]?.id || '');
  const [showModuleIndex, setShowModuleIndex] = useState(false);

  // Inline AI tutor drawer state for current chapter (with recent multi-turn memory)
  const [aiOpen, setAiOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiPromptInput, setAiPromptInput] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiNoteId, setAiNoteId] = useState<string>('');
  const [aiHistoryByNote, setAiHistoryByNote] = useState<Record<string, CoachMessage[]>>({});

  const subjectCounts = useMemo(() => {
    const map: Record<StudySubjectId, { total: number; revised: number }> = {
      maths: { total: 0, revised: 0 },
      physics: { total: 0, revised: 0 },
      chemistry: { total: 0, revised: 0 },
      english: { total: 0, revised: 0 },
      gat: { total: 0, revised: 0 },
    };
    CLASS11_MASTER_NOTES.forEach((n) => {
      map[n.subject].total += 1;
      if ((revisionProgress[n.id]?.revisedCount || 0) > 0) {
        map[n.subject].revised += 1;
      }
    });
    return map;
  }, [revisionProgress]);

  const totalNotes = CLASS11_MASTER_NOTES.length;
  const totalRevisedCount = useMemo(
    () =>
      CLASS11_MASTER_NOTES.filter((n) => (revisionProgress[n.id]?.revisedCount || 0) > 0)
        .length,
    [revisionProgress]
  );
  const totalRevisionReps = useMemo(
    () =>
      Object.values(revisionProgress).reduce(
        (sum, item) => sum + (item?.revisedCount || 0),
        0
      ),
    [revisionProgress]
  );
  const bookmarkedNotes = useMemo(
    () => CLASS11_MASTER_NOTES.filter((n) => revisionProgress[n.id]?.bookmarked),
    [revisionProgress]
  );
  const bookmarkedRevisedCount = useMemo(
    () =>
      bookmarkedNotes.filter((n) => (revisionProgress[n.id]?.revisedCount || 0) > 0).length,
    [bookmarkedNotes, revisionProgress]
  );

  const overallRevisedPct = totalNotes
    ? Math.round((totalRevisedCount / totalNotes) * 100)
    : 0;
  const activeSubjectTotal =
    subjectFilter === 'all' ? totalNotes : subjectCounts[subjectFilter].total;
  const activeSubjectRevised =
    subjectFilter === 'all' ? totalRevisedCount : subjectCounts[subjectFilter].revised;
  const activeSubjectPct = activeSubjectTotal
    ? Math.round((activeSubjectRevised / activeSubjectTotal) * 100)
    : 0;
  const bookmarkPct = bookmarkedNotes.length
    ? Math.round((bookmarkedRevisedCount / bookmarkedNotes.length) * 100)
    : 0;

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CLASS11_MASTER_NOTES.filter((n) => {
      if (subjectFilter !== 'all' && n.subject !== subjectFilter) return false;
      const prog = revisionProgress[n.id];
      if (filterMode === 'bookmarked' && !prog?.bookmarked) return false;
      if (filterMode === 'unrevised' && (prog?.revisedCount || 0) > 0) return false;
      if (!q) return true;
      const hay = [
        n.chapterNo,
        n.title,
        n.coreIdea,
        ...n.conceptBlocks.flatMap((b) => [b.heading, ...b.points]),
        ...n.formulaSheet.flatMap((f) => [f.name, f.equation, f.note || '']),
        ...n.conceptsAndTricks,
        ...n.commonTraps,
        ...n.solvedExamples.flatMap((ex) => [ex.level, ex.problem, ex.solution]),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [subjectFilter, filterMode, search, revisionProgress]);

  const activeNote: ChapterRevisionNote | null = useMemo(() => {
    if (filteredNotes.length === 0) return null;
    return filteredNotes.find((n) => n.id === selectedId) || filteredNotes[0];
  }, [filteredNotes, selectedId]);

  const activeIndex = activeNote
    ? filteredNotes.findIndex((n) => n.id === activeNote.id)
    : -1;

  const getSubjectMeta = (id: StudySubjectId) =>
    STUDY_SUBJECTS.find((s) => s.id === id) || STUDY_SUBJECTS[0];

  const handleSelectNote = (id: string) => {
    setSelectedId(id);
    if (aiNoteId !== id) {
      setAiAnswer('');
      setAiError(null);
      setAiOpen((aiHistoryByNote[id]?.length || 0) > 0);
      setAiNoteId(id);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const askAiDeepDive = async (customPrompt: string, clearInput = false) => {
    if (!activeNote || aiLoading || !customPrompt.trim()) return;
    const noteId = activeNote.id;
    const cleanPrompt = customPrompt.trim();
    const prevThread = aiHistoryByNote[noteId] || [];

    setAiOpen(true);
    setAiNoteId(noteId);
    setAiLoading(true);
    setAiError(null);
    setAiAnswer('');
    if (clearInput) setAiPromptInput('');

    const formulaSummary = activeNote.formulaSheet
      .slice(0, 5)
      .map((f) => `${f.name}: ${f.equation}`)
      .join(' ; ');
    const chapterHeader = `[Active Revision Module: Class 11 ${getSubjectMeta(activeNote.subject).label} — ${activeNote.chapterNo}: ${activeNote.title} | Core: ${activeNote.coreIdea} | Key Formulas: ${formulaSummary}]`;
    const combined = [...prevThread, { role: 'user' as const, text: cleanPrompt }].slice(-12);
    const payloadMessages: CoachMessage[] = combined.map((msg, idx) =>
      idx === 0 && msg.role === 'user'
        ? { ...msg, text: `${chapterHeader}\n\n${msg.text}` }
        : msg
    );

    try {
      const resp = await fetch('/api/coach/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'gemini-4-hydrogen',
          messages: payloadMessages,
        }),
      });

      if (!resp.ok || !resp.body) {
        const errJson = await resp.json().catch(() => ({}));
        throw new Error(
          (errJson as { error?: string }).error || 'AI Deep-Dive failed.'
        );
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let acc = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const ev of events) {
          const line = ev.split('\n').find((l) => l.startsWith('data: '));
          if (!line) continue;
          const payload = JSON.parse(line.slice(6)) as {
            chunk?: string;
            done?: boolean;
            error?: string;
          };
          if (payload.error) throw new Error(payload.error);
          if (payload.chunk) {
            acc += payload.chunk;
            setAiAnswer(acc);
          }
        }
      }

      const finalReply = acc.trim();
      if (finalReply) {
        const nextEntries: CoachMessage[] = [
          ...(aiHistoryByNote[noteId] || []),
          { role: 'user' as const, text: cleanPrompt },
          { role: 'model' as const, text: finalReply },
        ].slice(-12);
        setAiHistoryByNote((prev) => ({
          ...prev,
          [noteId]: nextEntries,
        }));
        setAiAnswer('');
      }
    } catch (err: unknown) {
      setAiError(err instanceof Error ? err.message : 'Failed to load AI deep-dive.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <section className="tracker-card">
      <div className="tracker-card-header" style={{ backgroundColor: 'var(--w4-soft)' }}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[14px] font-bold">
            📖 Class 11 Unabridged Master Revision Notes &amp; Formula Encyclopedia
          </span>
          <span className="text-[11.5px] text-[var(--text-muted)] tabular-nums">
            {totalRevisedCount}/{totalNotes} syllabus modules revised · {totalRevisionReps} total
            revisions · {bookmarkedNotes.length} bookmarked
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() =>
              setFilterMode((m) => (m === 'bookmarked' ? 'all' : 'bookmarked'))
            }
            className={`tracker-btn py-1 px-2.5 text-[11px] ${
              filterMode === 'bookmarked' ? 'tracker-btn-primary' : ''
            }`}
          >
            ★ Bookmarked ({bookmarkedNotes.length})
          </button>
          <button
            type="button"
            onClick={() =>
              setFilterMode((m) => (m === 'unrevised' ? 'all' : 'unrevised'))
            }
            className={`tracker-btn py-1 px-2.5 text-[11px] ${
              filterMode === 'unrevised' ? 'tracker-btn-primary' : ''
            }`}
          >
            Unrevised Only ({totalNotes - totalRevisedCount})
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Top Row: 3 Donut Charts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 flex items-center gap-3">
            <DonutChart pct={overallRevisedPct} color="#93a3c7" size={68} />
            <div className="min-w-0">
              <div className="text-[12px] font-bold">Full Syllabus Revised</div>
              <div className="text-[11.5px] text-[var(--text-muted)] tabular-nums">
                {totalRevisedCount} / {totalNotes} chapters covered
              </div>
              <div className="text-[10.5px] text-[var(--text-light)]">
                Maths, Physics, Chem, Eng, GAT
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 flex items-center gap-3">
            <DonutChart
              pct={activeSubjectPct}
              color={
                subjectFilter === 'all'
                  ? '#92ada9'
                  : getSubjectMeta(subjectFilter).color
              }
              size={68}
            />
            <div className="min-w-0">
              <div className="text-[12px] font-bold">
                {subjectFilter === 'all'
                  ? 'All Subjects Focus'
                  : `${getSubjectMeta(subjectFilter).label} Revised`}
              </div>
              <div className="text-[11.5px] text-[var(--text-muted)] tabular-nums">
                {activeSubjectRevised} / {activeSubjectTotal} modules done
              </div>
              <div className="text-[10.5px] text-[var(--text-light)]">
                Full NCERT + JEE Main/Adv &amp; NDA
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 flex items-center gap-3">
            <DonutChart pct={bookmarkPct} color="#c495aa" size={68} />
            <div className="min-w-0">
              <div className="text-[12px] font-bold">High-Priority Bookmarks</div>
              <div className="text-[11.5px] text-[var(--text-muted)] tabular-nums">
                {bookmarkedRevisedCount} / {bookmarkedNotes.length} revised
              </div>
              <div className="text-[10.5px] text-[var(--text-light)]">
                Star weak chapters for rapid drills
              </div>
            </div>
          </div>
        </div>

        {/* Subject Filter Tabs & Live Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`tracker-btn py-1.5 px-3 text-[11.5px] ${
                subjectFilter === 'all' ? 'tracker-btn-primary' : ''
              }`}
            >
              All ({totalNotes})
            </button>
            {STUDY_SUBJECTS.map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSubjectFilter(subj.id)}
                className={`tracker-btn py-1.5 px-3 text-[11.5px] flex items-center gap-1.5 ${
                  subjectFilter === subj.id ? 'tracker-btn-primary' : ''
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: subj.color }}
                />
                <span>
                  {subj.short} ({subjectCounts[subj.id].revised}/{subjectCounts[subj.id].total})
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              className="tracker-input py-1.5 px-3 text-[12.5px] w-full md:w-[290px]"
              placeholder="Search concept, law, formula, trap..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="tracker-btn py-1.5 px-2.5 text-[11px]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Chapter Switcher & Expandable Module Directory */}
        {filteredNotes.length === 0 ? (
          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-8 text-center text-[13px] text-[var(--text-muted)]">
            No revision notes match this filter. Try clearing search or switching tabs.
          </div>
        ) : (
          <div className="space-y-4">
            {/* Compact Full-Width Chapter Bar (Keeps Reader Uncramped!) */}
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <button
                  type="button"
                  onClick={() => setShowModuleIndex((v) => !v)}
                  className={`tracker-btn py-1.5 px-3 text-[12px] shrink-0 ${
                    showModuleIndex ? 'tracker-btn-primary' : ''
                  }`}
                >
                  {showModuleIndex ? '✕ Hide Module Grid' : `☰ Browse All Modules (${filteredNotes.length})`}
                </button>

                <select
                  aria-label="Select Chapter Module"
                  className="tracker-input py-1.5 px-3 text-[12.5px] font-semibold flex-1 min-w-0"
                  value={activeNote?.id || ''}
                  onChange={(e) => handleSelectNote(e.target.value)}
                >
                  {filteredNotes.map((note) => {
                    const subjMeta = getSubjectMeta(note.subject);
                    const prog = revisionProgress[note.id];
                    const badge = prog?.revisedCount ? ` ✓×${prog.revisedCount}` : '';
                    const star = prog?.bookmarked ? '★ ' : '';
                    return (
                      <option key={note.id} value={note.id}>
                        {star}{subjMeta.short} · {note.chapterNo} — {note.title}{badge}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={activeIndex <= 0}
                  onClick={() => {
                    if (activeIndex > 0) handleSelectNote(filteredNotes[activeIndex - 1].id);
                  }}
                  className="tracker-btn py-1.5 px-2.5 text-[11.5px]"
                >
                  ◀ Prev
                </button>
                <span className="text-[11.5px] text-[var(--text-muted)] tabular-nums px-1.5">
                  {activeIndex + 1} / {filteredNotes.length}
                </span>
                <button
                  type="button"
                  disabled={activeIndex < 0 || activeIndex >= filteredNotes.length - 1}
                  onClick={() => {
                    if (activeIndex < filteredNotes.length - 1) {
                      handleSelectNote(filteredNotes[activeIndex + 1].id);
                    }
                  }}
                  className="tracker-btn py-1.5 px-2.5 text-[11.5px]"
                >
                  Next ▶
                </button>
              </div>
            </div>

            {/* Optional Expandable Syllabus Module Grid */}
            {showModuleIndex && (
              <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                  <span>All Matching Syllabus Modules ({filteredNotes.length})</span>
                  <span>Click any chapter to load</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[380px] overflow-y-auto pr-1">
                  {filteredNotes.map((note) => {
                    const prog = revisionProgress[note.id];
                    const revCount = prog?.revisedCount || 0;
                    const isActive = activeNote?.id === note.id;
                    const subjMeta = getSubjectMeta(note.subject);
                    return (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => {
                          handleSelectNote(note.id);
                          setShowModuleIndex(false);
                        }}
                        className={`text-left rounded-md border px-3 py-2.5 transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                          isActive
                            ? 'bg-[var(--w1-soft)] border-[var(--accent)]'
                            : 'bg-[var(--bg-card)] border-[var(--border-soft)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[var(--text-muted)]">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: subjMeta.color }}
                            />
                            <span>
                              {subjMeta.short} · {note.chapterNo}
                            </span>
                            {prog?.bookmarked && (
                              <span className="text-[var(--warn)]">★</span>
                            )}
                          </div>
                          <div className="text-[12.5px] font-semibold leading-snug mt-0.5">
                            {note.title}
                          </div>
                        </div>
                        <span
                          className={`text-[10.5px] font-bold shrink-0 tabular-nums mt-0.5 ${
                            revCount > 0 ? 'text-[var(--good)]' : 'text-[var(--text-light)]'
                          }`}
                        >
                          {revCount > 0 ? `✓ ×${revCount}` : 'New'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Full-Width Luxurious Uncramped Textbook Note Sheet */}
            {activeNote && (
              <article className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-5 sm:p-7 lg:p-8 space-y-6">
                {/* Chapter Header */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[var(--border-soft)]">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--text-muted)] flex-wrap">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{
                          backgroundColor: getSubjectMeta(activeNote.subject).color,
                        }}
                      />
                      <span>
                        {getSubjectMeta(activeNote.subject).label} · {activeNote.chapterNo}
                      </span>
                      <span>·</span>
                      <span>{activeNote.weightage}</span>
                    </div>
                    <h3 className="text-[20px] sm:text-[22px] font-bold tracking-tight leading-snug">
                      {activeNote.title}
                    </h3>
                    {(revisionProgress[activeNote.id]?.revisedCount || 0) > 0 && (
                      <div className="text-[12px] text-[var(--good)] font-semibold tabular-nums">
                        Revised {revisionProgress[activeNote.id]?.revisedCount}× · Last
                        revised: {revisionProgress[activeNote.id]?.lastRevisedDate}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(activeNote.id)}
                      className={`tracker-btn py-1.5 px-3 text-[12px] ${
                        revisionProgress[activeNote.id]?.bookmarked
                          ? 'border-[var(--warn)] text-[var(--warn)]'
                          : ''
                      }`}
                    >
                      {revisionProgress[activeNote.id]?.bookmarked
                        ? '★ Bookmarked'
                        : '☆ Bookmark'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onMarkRevised(activeNote.id)}
                      className="tracker-btn tracker-btn-primary py-1.5 px-3.5 text-[12px]"
                    >
                      ✓ Mark Revised (+20 XP)
                    </button>
                  </div>
                </div>

                {/* Quick Section Jump Navigation */}
                <div className="flex items-center gap-2 flex-wrap pb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mr-1">
                    Jump to:
                  </span>
                  {[
                    { id: 'note-sec-overview', label: '1. Overview' },
                    {
                      id: 'note-sec-concepts',
                      label: `2. Deep Concepts (${activeNote.conceptBlocks.length})`,
                    },
                    {
                      id: 'note-sec-formulas',
                      label: `3. Formulas (${activeNote.formulaSheet.length})`,
                    },
                    { id: 'note-sec-playbook', label: '4. JEE / NDA Playbook' },
                    { id: 'note-sec-traps', label: '5. Exam Traps' },
                    {
                      id: 'note-sec-examples',
                      label: `6. Solved Examples (${activeNote.solvedExamples.length})`,
                    },
                    { id: 'note-sec-ai', label: '✦ AI Tutor' },
                  ].map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className="tracker-btn py-1 px-2.5 text-[11px]"
                    >
                      {sec.label}
                    </button>
                  ))}
                </div>

                {/* 1. Core Essence & Big Picture */}
                <section
                  id="note-sec-overview"
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-2.5 scroll-mt-4"
                >
                  <div className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    1. Core Essence &amp; Big Picture
                  </div>
                  <p className="text-[14.5px] sm:text-[15px] leading-[1.85] text-[var(--text-main)]">
                    {renderReadableMath(activeNote.coreIdea, `${activeNote.id}-core`)}
                  </p>
                </section>

                {/* 2. Deep Concept Mastery (Full Context, Spacious Blocks) */}
                <section id="note-sec-concepts" className="space-y-4 scroll-mt-4">
                  <div className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-0.5">
                    2. Complete Chapter Concepts &amp; Theory ({activeNote.conceptBlocks.length} Sections)
                  </div>
                  <div className="space-y-4">
                    {activeNote.conceptBlocks.map((block, bIdx) => (
                      <div
                        key={bIdx}
                        className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-3.5"
                      >
                        <div className="text-[15px] font-bold text-[var(--text-main)] flex items-center gap-2.5 pb-2 border-b border-[var(--border-soft)]">
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded text-[12px] font-bold bg-[var(--w1-soft)] text-[var(--text-main)] shrink-0">
                            {bIdx + 1}
                          </span>
                          <span>
                            {renderReadableMath(
                              block.heading,
                              `${activeNote.id}-bh-${bIdx}`
                            )}
                          </span>
                        </div>
                        <ul className="space-y-3.5 list-disc pl-5 text-[14px] sm:text-[14.5px] leading-[1.85] text-[var(--text-main)]">
                          {block.points.map((pt, pIdx) => (
                            <li key={pIdx} className="pl-1">
                              {renderConceptLine(pt, `${activeNote.id}-bp-${bIdx}-${pIdx}`)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 3. Formula & Law Reference Sheet (One Equation Per Row, Never Cramped) */}
                <section
                  id="note-sec-formulas"
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4 scroll-mt-4"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-soft)]">
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      3. Complete Formula &amp; Law Reference Sheet
                    </div>
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      {activeNote.formulaSheet.length} high-yield entries
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {activeNote.formulaSheet.map((item, idx) => {
                      const segments = item.equation
                        .split(/\s+\|\s+/)
                        .map((s) => s.trim())
                        .filter(Boolean);
                      return (
                        <div
                          key={idx}
                          className="rounded-md border border-[var(--border-soft)] border-l-[3px] border-l-[var(--accent)] bg-[var(--bg-subtle)] p-4 sm:p-4.5 space-y-2.5"
                        >
                          <div className="text-[12.5px] font-bold text-[var(--accent)]">
                            {renderReadableMath(
                              item.name,
                              `${activeNote.id}-fn-${idx}`
                            )}
                          </div>

                          <div className="space-y-2">
                            {segments.map((seg, sIdx) => (
                              <div
                                key={sIdx}
                                className="rounded border border-[var(--border-soft)] bg-[var(--bg-card)] px-4 py-2.5 text-[14.5px] sm:text-[15px] font-semibold leading-[1.7] text-[var(--text-main)] tracking-normal"
                              >
                                {renderReadableMath(
                                  seg,
                                  `${activeNote.id}-fe-${idx}-${sIdx}`
                                )}
                              </div>
                            ))}
                          </div>

                          {item.note && (
                            <div className="text-[13px] leading-[1.75] text-[var(--text-muted)] pt-1">
                              {renderReadableMath(
                                item.note,
                                `${activeNote.id}-fnote-${idx}`
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 4. JEE / NDA Playbook & Shortcuts (Full Width, Uncramped) */}
                <section
                  id="note-sec-playbook"
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-3.5 scroll-mt-4"
                >
                  <div className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--good)] pb-2 border-b border-[var(--border-soft)]">
                    4. JEE Main / Advanced &amp; NDA Problem-Solving Playbook
                  </div>
                  <ul className="space-y-3 list-disc pl-5 text-[14px] sm:text-[14.5px] leading-[1.85] text-[var(--text-main)]">
                    {activeNote.conceptsAndTricks.map((tip, idx) => (
                      <li key={idx} className="pl-1">
                        {renderConceptLine(tip, `${activeNote.id}-tip-${idx}`)}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 5. Common Exam Traps (Full Width, Uncramped) */}
                <section
                  id="note-sec-traps"
                  className="rounded-md border border-[var(--warn)]/35 bg-[var(--warn-soft)]/40 p-5 sm:p-6 space-y-3.5 scroll-mt-4"
                >
                  <div className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--warn)] pb-2 border-b border-[var(--warn)]/25">
                    5. Common Exam Traps (Avoid Negative Marks)
                  </div>
                  <ul className="space-y-3 list-disc pl-5 text-[14px] sm:text-[14.5px] leading-[1.85] text-[var(--text-main)]">
                    {activeNote.commonTraps.map((trap, idx) => (
                      <li key={idx} className="pl-1">
                        {renderConceptLine(trap, `${activeNote.id}-trap-${idx}`)}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 6. Graded Solved Examples */}
                <section
                  id="note-sec-examples"
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4 scroll-mt-4"
                >
                  <div className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--text-muted)] pb-2 border-b border-[var(--border-soft)]">
                    6. Graded Solved Examples ({activeNote.solvedExamples.length})
                  </div>
                  <div className="space-y-4">
                    {activeNote.solvedExamples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-4 sm:p-5 space-y-3"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[var(--w1-soft)] text-[var(--text-main)]">
                            {ex.level}
                          </span>
                        </div>
                        <div className="text-[14.5px] font-semibold leading-[1.75] text-[var(--text-main)]">
                          <span className="text-[var(--accent)] mr-1.5">Q{idx + 1}.</span>
                          {renderReadableMath(
                            ex.problem,
                            `${activeNote.id}-exq-${idx}`
                          )}
                        </div>
                        <div className="text-[14px] leading-[1.85] bg-[var(--bg-card)] border border-[var(--border-soft)] rounded p-4 text-[var(--text-main)]">
                          <strong className="text-[var(--good)]">Solution: </strong>
                          {renderReadableMath(
                            ex.solution,
                            `${activeNote.id}-exs-${idx}`
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Inline AI Deep-Dive Tutor */}
                <section
                  id="note-sec-ai"
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-3 scroll-mt-4"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <div className="text-[13.5px] font-bold">
                        ✦ AI Deep-Dive Tutor on &ldquo;{activeNote.title}&rdquo;
                      </div>
                      <div className="text-[12px] text-[var(--text-muted)]">
                        Ask for full step-by-step derivations, extra JEE Advanced problems,
                        or custom clarification on any concept above.
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        disabled={aiLoading}
                        onClick={() =>
                          askAiDeepDive(
                            'Derive the most important formula in this chapter step by step and give 1 exam-style application.'
                          )
                        }
                        className="tracker-btn py-1.5 px-2.5 text-[11.5px]"
                      >
                        Derive Key Formula
                      </button>
                      <button
                        type="button"
                        disabled={aiLoading}
                        onClick={() =>
                          askAiDeepDive(
                            'Give me 3 graded solved examples (1 NCERT, 1 NDA/JEE Main, 1 JEE Advanced) from this chapter with crisp shortcuts.'
                          )
                        }
                        className="tracker-btn py-1.5 px-2.5 text-[11.5px]"
                      >
                        3 Extra Solved Qs
                      </button>
                      <button
                        type="button"
                        disabled={aiLoading}
                        onClick={() =>
                          askAiDeepDive(
                            'Give a 60-second ultra-condensed cheat sheet & memory mnemonics for this chapter.'
                          )
                        }
                        className="tracker-btn py-1.5 px-2.5 text-[11.5px]"
                      >
                        60s Cheat Sheet
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      className="tracker-input py-2 px-3 text-[13px] flex-1"
                      placeholder="Ask any follow-up doubt about this chapter..."
                      value={aiPromptInput}
                      onChange={(e) => setAiPromptInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          askAiDeepDive(aiPromptInput, true);
                        }
                      }}
                    />
                    <button
                      type="button"
                      disabled={aiLoading || !aiPromptInput.trim()}
                      onClick={() => askAiDeepDive(aiPromptInput, true)}
                      className="tracker-btn tracker-btn-primary py-2 px-3.5 text-[12px]"
                    >
                      {aiLoading ? 'Thinking...' : 'Ask AI ▶'}
                    </button>
                  </div>

                  {aiError && (
                    <div className="rounded border border-[var(--warn)]/40 bg-[var(--warn-soft)] text-[var(--warn)] px-3 py-2 text-[12px]">
                      {aiError}
                    </div>
                  )}

                  {aiOpen &&
                    (aiLoading ||
                      aiAnswer ||
                      (aiHistoryByNote[activeNote.id]?.length || 0) > 0) && (
                      <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-4 max-h-[420px] overflow-y-auto space-y-3 text-[13.5px] leading-[1.8]">
                        {(aiHistoryByNote[activeNote.id] || []).map((msg, mIdx) => (
                          <div
                            key={mIdx}
                            className={`rounded px-3.5 py-2.5 ${
                              msg.role === 'user'
                                ? 'bg-[var(--w1-soft)] font-semibold text-[var(--text-main)]'
                                : 'bg-[var(--bg-card)] border border-[var(--border-soft)] coach-markdown'
                            }`}
                          >
                            {msg.role === 'model'
                              ? renderSafeNoteMarkdown(msg.text)
                              : `You: ${msg.text}`}
                          </div>
                        ))}
                        {aiAnswer && (
                          <div className="rounded px-3.5 py-2.5 bg-[var(--bg-card)] border border-[var(--border-soft)] coach-markdown">
                            {renderSafeNoteMarkdown(aiAnswer)}
                          </div>
                        )}
                        {aiLoading && !aiAnswer && (
                          <div className="text-[var(--text-muted)]">
                            Thinking at high depth on {activeNote.title}...
                          </div>
                        )}
                      </div>
                    )}
                </section>

                {/* Prev / Next Chapter Nav */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    disabled={activeIndex <= 0}
                    onClick={() => {
                      if (activeIndex > 0) {
                        handleSelectNote(filteredNotes[activeIndex - 1].id);
                      }
                    }}
                    className="tracker-btn py-1.5 px-3.5 text-[12px]"
                  >
                    ◀ Previous Chapter
                  </button>
                  <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
                    Module {activeIndex + 1} of {filteredNotes.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeIndex < 0 || activeIndex >= filteredNotes.length - 1}
                    onClick={() => {
                      if (activeIndex < filteredNotes.length - 1) {
                        handleSelectNote(filteredNotes[activeIndex + 1].id);
                      }
                    }}
                    className="tracker-btn tracker-btn-primary py-1.5 px-3.5 text-[12px]"
                  >
                    Next Chapter ▶
                  </button>
                </div>
              </article>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
