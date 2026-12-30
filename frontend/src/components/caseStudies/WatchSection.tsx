"use client";

import { useRef, useState } from "react";
import type { CaseStudy, CaseStudyVideo } from "@/types/caseStudy";
import { OpenTranscriptOnHash } from "./OpenTranscriptOnHash";

function Player({ video, shape }: { video: CaseStudyVideo; shape: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    ref.current?.play().catch(() => {});
    ref.current?.focus();
  };

  return (
    <figure className={`vid ${shape}`}>
      <video
        ref={ref}
        controls={started}
        playsInline
        preload="none"
        poster={video.poster}
        src={video.src}
        aria-label={video.title}
      />
      {!started && (
        <button
          type="button"
          className="play"
          onClick={start}
          aria-label={`Play video: ${video.title}`}
        >
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <path d="M12 7v26l21-13z" />
          </svg>
        </button>
      )}
    </figure>
  );
}

/** The full and short videos side by side, with the transcript under them. */
export function WatchSection({
  study,
  tone,
}: {
  study: CaseStudy;
  /** Background class of the sheet. */
  tone: string;
}) {
  const pairRef = useRef<HTMLDivElement>(null);
  const { fullVideo, shortVideo, transcript } = study;
  if (!fullVideo || !shortVideo) return null;

  const pauseOthers = (playing: EventTarget) => {
    pairRef.current?.querySelectorAll("video").forEach((video) => {
      if (video !== playing) video.pause();
    });
  };

  // Read out the voiceover where there is one, or else the words on screen.
  const spoken = transcript?.columns.indexOf("Voiceover") ?? -1;
  const textColumn = spoken > 0 ? spoken : 1;

  return (
    <section className={`sheet round vids ${tone}`} id="video">
      <div className="wrap">
        <h2>Watch the case study</h2>
        <div
          className="pair"
          ref={pairRef}
          onPlayCapture={(event) => pauseOthers(event.target)}
        >
          <Player video={fullVideo} shape="v16x9" />
          <Player video={shortVideo} shape="v9x16" />
        </div>
        {transcript && (
          <details className="trs" id="video-transcript">
            <summary>Read the transcript</summary>
            <div>
              {transcript.note && <p>{transcript.note}</p>}
              <ul>
                {transcript.rows.map((row) => (
                  <li key={row[0]}>
                    {row[0]} {row[textColumn].replace(/^"|"$/g, "")}
                  </li>
                ))}
              </ul>
            </div>
          </details>
        )}
        <OpenTranscriptOnHash id="video-transcript" />
      </div>
    </section>
  );
}
