"use client";

import { useEffect, useRef } from "react";

const PHONE = "(max-width: 1023px)";
const STILL = "(prefers-reduced-motion: reduce)";

/**
 * The silent loop behind a service hero. Files live in public/service-videos:
 * `<name>.mp4` for desktop, `<name>-phone.mp4` cropped to the moving part, and
 * `<name>-still.webp` for visitors who have motion turned off.
 */
export function HeroVideo({ name, className = "" }: { name: string; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const phone = window.matchMedia(PHONE);
    const still = window.matchMedia(STILL);
    let isOnScreen = false;

    const update = () => {
      if (still.matches || !isOnScreen) {
        video.pause();
        return;
      }
      const src = `/service-videos/${name}${phone.matches ? "-phone" : ""}.mp4`;
      if (video.getAttribute("src") !== src) video.src = src;
      // Browsers refuse to play in low power mode. The poster stays up then.
      video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    phone.addEventListener("change", update);
    still.addEventListener("change", update);
    return () => {
      observer.disconnect();
      phone.removeEventListener("change", update);
      still.removeEventListener("change", update);
    };
  }, [name]);

  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        poster="/service-videos/poster.webp"
        className="h-full w-full object-cover object-right motion-reduce:hidden"
      />
      <img
        src={`/service-videos/${name}-still.webp`}
        alt=""
        loading="lazy"
        className="hidden h-full w-full object-cover object-right motion-reduce:block"
      />
    </div>
  );
}
