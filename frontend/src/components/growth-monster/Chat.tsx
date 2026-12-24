import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Close, Title } from "@radix-ui/react-dialog";
import { BOT_NAME, GREETING, STARTERS } from "@/lib/growth-monster/bot";
import { FACES, type Mood } from "@/lib/growth-monster/monster";
import blink from "@/assets/growth-monster/blink.webp";
import idle from "@/assets/growth-monster/idle.webp";
import sorry from "@/assets/growth-monster/sorry.webp";
import talking from "@/assets/growth-monster/talking.webp";
import thinking from "@/assets/growth-monster/thinking.webp";

type Line = { from: "bot" | "you"; text: string };
const STORE = "growth-monster";
const FIRST: Line[] = [{ from: "bot", text: GREETING }];
const images = { blink, idle, sorry, talking, thinking };

function Monster({ mood, className }: { mood: Mood; className: string }) {
  return (
    <span className={className} aria-hidden="true">
      <span className={`gm ${mood}`}>
        {FACES.map((face) => <img key={face} className={face} src={images[face]} alt="" />)}
      </span>
    </span>
  );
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

export function Chat() {
  const [lines, setLines] = useState<Line[]>(FIRST);
  const [draft, setDraft] = useState("");
  const [mood, setMood] = useState<Mood>("idle");
  const [busy, setBusy] = useState(false);
  const session = useRef<string | undefined>(undefined);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController>();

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
    log.current?.scrollTo({ top: log.current.scrollHeight });
    if (busy || lines === FIRST) return;
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ lines, session: session.current }));
    } catch {
      // Storage may be disabled for the current browser session.
    }
  }, [lines, busy]);

  useEffect(() => {
    if (mood !== "happy") return;
    const t = setTimeout(() => setMood("idle"), 1600);
    return () => clearTimeout(t);
  }, [mood]);

  async function send(message: string) {
    message = message.trim();
    if (!message || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setDraft("");
    setMood("thinking");
    setLines((l) => [...l, { from: "you", text: message }, { from: "bot", text: "" }]);
    let reply = "";
    const show = (text: string) => setLines((l) => [...l.slice(0, -1), { from: "bot", text }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session: session.current, message }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) throw new Error((await res.json().catch(() => null))?.error);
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
            show(reply);
          }
          if (event.type === "error") throw new Error(event.error);
          if (event.type === "done") finished = true;
        }
      }
      if (!finished || !reply) throw new Error();
      setMood("happy");
    } catch (err) {
      if (controller.signal.aborted) return;
      const note = (err instanceof Error && !(err instanceof TypeError) && err.message) || "Sorry, I lost the connection. Please try again.";
      show(reply ? `${reply}\n\n${note}` : note);
      setMood("sorry");
    } finally {
      request.current = undefined;
      if (!controller.signal.aborted) {
        setBusy(false);
        input.current?.focus();
      }
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void send(draft);
  };

  return (
    <div className="chat">
      <header>
        <Monster mood={mood} className="face" />
        <div>
          <Title asChild>
            <h2>{BOT_NAME}</h2>
          </Title>
          <p>{mood === "thinking" ? "Thinking…" : "EyeLevel's AI assistant"}</p>
        </div>
        <Close type="button" className="close" aria-label="Close chat">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </Close>
      </header>
      <div className="log" ref={log} role="log" aria-live="polite" aria-busy={busy}>
        {lines.length === 1 && <Monster mood={mood} className="hero" />}
        {lines.map((l, i) => (
          <div key={i} className={`line ${l.from}`}>
            {l.text ? linkify(l.text) : <span className="dots" aria-label="Thinking"><i /><i /><i /></span>}
          </div>
        ))}
        {lines.length === 1 && (
          <div className="starters">
            {STARTERS.map((s) => <button type="button" key={s} onClick={() => send(s)}>{s}</button>)}
          </div>
        )}
      </div>
      <form onSubmit={submit}>
        <textarea
          ref={input}
          rows={1}
          maxLength={1500}
          value={draft}
          aria-label="Your message"
          placeholder="Type your question"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
          }}
        />
        <button type="submit" aria-label="Send" disabled={busy || !draft.trim()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
        </button>
      </form>
      <p className="note">
        AI assistant, so it can make mistakes. By chatting, you accept our{" "}
        <a href="/privacy-policy" target="_blank" rel="noopener">privacy policy</a>.
      </p>
    </div>
  );
}
