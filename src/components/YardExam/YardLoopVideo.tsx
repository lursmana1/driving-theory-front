"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/utills/helpers/hooks/useMediaQuery";

type YardLoopVideoProps = {
  /** The element's GIF path (`/images/yard-exam/zigzag.gif`); the MP4/WebM/poster sit next to it. */
  gifSrc: string;
  title: string;
};

/**
 * A yard element animation as a muted looping video instead of the ~1 MB GIF
 * (same frames and timing, 25–110 KB). Only the small poster loads until the
 * video comes near the viewport; it pauses again when scrolled away. With
 * reduced motion it stays on the poster, with controls to play it.
 * The original GIFs stay in public/ (the TikTok scripts read them).
 */
export default function YardLoopVideo({ gifSrc, title }: YardLoopVideoProps) {
  const base = gifSrc.replace(/\.gif$/i, "");
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Sources are added late, so load them once (play follows from the observer below).
  useEffect(() => {
    if (near) ref.current?.load();
  }, [near]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
        if (reducedMotion) {
          video.pause();
          return;
        }
        // Autoplay can be refused (power saving); the poster stays then.
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <video
      ref={ref}
      // Every yard animation is 450×164 (parallel 456×166): the box is sized before anything loads.
      width={450}
      height={164}
      poster={`${base}.jpg`}
      muted
      loop
      playsInline
      autoPlay={near && !reducedMotion}
      controls={reducedMotion}
      preload="none"
      aria-label={title}
      className="mx-auto h-auto max-h-80 w-full object-contain object-center"
    >
      {near ? (
        <>
          <source src={`${base}.webm`} type="video/webm" />
          <source src={`${base}.mp4`} type="video/mp4" />
        </>
      ) : null}
    </video>
  );
}
