"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";

const FOLDER = "/education";

/** The campus film starts on request and uses the phone edit on smaller screens. */
export function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activated, setActivated] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;

    const isPhone = window.matchMedia("(max-width: 700px)").matches;
    video.src = `${FOLDER}/hero${isPhone ? "-phone" : ""}.mp4`;
    setActivated(true);
    video.focus();
    video.play().catch(() => {
      // Leave native controls available if the browser blocks the request.
    });
  };

  return (
    <>
      <video
        ref={videoRef}
        aria-label="Campus film"
        controls={activated}
        muted
        playsInline
        preload="none"
        tabIndex={activated ? undefined : -1}
        width={940}
        height={588}
        poster={`${FOLDER}/hero-still.webp`}
      />
      {!activated && (
        <button className="film-play" type="button" onClick={play}>
          <Play aria-hidden="true" />
          Play campus film
        </button>
      )}
    </>
  );
}
