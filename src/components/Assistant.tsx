import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';

type Message = { text: string; kind: 'bot' | 'user' };

const suggestions = [
  { label: 'Python error', prompt: 'Help me debug a Python error.' },
  { label: 'PC / hardware', prompt: 'Help me diagnose a Windows or PC hardware issue.' },
  { label: 'Web development', prompt: 'Help me fix a website frontend or backend issue.' },
];

const welcome =
  "Welcome to TechSolve. Describe your technical issue and include your device or environment, software version, exact error, and what you expected to happen.\n\nI'll aim to return a complete solution in one response: diagnosis, fix, and verification.";

const previewReply =
  'The assistant interface is ready, but the Anthropic backend is not connected in this preview, so your message has not been sent to an AI model.\n\nWhen connected, the response will be structured as:\n1. Likely root cause\n2. Recommended solution\n3. Step-by-step implementation\n4. Verification and fallback checks';

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([{ text: welcome, kind: 'bot' }]);
  const [input, setInput] = useState('');
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [messages]);

  const submit = (value: string) => {
    const q = value.trim();
    if (!q) return;
    setMessages((m) => [...m, { text: q, kind: 'user' }, { text: previewReply, kind: 'bot' }]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit(input);
    setInput('');
  };

  return (
    <section id="assistant" className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-32">
      <div className="grid items-center gap-10 md:grid-cols-[.82fr_1.18fr] md:gap-14">
        <div>
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted">03 / TechSolve Intelligence</div>
          <h2 className="max-w-[10em] text-[clamp(2rem,1.2rem+3vw,3.6rem)] font-light leading-[1.08] tracking-[-0.02em] text-ink">
            Bring the problem.
            <br />
            <span className="text-grad-silver">Leave with a plan.</span>
          </h2>
          <p className="mt-6 max-w-[36em] text-muted">
            A technical problem-solving assistant built to reason through the issue, identify the likely root cause, and give you
            a practical first-pass solution — not a pile of generic suggestions.
          </p>
          <div className="mt-8 grid gap-4">
            {[
              { i: '✳', t: 'Root-cause first', d: 'Understand why the issue is happening before applying a fix.' },
              { i: '↳', t: 'Actionable steps', d: 'Clear ordered instructions, with code examples when relevant.' },
              { i: '✓', t: 'Verification included', d: 'Know how to confirm the fix worked and what to check next.' },
            ].map((p) => (
              <div key={p.t} className="flex items-start gap-3 text-sm text-muted">
                <i className="not-italic text-[17px] text-white/80">{p.i}</i>
                <div>
                  <b className="block font-semibold text-ink">{p.t}</b>
                  {p.d}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-strip">
            AI provider: Anthropic · Server connection pending
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] shadow-[0_40px_120px_-60px_rgba(255,255,255,.2)] backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
            <div className="flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-ink">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/[0.05] text-base text-white/90">
                ⌘
              </span>
              TECHSOLVE / AI ASSISTANT
            </div>
            <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <span className="mr-1.5 inline-block h-[7px] w-[7px] rounded-full bg-white/80 align-middle" />
              Preview mode
            </span>
          </div>

          <div ref={boxRef} aria-live="polite" className="flex h-[290px] flex-col gap-3.5 overflow-y-auto scroll-smooth p-5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[91%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[13px] leading-[1.7] ${
                  m.kind === 'bot' ? 'self-start rounded-tl-md border border-white/10 bg-white/[0.05] text-ink' : 'self-end rounded-tr-md border border-white/25 bg-white/15 text-white backdrop-blur-xl'
                }`}
                style={{ animation: 'message-in .28s ease both', overflowWrap: 'anywhere' }}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 px-4 pb-3.5">
            {suggestions.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setInput(s.prompt);
                }}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="px-5 pb-3 text-[10px] leading-[1.5] text-strip">
            Preview only — no AI request is sent yet. Never enter passwords, API keys, or private information.
          </div>

          <form onSubmit={onSubmit} className="flex gap-2 border-t border-white/10 bg-black/30 p-3.5">
            <input
              type="text"
              maxLength={1200}
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your technical problem…"
              aria-label="Describe your technical problem"
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/30 px-4 py-3 text-[13px] text-ink outline-none transition-shadow placeholder:text-strip focus:border-white/40"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="pill px-6 text-[13px]"
            >
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
