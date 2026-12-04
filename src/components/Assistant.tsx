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
    <section id="assistant" className="mx-auto max-w-[1180px] px-5 pb-28 pt-24">
      <div className="grid items-center gap-8 md:grid-cols-[.82fr_1.18fr] md:gap-10">
        <div>
          <div className="mb-3.5 font-display text-xs font-semibold tracking-[0.16em] text-lime">03 / TECHSOLVE INTELLIGENCE</div>
          <h2 className="max-w-[10em] font-display text-[clamp(2rem,1.2rem+3vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.02em]">
            Bring the problem.
            <br />
            <span className="text-glow-grad">Leave with a plan.</span>
          </h2>
          <p className="mt-5 max-w-[36em] text-white/65">
            A technical problem-solving assistant built to reason through the issue, identify the likely root cause, and give you
            a practical first-pass solution — not a pile of generic suggestions.
          </p>
          <div className="mt-6 grid gap-3">
            {[
              { i: '✳', t: 'Root-cause first', d: 'Understand why the issue is happening before applying a fix.' },
              { i: '↳', t: 'Actionable steps', d: 'Clear ordered instructions, with code examples when relevant.' },
              { i: '✓', t: 'Verification included', d: 'Know how to confirm the fix worked and what to check next.' },
            ].map((p) => (
              <div key={p.t} className="flex items-start gap-3 text-sm text-white/65">
                <i className="not-italic text-[17px] text-lime">{p.i}</i>
                <div>
                  <b className="block font-semibold text-white">{p.t}</b>
                  {p.d}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 font-mono text-[10px] tracking-[0.04em] text-white/65">AI PROVIDER: ANTHROPIC · SERVER CONNECTION PENDING</div>
        </div>

        <div className="overflow-hidden rounded-[22px] border border-lime/35 bg-ink-800/85 shadow-[0_30px_90px_-48px_rgba(158,240,26,.53),0_24px_70px_rgba(0,0,0,.53)] backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.025] px-5 py-4">
            <div className="flex items-center gap-3 font-display text-[13px] font-bold tracking-[0.07em]">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-xl border border-lime/50 bg-lime/10 text-lg text-lime">
                ⌘
              </span>
              TECHSOLVE / AI ASSISTANT
            </div>
            <span className="whitespace-nowrap font-mono text-[10px] text-lime">
              <span className="mr-1.5 inline-block h-[7px] w-[7px] rounded-full bg-lime align-middle shadow-[0_0_10px_#9ef01a]" />
              PREVIEW MODE
            </span>
          </div>

          <div ref={boxRef} aria-live="polite" className="flex h-[290px] flex-col gap-3.5 overflow-y-auto scroll-smooth p-5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[91%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[13px] leading-[1.7] ${
                  m.kind === 'bot'
                    ? 'self-start rounded-tl-md border border-lime/20 bg-lime/[0.075]'
                    : 'self-end rounded-tr-md bg-lime text-ink-950'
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
                className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[11px] text-white/65 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime hover:text-lime"
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="px-5 pb-3 text-[10px] leading-[1.5] text-white/65">
            Preview only — no AI request is sent yet. Never enter passwords, API keys, or private information.
          </div>

          <form onSubmit={onSubmit} className="flex gap-2 border-t border-white/10 bg-black/10 p-3.5">
            <input
              type="text"
              maxLength={1200}
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your technical problem…"
              aria-label="Describe your technical problem"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/25 px-3.5 py-3 text-[13px] text-white outline-none transition-shadow focus:border-lime/65 focus:shadow-[0_0_0_3px_rgba(158,240,26,.08)]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="rounded-xl bg-lime px-5 font-bold text-ink-950 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(158,240,26,.33)]"
            >
              Send <span aria-hidden="true">&nearr;</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
