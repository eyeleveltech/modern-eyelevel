import { useEffect, useRef, useState, type FormEvent, type PointerEvent, type ReactNode } from "react";
import { freeTools, type FreeToolSlug } from "@/data/freeTools";
import { STARTERS } from "@/lib/growth-monster/bot";

const ICONS = {
  chat: <path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4.5 19.5l1.4-4.3A7.5 7.5 0 1 1 20 11.5z" />,
  layers: <path d="M12 3.5l8.5 4.7-8.5 4.7-8.5-4.7zM3.5 13l8.5 4.7 8.5-4.7" />,
  chart: <path d="M3.5 17l6-6 4 4 7-8M15.5 7h5v5" />,
  play: <><rect x="3.5" y="5" width="17" height="14" rx="3.5" /><path d="M10.5 9.5l4 2.5-4 2.5z" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="15" rx="3.5" /><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4" /></>,
  right: <path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5" />,
  left: <path d="M19 12H5M10.5 6.5L5 12l5.5 5.5" />,
  out: <path d="M7 17L17 7M9 7h8v8" />,
  retry: <path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4.5H9" />,
  bot: <><rect x="4.5" y="8.5" width="15" height="11" rx="3.5" /><path d="M12 8.5V5M9.5 13v2M14.5 13v2" /></>,
  code: <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5" />,
  tool: <path d="M5 19.5V12M12 19.5v-15M19 19.5V9" />,
  write: <path d="M12 20h8M16.5 4a2.1 2.1 0 0 1 3 3L8 18.5 4 20l1.5-4z" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  send: <path d="M12 19V5M6 11l6-6 6 6" />,
  stop: <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" />,
};

export function Icon({ name, className = "" }: { name: keyof typeof ICONS; className?: string }) {
  return <svg className={`gm-i ${className}`} viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;
}

type Ask = (question: string) => void;
type Vars = React.CSSProperties & Record<`--${string}`, string | number>;
const nth = (n: number): Vars => ({ "--n": n });
const newTab = { target: "_blank", rel: "noopener" };

/** Text whose words rise in one after another. */
export function Words({ text, from = 0 }: { text: string; from?: number }) {
  return <>{text.split(" ").map((w, i) => <span key={i} className="gm-w" style={nth(i + from)}>{w} </span>)}</>;
}

interface Row { icon: keyof typeof ICONS; ask: string; label: string; line?: string; tag?: string }

const WELCOME: Row[] = (["layers", "chart", "play", "calendar"] as const).map((icon, i) => ({ icon, ask: STARTERS[i], label: STARTERS[i] }));
const SERVICES: Row[] = [
  { icon: "bot", ask: "Tell me about AI agents", label: "AI agents", line: "They do the repeat work for you", tag: "Star service" },
  { icon: "chart", ask: "Tell me about marketing", label: "Marketing", line: "Ads, social media, SEO and events" },
  { icon: "play", ask: "Tell me about AI video", label: "AI and video", line: "Ad films, reels and product videos" },
  { icon: "code", ask: "Tell me about websites and apps", label: "Technology", line: "Websites, apps, games and CRMs" },
];

/** Questions to pick from. One highlight slides to the row under the pointer or in focus. */
function Rows({ rows, ask }: { rows: Row[]; ask: Ask }) {
  const [lit, setLit] = useState({ top: 0, height: 0, on: false });
  const light = (el: HTMLElement) => {
    const li = el.closest("li")!;
    setLit({ top: li.offsetTop, height: li.offsetHeight, on: true });
  };
  const off = () => setLit((l) => ({ ...l, on: false }));
  return (
    <ul className="gm-rows" onPointerLeave={off} onBlur={off}>
      <li
        className="gm-lit"
        aria-hidden="true"
        style={{ transform: `translateY(${lit.top}px)`, height: lit.height, opacity: lit.on ? 1 : 0 }}
      />
      {rows.map((r, i) => (
        <li key={r.ask} style={nth(i)}>
          <button type="button" onClick={() => ask(r.ask)} onPointerEnter={(e) => light(e.currentTarget)} onFocus={(e) => light(e.currentTarget)}>
            <Icon name={r.icon} />
            <span className="gm-t">
              {r.label}
              {r.tag && <span className="gm-star">{r.tag}</span>}
              {r.line && <small>{r.line}</small>}
            </span>
            <Icon name="right" className="gm-ar" />
          </button>
        </li>
      ))}
    </ul>
  );
}

export const WelcomeRows = ({ ask }: { ask: Ask }) => <Rows rows={WELCOME} ask={ask} />;
export const ServicesCard = ({ ask }: { ask: Ask }) => <div className="gm-card gm-list"><Rows rows={SERVICES} ask={ask} /></div>;

export function Chips({ items, ask }: { items: string[]; ask: Ask }) {
  return (
    <div className="gm-chips">
      {items.map((q, i) => <button type="button" key={q} style={nth(i)} onClick={() => ask(q)}>{q}</button>)}
    </div>
  );
}

export function HelpChips({ retry }: { retry?: () => void }) {
  return (
    <div className="gm-chips">
      {retry && <button type="button" onClick={retry}><Icon name="retry" />Try again</button>}
      <a style={nth(1)} href="https://wa.me/919789099499" {...newTab}>WhatsApp us</a>
      <a style={nth(2)} href="tel:+919789099499">Call us</a>
    </div>
  );
}

export function BookCard({ onDetails }: { onDetails: () => void }) {
  return (
    <div className="gm-card">
      <h3>Book a free 30-minute call</h3>
      <p>We’ll ask about your business, tell you what we see, and say honestly whether we’re the right fit.</p>
      <div className="gm-acts">
        <a className="gm-go" href="/booking" {...newTab}>Pick a slot <Icon name="right" /></a>
        <button type="button" className="gm-quiet" onClick={onDetails}>Leave my details</button>
      </div>
    </div>
  );
}

export function ToolCard({ slug }: { slug: FreeToolSlug }) {
  return (
    <a className="gm-card gm-linked" href={`/tools/${slug}/`} {...newTab}>
      <Icon name="tool" />
      <span>{freeTools[slug].name}<small>{freeTools[slug].line}</small></span>
      <Icon name="out" />
    </a>
  );
}

const WORK = [
  { slug: "tnpa-social-media", image: "tnppl-season-2", name: "Tamil Nadu Pickleball Association", line: "Live league coverage on Instagram" },
  { slug: "vilaasa-estates", image: "vilaasa-estates", name: "Vilaasa Estates", line: "A two-market property website with live listings" },
  { slug: "da-one-sports", image: "da-one-sports", name: "Da One Sports", line: "Meta lead ads for a cricket academy launch" },
];

/** Projects as a small pile of cards: swipe, use the buttons, or press the arrow keys. */
export function WorkDeck() {
  const [at, setAt] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [drag, setDrag] = useState<number | null>(null);
  const start = useRef<number | null>(null);
  const moved = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const go = (step: number) => {
    if (leaving) return;
    const land = () => {
      setLeaving(false);
      setAt((i) => (i + step + WORK.length) % WORK.length);
    };
    if (step < 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return land();
    setLeaving(true);
    timer.current = setTimeout(land, 190);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (start.current === null) return;
    moved.current = e.clientX - start.current;
    if (Math.abs(moved.current) <= 4) return;
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
    setDrag(moved.current);
  };
  const end = () => {
    if (start.current === null) return;
    start.current = null;
    setDrag(null);
    if (Math.abs(moved.current) > 60) go(moved.current < 0 ? 1 : -1);
  };

  return (
    <div
      className="gm-deck"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div
        className="gm-pile"
        onPointerDown={(e) => {
          start.current = e.clientX;
          moved.current = 0;
        }}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onClickCapture={(e) => {
          if (Math.abs(moved.current) > 4) e.preventDefault();
        }}
      >
        {WORK.map((w, i) => {
          const back = (i - at + WORK.length) % WORK.length;
          const transform = back
            ? `translateY(${back * -13}px) scale(${1 - back * 0.055})`
            : leaving
              ? "translateX(-116%) rotate(-7deg)"
              : drag !== null
                ? `translateX(${drag}px) rotate(${drag / 26}deg)`
                : "translateY(0) scale(1)";
          return (
            <a
              key={w.slug}
              href={`/case-studies/${w.slug}`}
              {...newTab}
              draggable={false}
              className={!back && drag !== null ? "gm-drag" : undefined}
              tabIndex={back ? -1 : 0}
              aria-hidden={back > 0}
              style={{ zIndex: WORK.length - back, transform, opacity: !back && leaving ? 0 : 1 - back * 0.3, pointerEvents: back ? "none" : undefined }}
            >
              <img src={`/home/work/${w.image}.webp`} alt="" draggable={false} />
              <div><strong>{w.name}</strong><small>{w.line}</small></div>
            </a>
          );
        })}
      </div>
      <div className="gm-turn">
        <span aria-live="polite">{at + 1} of {WORK.length}</span>
        <button type="button" aria-label="Previous project" onClick={() => go(-1)}><Icon name="left" /></button>
        <button type="button" aria-label="Next project" onClick={() => go(1)}><Icon name="right" /></button>
      </div>
    </div>
  );
}

export interface Details { name: string; reach: string; need: string }

const STEPS: { key: keyof Details; label: string; autoComplete: string; hint: string; max: number; check: (v: string) => string }[] = [
  { key: "name", label: "What’s your name?", autoComplete: "name", hint: "Your name", max: 120, check: (v) => (v ? "" : "Enter your name.") },
  {
    key: "reach",
    label: "How can we reach you?",
    autoComplete: "tel",
    hint: "Phone, WhatsApp or email",
    max: 200,
    check: (v) => (/\S+@\S+\.\S+/.test(v) || v.replace(/\D/g, "").length >= 8 ? "" : "Enter a phone number with 8 or more digits, or an email."),
  },
  { key: "need", label: "What do you need?", autoComplete: "off", hint: "More leads, a new website…", max: 1000, check: (v) => (v ? "" : "Tell us in a few words.") },
];

/** Asks for the visitor's details one question at a time. `onSend` returns an error message, or nothing when saved. */
export function DetailsForm({ onSend }: { onSend: (details: Details) => Promise<string | undefined> }) {
  const [at, setAt] = useState(0);
  const [got, setGot] = useState<Details>({ name: "", reach: "", need: "" });
  const [error, setError] = useState({ text: "", field: false, count: 0 });
  const [back, setBack] = useState(false);
  const [sending, setSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const first = useRef(true);
  const step = STEPS[at];
  const last = at === STEPS.length - 1;

  useEffect(() => {
    if (first.current) first.current = false;
    else input.current?.focus({ preventScroll: true });
  }, [at]);

  const go = (to: number) => {
    setBack(to < at);
    setError({ text: "", field: false, count: 0 });
    setAt(to);
  };
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const text = step.check(got[step.key].trim());
    if (text) {
      setError((prev) => ({ text, field: true, count: prev.count + 1 }));
      input.current?.focus();
      return;
    }
    if (!last) return go(at + 1);
    setSending(true);
    const failed = await onSend({ name: got.name.trim(), reach: got.reach.trim(), need: got.need.trim() });
    if (!failed) return;
    setSending(false);
    setError((prev) => ({ text: failed, field: false, count: prev.count + 1 }));
  }

  return (
    <form className="gm-card gm-steps" noValidate aria-label="Your details" onSubmit={submit} style={{ "--p": (at + 1) / STEPS.length } as Vars}>
      <div className="gm-bar"><i /></div>
      <div key={step.key} className={`gm-step ${back ? "gm-back" : ""}`}>
        <label htmlFor={`gm-${step.key}`}>{step.label}</label>
        <input
          ref={input}
          id={`gm-${step.key}`}
          name={step.key}
          autoComplete={step.autoComplete}
          placeholder={step.hint}
          maxLength={step.max}
          value={got[step.key]}
          aria-describedby="gm-bad"
          aria-invalid={error.field || undefined}
          className={error.field ? (error.count % 2 ? "gm-shake" : "gm-shake2") : undefined}
          onChange={(e) => {
            setGot({ ...got, [step.key]: e.target.value });
            if (error.text) setError({ text: "", field: false, count: error.count });
          }}
        />
        <p className="gm-bad" id="gm-bad" role="alert">{error.text}</p>
        <div className="gm-acts">
          <button className="gm-go" aria-disabled={sending}>{sending ? "Sending…" : last ? "Send my details" : "Next"} <Icon name="right" /></button>
          {at > 0 && !sending && <button type="button" className="gm-quiet" onClick={() => go(at - 1)}>Back</button>}
        </div>
      </div>
    </form>
  );
}

export function DoneCard({ children }: { children: ReactNode }) {
  return (
    <div className="gm-card gm-done" role="status">
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="20" pathLength="1" />
        <path d="M14 22.5l5.5 5.5L30.5 17" pathLength="1" />
      </svg>
      <p>{children}</p>
    </div>
  );
}
