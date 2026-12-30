import { useCallback, useEffect, useRef, useState } from "react";
import { Chat } from "./Chat";
import { Icon } from "./ChatCards";
import { PeekMascot, type MascotHandle } from "./PeekMascot";
import "./growth-monster.css";

/** Below this height the chat uses its compact layout. */
const SHORT = 640;

/** The chat button in the corner and the window it opens. The page stays usable while the chat is open. */
export default function GrowthMonster() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const mascot = useRef<MascotHandle>(null);

  // The mascot and the window wait until the page itself has loaded.
  useEffect(() => {
    let idle = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const go = () => setReady(true);
    const soon = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(go, { timeout: 3000 });
      else timer = setTimeout(go, 1200);
    };
    if (document.readyState === "complete") soon();
    else window.addEventListener("load", soon, { once: true });
    return () => {
      window.removeEventListener("load", soon);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);

  const show = () => {
    setReady(true);
    setOpen(true);
  };
  const close = useCallback(() => {
    setOpen(false);
    mascot.current?.peek(0.1);
  }, []);

  // Give focus back to the button once it is visible again.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) launcher.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented && !e.isComposing) close();
    };
    window.addEventListener("keydown", onKey);

    // A phone keyboard covers the page without resizing it, so the window is fitted to what is left.
    const view = window.visualViewport;
    const fit = () => {
      const el = root.current;
      if (!el || !view || view.scale > 1.01) return; // leave it alone while the visitor zooms in
      el.style.setProperty("--view", `${view.height}px`);
      el.style.setProperty("--keys", `${Math.max(0, window.innerHeight - view.height - view.offsetTop)}px`);
      el.classList.toggle("gm-short", view.height <= SHORT);
    };
    fit();
    view?.addEventListener("resize", fit);
    view?.addEventListener("scroll", fit);
    return () => {
      window.removeEventListener("keydown", onKey);
      view?.removeEventListener("resize", fit);
      view?.removeEventListener("scroll", fit);
    };
  }, [open, close]);

  // The open state is a data attribute because React would otherwise wipe the class set in fit().
  return (
    <div ref={root} className="gm" data-open={open}>
      <button
        ref={launcher}
        type="button"
        className="gm-launch"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Ask Growth Monster"
        onClick={show}
        onPointerEnter={() => mascot.current?.wave()}
      >
        <PeekMascot ref={mascot} active={ready && !open} />
        <span className="gm-say">Ask Growth Monster</span>
        <span className="gm-dot" aria-hidden="true"><Icon name="chat" /></span>
      </button>
      {ready && <Chat open={open} onClose={close} />}
    </div>
  );
}
