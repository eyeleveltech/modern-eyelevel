"use client";

import { useEffect } from "react";

/** Opens the collapsed transcript when someone follows "Read the transcript". */
export function OpenTranscriptOnHash({ id }: { id: string }) {
  useEffect(() => {
    const open = () => {
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    const onHash = () => {
      if (window.location.hash === `#${id}`) open();
    };
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest?.(`a[href="#${id}"]`)) {
        open();
      }
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [id]);

  return null;
}
