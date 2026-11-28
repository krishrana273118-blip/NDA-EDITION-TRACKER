import React, { useEffect, useRef, useState } from 'react';
import type { CoachMessage, MonthData, TrackerState } from '../types/tracker';
import { buildLiveCoachSnapshot } from '../utils/calculations';

interface AiCoachSectionProps {
  state: TrackerState;
  monthData: MonthData;
  year: number;
  month: number;
  selectedDay: number;
}

const COACH_HISTORY_STORAGE_KEY = 'nda_coach_history_v1';
const MAX_CLIENT_HISTORY_TURNS = 30;

const INITIAL_WELCOME: CoachMessage = {
  role: 'model',
  text: `Jai Hind! I am your **AI Mentor** powered by **Gemini (High Thinking)**.\n- Ask me anything from **Class 11 & 12 foundations** up to **JEE Main / JEE Advanced** Physics, Chemistry & Maths, **NDA & SSB**, coding, nutrition, or any general topic.\n- I keep up to **30 turns of recent conversation memory** and can read your live tracker telemetry whenever **Attach live stats** is checked.`,
};

function loadSavedCoachHistory(): CoachMessage[] {
  try {
    const raw = localStorage.getItem(COACH_HISTORY_STORAGE_KEY);
    if (!raw) return [INITIAL_WELCOME];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0) return [INITIAL_WELCOME];
    const valid = parsed.filter(
      (m): m is CoachMessage =>
        Boolean(m) &&
        (m.role === 'user' || m.role === 'model') &&
        typeof m.text === 'string' &&
        m.text.trim().length > 0
    );
    return valid.length > 0 ? valid.slice(-(MAX_CLIENT_HISTORY_TURNS + 1)) : [INITIAL_WELCOME];
  } catch {
    return [INITIAL_WELCOME];
  }
}

const QUICK_PROMPTS = [
  {
    label: '🚀 JEE Adv + Class 11 Study Audit',
    prompt:
      'Audit my syllabus progress, backlogs, mock accuracy, and daily study hours. Build a high-yield weekly plan covering Class 11 boards, JEE Main/Advanced level problem-solving, and NDA.',
  },
  {
    label: '🧮 JEE Level Problem Drill',
    prompt:
      'Give me 3 multi-concept JEE Main/Advanced & NDA-level practice problems (1 Maths, 1 Physics, 1 Physical/Organic Chemistry) without revealing answers yet so I can attempt them.',
  },
  {
    label: '📊 Full Discipline & Bulk Audit',
    prompt:
      'Audit my current month discipline pillars, weak areas, maintenance TDEE, protein, and expected muscle vs fat gain. What should I adjust today?',
  },
  {
    label: '🏃 NDA Running & Split Prep',
    prompt:
      'Evaluate my progressive running sessions and 1.6 km speed prep for NDA physicals while protecting Monday leg day.',
  },
];

function renderSafeMarkdown(text: string): React.ReactNode {
  const lines = text.split('\n');
  const nodes: React.ReactNode[] = [];
  let listItems: string[] = [];

  const formatInline = (line: string, keyPrefix: string) => {
    const parts = line.split(/(\*\*.*?\*\*|`[^`]+`)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return <strong key={`${keyPrefix}-b-${idx}`}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return <code key={`${keyPrefix}-c-${idx}`}>{part.slice(1, -1)}</code>;
      }
      return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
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
      nodes.push(<div key={`sp-${idx}`} className="h-1.5" />);
    } else if (/^#{1,4}\s+/.test(t)) {
      nodes.push(<h4 key={`h-${idx}`}>{formatInline(t.replace(/^#{1,4}\s+/, ''), `h-${idx}`)}</h4>);
    } else {
      nodes.push(<div key={`p-${idx}`}>{formatInline(t, `p-${idx}`)}</div>);
    }
  });
  flushList(lines.length);
  return nodes;
}

export const AiCoachSection: React.FC<AiCoachSectionProps> = ({
  state,
  monthData,
  year,
  month,
  selectedDay,
}) => {
  const [messages, setMessages] = useState<CoachMessage[]>(() => loadSavedCoachHistory());
  const [streamingText, setStreamingText] = useState<string>('');
  const [input, setInput] = useState('');
  const [model, setModel] = useState<'gemini-4-hydrogen' | 'gemini-3.1-flash-lite'>(
    'gemini-4-hydrogen'
  );
  const [attachStats, setAttachStats] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusLabel, setStatusLabel] = useState('Gemini High Thinking Ready');

  const chatBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch('/api/coach/status')
      .then((r) => r.json())
      .then((data: { configured?: boolean }) => {
        setStatusLabel(
          data.configured ? 'Gemini AI Connected (High Thinking)' : 'Gemini Key Missing in Secrets'
        );
      })
      .catch(() => setStatusLabel('Coach Server Offline'));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        COACH_HISTORY_STORAGE_KEY,
        JSON.stringify(messages.slice(-(MAX_CLIENT_HISTORY_TURNS + 1)))
      );
    } catch {
      // ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages, streamingText, loading]);

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    setStreamingText('');
    const nextHistory: CoachMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      // Exclude the static welcome message if present at index 0, and include up to 30 recent turns
      const conversationOnly =
        nextHistory[0]?.text === INITIAL_WELCOME.text ? nextHistory.slice(1) : nextHistory;
      const conversationPayload = conversationOnly.slice(-MAX_CLIENT_HISTORY_TURNS);
      const contextSnapshot = attachStats
        ? buildLiveCoachSnapshot(state, monthData, year, month, selectedDay)
        : undefined;

      const resp = await fetch('/api/coach/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: conversationPayload,
          contextSnapshot,
          model,
        }),
      });

      if (!resp.ok || !resp.body) {
        const errJson = (await resp.json().catch(() => ({}))) as { error?: string };
        throw new Error(errJson.error || `Request failed with status ${resp.status}`);
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let assembled = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          const trimmedLine = line.trim();
          if (!trimmedLine.startsWith('data:')) continue;
          const payloadStr = trimmedLine.slice(5).trim();
          if (!payloadStr) continue;

          try {
            const evt = JSON.parse(payloadStr) as {
              chunk?: string;
              done?: boolean;
              error?: string;
            };
            if (evt.error) throw new Error(evt.error);
            if (evt.chunk) {
              assembled += evt.chunk;
              setStreamingText(assembled);
            }
          } catch (parseErr) {
            if (parseErr instanceof Error && parseErr.message !== 'Unexpected end of JSON input') {
              throw parseErr;
            }
          }
        }
      }

      const finalReply = assembled.trim();
      if (!finalReply) {
        throw new Error('No response received from Gemini Coach.');
      }

      setMessages((prev) => [...prev, { role: 'model', text: finalReply }]);
      setStreamingText('');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Could not reach AI Mentor.';
      setErrorMsg(msg);
      setStreamingText('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="tracker-card">
      <div className="tracker-card-header" style={{ backgroundColor: 'var(--w1-soft)' }}>
        <span className="text-[13.5px] font-bold">
          🎖️ AI Mentor — Class 11, JEE &amp; NDA (Gemini Connected)
        </span>
        <span className="text-[11px] font-semibold text-[var(--good)]">{statusLabel}</span>
      </div>

      <div className="p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-[11.5px] font-semibold text-[var(--text-muted)]">
              Coach Model:
            </label>
            <select
              className="tracker-input py-1 px-2 text-[11.5px] font-semibold"
              value={model}
              onChange={(e) =>
                setModel(e.target.value as 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite')
              }
            >
              <option value="gemini-4-hydrogen">gemini-4-hydrogen (High Thinking · JEE/NDA)</option>
              <option value="gemini-3.1-flash-lite">gemini-3.1-flash-lite (Instant Fast Mode)</option>
            </select>

            <label className="text-[11.5px] text-[var(--text-muted)] flex items-center gap-1.5 cursor-pointer ml-1">
              <input
                type="checkbox"
                className="cb-input cb-w1"
                checked={attachStats}
                onChange={(e) => setAttachStats(e.target.checked)}
              />
              Attach live stats
            </label>
          </div>

          <button
            type="button"
            className="tracker-btn py-1 px-2.5 text-[11.5px]"
            onClick={() => {
              setMessages([INITIAL_WELCOME]);
              setStreamingText('');
              setErrorMsg(null);
              try {
                localStorage.removeItem(COACH_HISTORY_STORAGE_KEY);
              } catch {
                // ignore
              }
            }}
          >
            Clear Chat
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q.label}
              type="button"
              disabled={loading}
              onClick={() => sendMessage(q.prompt)}
              className="tracker-btn py-1 px-2.5 text-[11px]"
            >
              {q.label}
            </button>
          ))}
        </div>

        <div
          ref={chatBoxRef}
          className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 h-[300px] overflow-y-auto space-y-2.5 text-[12.5px] leading-relaxed"
        >
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`rounded-md px-3 py-2 max-w-[90%] ${
                m.role === 'user'
                  ? 'ml-auto bg-[var(--accent)] text-white'
                  : 'mr-auto bg-[var(--bg-card)] border border-[var(--border-soft)] text-[var(--text-main)] coach-markdown'
              }`}
            >
              {m.role === 'model' ? renderSafeMarkdown(m.text) : m.text}
            </div>
          ))}
          {streamingText && (
            <div className="mr-auto rounded-md px-3 py-2 max-w-[90%] bg-[var(--bg-card)] border border-[var(--border-soft)] text-[var(--text-main)] coach-markdown">
              {renderSafeMarkdown(streamingText)}
            </div>
          )}
          {loading && !streamingText && (
            <div className="mr-auto rounded-md px-3 py-2 bg-[var(--bg-card)] border border-[var(--border-soft)] text-[var(--text-muted)] text-[12px]">
              Thinking deeply...
            </div>
          )}
          {errorMsg && (
            <div className="mr-auto rounded-md border border-[var(--warn)]/40 bg-[var(--warn-soft)] text-[var(--warn)] px-3 py-2 text-[12px] font-medium max-w-[90%]">
              {errorMsg}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            className="tracker-input flex-1 py-2 text-[12.5px]"
            placeholder="Ask anything (JEE Physics/Maths/Chem, Class 11/12, NDA, SSB, coding, diet, or life)..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
            disabled={loading}
          />
          <button
            type="button"
            disabled={loading || !input.trim()}
            onClick={() => sendMessage(input)}
            className="tracker-btn tracker-btn-primary py-2 px-4"
          >
            {loading ? 'Thinking...' : 'Ask Mentor ▶'}
          </button>
        </div>
      </div>
    </section>
  );
};
