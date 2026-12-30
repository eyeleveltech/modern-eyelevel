import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { freeTools, type FreeToolSlug } from "@/data/freeTools";
import { BOT_NAME, HELLO, QUESTION, STARTERS } from "@/lib/growth-monster/bot";
import type { Mood } from "@/lib/growth-monster/monster";
import { BookCard, Chips, DetailsForm, DoneCard, HelpChips, Icon, ServicesCard, ToolCard, WelcomeRows, Words, WorkDeck, type Details } from "./ChatCards";
import { PeekMascot, type MascotHandle, type Point } from "./PeekMascot";

type Extra = { card?: "services" | "work" | "book" | "form" | "done"; chips?: string[] };
type Line = Extra & {
  from: "bot" | "you";
  text: string;
  /** What the "done" card says. */
  note?: string;
  /** Set on a reply that failed. "retry" also offers to send the question again. */
  failed?: "retry" | "contact";
};

const STORE = "growth-monster-2";
const LOST = "Sorry, I lost the connection. Please try again.";
const DETAILS = "Take my details instead";
const LIKE_THIS = "I want something like this";

/** What the window adds under the reply to its own suggested questions. */
const EXTRAS: Record<string, Extra> = {
  [STARTERS[0]]: { card: "services" },
  [STARTERS[1]]: { chips: [STARTERS[2], STARTERS[3]] },
  [STARTERS[2]]: { card: "work", chips: [LIKE_THIS] },
  [STARTERS[3]]: { card: "book" },
  [LIKE_THIS]: { card: "book" },
};

/** The hint shows that people can write in their own language. */
const HINTS = ["Type your question", "உங்கள் கேள்வியை எழுதுங்கள்", "अपना सवाल लिखें"];

const LINK = /https:\/\/(?:www\.)?theeyelevelstudio\.com\/(booking|tools\/([a-z-]+))\/?(?![\w/-])/g;

/** The cards a reply's links turn into: "book", or the address of a free tool. */
function cardsIn(text: string): string[] {
  const found = [...text.matchAll(LINK)].map((m) => m[2] ?? "book");
  return [...new Set(found)].filter((c) => c === "book" || c in freeTools);
}

/** Leaves out links that stand on a line of their own, once a card shows them. */
function withoutCardLinks(text: string, cards: string[]): string {
  if (!cards.length) return text;
  return text
    .split("\n")
    .filter((line) => line.replace(LINK, "").replace(/[\s\-.:•*]/g, "") || !cardsIn(line).some((c) => cards.includes(c)))
    .join("\n")
    .trim();
}

/** Turns EyeLevel web addresses, the email and the phone number into links. Everything else stays text. */
function linkify(text: string): ReactNode[] {
  const parts = text.split(/(https:\/\/(?:www\.)?theeyelevelstudio\.com(?:\/[\w\-/]*)?|hello@eyelevelstudio\.in|\+91 97890 99499)/g);
  return parts.map((p, i) => {
    if (i % 2 === 0) return p;
    if (p.startsWith("https")) return <a key={i} href={p} target="_blank" rel="noopener">{p.replace(/^https:\/\/(www\.)?/, "")}</a>;
    return <a key={i} href={p.includes("@") ? `mailto:${p}` : "tel:+919789099499"}>{p}</a>;
  });
}

const isStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Chat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [draft, setDraft] = useState("");
  const [mood, setMood] = useState<Mood>("idle");
  const [busy, setBusy] = useState(false);
  const [hint, setHint] = useState(0);
  const session = useRef<string>();
  const request = useRef<AbortController>();
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const mascot = useRef<MascotHandle>(null);
  const caret = useRef<Point | null>(null);
  const follow = useRef(true);
  const chatting = lines.length > 0;

  // Keep the chat when the visitor moves to another page of the site.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "null");
      if (Array.isArray(saved?.lines) && saved.lines.length) {
        setLines(saved.lines);
        session.current = saved.session;
      }
    } catch {
      // Storage can be blocked. The chat still works, it just isn't kept.
    }
    return () => request.current?.abort();
  }, []);

  useEffect(() => {
    if (busy || !lines.length) return;
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ lines, session: session.current }));
    } catch {
      // Storage may be disabled for the current browser session.
    }
  }, [lines, busy]);

  // Go to the newest message, but never past the first line of a long reply.
  useEffect(() => {
    const el = log.current;
    if (!el || !lines.length || !follow.current) return;
    const bots = el.querySelectorAll<HTMLElement>(".gm-bot");
    const lastBot = lines[lines.length - 1].text ? bots[bots.length - 1] : undefined;
    const top = lastBot ? lastBot.offsetTop - el.offsetTop - 14 : Infinity;
    el.scrollTo({ top: Math.min(el.scrollHeight - el.clientHeight, top), behavior: isStill() ? "auto" : "smooth" });
  }, [lines, busy]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (open && !wasOpen.current) {
      mascot.current?.peek(0.18, chatting);
      // On phones, focusing the message box would bring up the keyboard straight away.
      (window.innerWidth > 560 ? input.current : closeButton.current)?.focus({ preventScroll: true });
    }
    wasOpen.current = open;
  }, [open, chatting]);

  useEffect(() => {
    if (mood !== "happy") return;
    const t = setTimeout(() => setMood("idle"), 900);
    return () => clearTimeout(t);
  }, [mood]);

  useEffect(() => {
    if (!open || chatting || isStill()) return;
    const t = setInterval(() => {
      if (document.activeElement !== input.current) setHint((h) => (h + 1) % HINTS.length);
    }, 3200);
    return () => clearInterval(t);
  }, [open, chatting]);

  const editLast = useCallback((change: Partial<Line>) => setLines((l) => [...l.slice(0, -1), { ...l[l.length - 1], ...change }]), []);

  function stop() {
    request.current?.abort();
    request.current = undefined;
    setBusy(false);
    setMood("idle");
    setLines((l) => (l.length && !l[l.length - 1].text ? l.slice(0, -1) : l));
    input.current?.focus({ preventScroll: true });
  }

  function restart() {
    stop();
    session.current = undefined;
    setLines([]);
    setDraft("");
    try {
      sessionStorage.removeItem(STORE);
    } catch {
      // Nothing was kept.
    }
  }

  async function send(message: string) {
    message = message.trim();
    if (!message || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    follow.current = true;
    setBusy(true);
    setMood("thinking");
    setLines((l) => [...l, { from: "you", text: message }, { from: "bot", text: "" }]);
    let reply = "";
    let canRetry = true;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session: session.current, message }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        canRetry = res.status !== 429;
        throw new Error((await res.json().catch(() => null))?.error);
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";
      let finished = false;
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += value;
        const rows = buffer.split("\n");
        buffer = rows.pop()!;
        for (const row of rows) {
          const event = JSON.parse(row);
          if (event.type === "session") session.current = event.id;
          if (event.type === "text") {
            reply += event.text;
            setMood("talking");
            if (!controller.signal.aborted) editLast({ text: reply });
          }
          if (event.type === "error") throw new Error(event.error);
          if (event.type === "done") finished = true;
        }
      }
      if (!finished || !reply) throw new Error();
      editLast(EXTRAS[message] ?? {});
      setMood("happy");
    } catch (err) {
      if (controller.signal.aborted) return;
      const note = (err instanceof Error && !(err instanceof TypeError) && err.message) || LOST;
      editLast({ text: reply ? `${reply}\n\n${note}` : note, failed: canRetry ? "retry" : "contact" });
      setMood("sorry");
    } finally {
      if (request.current === controller) {
        request.current = undefined;
        setBusy(false);
      }
    }
  }

  /** Suggested questions disappear when picked, so the focus goes to the message box (not on phones: keyboard). */
  function pick(question: string) {
    if (window.innerWidth > 560) input.current?.focus({ preventScroll: true });
    void send(question);
  }

  function retry() {
    const question = lines.findLast((l) => l.from === "you")?.text;
    if (!question) return;
    setLines((l) => l.slice(0, -2));
    pick(question);
  }

  function askDetails() {
    if (request.current) return;
    follow.current = true;
    setMood("happy");
    setLines((l) => [
      ...l.map((line) => (line.card === "form" ? { ...line, card: undefined } : line)),
      { from: "you", text: DETAILS },
      { from: "bot", text: "Sure. Three quick questions and the team will get in touch.", card: "form" },
    ]);
  }

  async function sendDetails(details: Details): Promise<string | undefined> {
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session: session.current, details }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) return body?.error || LOST;
      session.current = body?.session ?? session.current;
    } catch {
      return LOST;
    }
    const note = `Thanks, ${details.name.split(" ")[0]}. The team has your details and will get in touch.`;
    follow.current = true;
    setLines((l) => l.map((line) => (line.card === "form" ? { ...line, card: "done", note, chips: [STARTERS[2]] } : line)));
    mascot.current?.wave();
    input.current?.focus({ preventScroll: true });
    return undefined;
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return stop();
    if (!draft.trim()) return;
    caret.current = null;
    void send(draft);
    setDraft("");
  }

  /** The mascot reads along with what is being typed. */
  function watchCaret(el: HTMLTextAreaElement) {
    const box = el.getBoundingClientRect();
    const ruler = document.createElement("canvas").getContext("2d");
    if (!ruler) return;
    ruler.font = getComputedStyle(el).font;
    const width = ruler.measureText(el.value.split("\n").pop() ?? "").width;
    caret.current = [box.left + Math.min(width, box.width), box.top + box.height / 2];
  }

  const last = lines.length - 1;
  /** Each card shows once, under the latest reply that mentions it. */
  const cards = lines.map((l) => (l.from === "bot" && !l.failed ? [...new Set([...(l.card === "book" ? ["book"] : []), ...cardsIn(l.text)])] : []));
  const shown = cards.map((own, i) => own.filter((c) => !cards.some((later, j) => j > i && later.includes(c))));

  return (
    <div className={`gm-win ${chatting ? "gm-chatting" : ""} ${busy ? "gm-busy" : ""}`}>
      <PeekMascot ref={mascot} active={open} mood={mood} caret={caret} />
      <div className="gm-panel" role="dialog" aria-label={BOT_NAME}>
        <header className="gm-head">
          <div className="gm-who">
            <strong>{BOT_NAME}</strong>
            <small>{mood === "thinking" ? "Thinking…" : "EyeLevel’s AI assistant"}</small>
          </div>
          <div className="gm-tools">
            <button type="button" className="gm-again" aria-label="Start a new chat" title="Start a new chat" onClick={restart}><Icon name="write" /></button>
            <button type="button" className="gm-shut" aria-label="Close chat" title="Close chat" ref={closeButton} onClick={onClose}><Icon name="close" /></button>
          </div>
        </header>

        <div
          ref={log}
          className="gm-log"
          role="log"
          aria-live="polite"
          aria-busy={busy}
          aria-label="Conversation"
          tabIndex={0}
          onWheel={() => (follow.current = false)}
          onTouchMove={() => (follow.current = false)}
        >
          {!chatting && open && (
            <div className="gm-hello">
              <p><Words text={HELLO} /></p>
              <h2><Words text={QUESTION} from={4} /></h2>
              <WelcomeRows ask={pick} />
            </div>
          )}
          {lines.map((l, i) => {
            if (l.from === "you") return <div key={i} className="gm-me">{l.text}</div>;
            const writing = busy && i === last;
            if (!l.text) return <div key={i} className="gm-wait">Thinking</div>;
            return (
              <Reply key={i} text={l.text} writing={writing} cards={shown[i]}>
                {!writing && (
                  <>
                    {l.card === "services" && <ServicesCard ask={pick} />}
                    {l.card === "work" && <WorkDeck />}
                    {l.card === "form" && <DetailsForm onSend={sendDetails} />}
                    {l.card === "done" && <DoneCard>{l.note}</DoneCard>}
                    {shown[i].map((c) => (c === "book" ? <BookCard key={c} onDetails={askDetails} /> : <ToolCard key={c} slug={c as FreeToolSlug} />))}
                    {i === last && l.failed && <HelpChips retry={l.failed === "retry" ? retry : undefined} />}
                    {i === last && l.chips && <Chips items={l.chips} ask={pick} />}
                  </>
                )}
              </Reply>
            );
          })}
        </div>

        <div className="gm-ask">
          <form onSubmit={submit}>
            <textarea
              ref={input}
              rows={1}
              maxLength={1500}
              value={draft}
              aria-label="Your message"
              placeholder={HINTS[chatting ? 0 : hint]}
              onChange={(e) => {
                setDraft(e.target.value);
                watchCaret(e.target);
              }}
              onFocus={() => setHint(0)}
              onBlur={() => (caret.current = null)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
                e.preventDefault();
                if (!busy) submit(e);
              }}
            />
            <button className="gm-send" aria-label={busy ? "Stop the reply" : "Send"} disabled={!busy && !draft.trim()}>
              <Icon name="send" className="gm-up" />
              <Icon name="stop" className="gm-stop" />
            </button>
          </form>
        </div>
        <p className="gm-note">
          {chatting ? (
            <>AI can make mistakes. <a href="/privacy-policy" target="_blank" rel="noopener">Privacy policy</a></>
          ) : (
            <>AI assistant, so it can make mistakes. By chatting, you accept our <a href="/privacy-policy" target="_blank" rel="noopener">privacy policy</a>.</>
          )}
        </p>
      </div>
    </div>
  );
}

/** One reply. While it is being written its words fade in and a half-written link stays hidden. */
function Reply({ text, writing, cards, children }: { text: string; writing: boolean; cards: string[]; children: ReactNode }) {
  if (!writing) {
    return (
      <>
        <div className="gm-bot">{linkify(withoutCardLinks(text, cards))}</div>
        {children}
      </>
    );
  }
  const visible = withoutCardLinks(text.replace(/(^|\n)[\s\-•]*https:\/\/\S*$/, ""), cards);
  const word: CSSProperties = { whiteSpace: "pre-wrap", display: "inline" };
  return <div className="gm-bot">{(visible.match(/\s*\S+\s*/g) ?? []).map((w, i) => <span key={i} className="gm-w" style={word}>{w}</span>)}</div>;
}
