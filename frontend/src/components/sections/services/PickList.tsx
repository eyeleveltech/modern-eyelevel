"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { serviceCatalog, starService } from "@/data/serviceCatalog";

const WHATSAPP_URL = "https://wa.me/919789099499";
/** Every service in page order, so the message lists them in that order too. */
const ALL_NAMES = [starService.name, ...serviceCatalog.map(({ name }) => name)];

const PickContext = createContext<{
  picked: ReadonlySet<string>;
  toggle: (name: string) => void;
}>({ picked: new Set(), toggle: () => {} });

/**
 * Holds the services a visitor ticks and turns them into a WhatsApp message.
 * Nothing is stored or sent from the page itself.
 */
export function PickList({ children }: { children: ReactNode }) {
  const [picked, setPicked] = useState<ReadonlySet<string>>(() => new Set());
  const names = ALL_NAMES.filter((name) => picked.has(name));

  const value = useMemo(
    () => ({
      picked,
      toggle: (name: string) =>
        setPicked((current) => {
          const next = new Set(current);
          if (!next.delete(name)) next.add(name);
          return next;
        }),
    }),
    [picked],
  );

  const message = `Hi EyeLevel, I need help with:\n- ${names.join("\n- ")}`;
  const count =
    names.length === ALL_NAMES.length
      ? `The lot. All ${names.length}.`
      : `${names.length} ${names.length === 1 ? "service" : "services"} on your list`;

  return (
    <PickContext.Provider value={value}>
      {children}
      <div className="pickbar" role="status" hidden={names.length === 0}>
        <span>{count}</span>
        <button type="button" onClick={() => setPicked(new Set())}>
          Clear
        </button>
        <a
          className="btn"
          href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Send on WhatsApp
        </a>
      </div>
    </PickContext.Provider>
  );
}

export function AddToList({ name }: { name: string }) {
  const { picked, toggle } = useContext(PickContext);
  const isPicked = picked.has(name);
  return (
    <label className="add">
      <input type="checkbox" checked={isPicked} onChange={() => toggle(name)} />
      <span className="tick" aria-hidden="true" />
      <span className="lb">{isPicked ? "On my list" : "Add to my list"}</span>
      <span className="vh">: {name}</span>
    </label>
  );
}
