"use client";

import { useEffect } from "react";

/**
 * The "wrong turn" animation as a muted looping video (WebM 25 KB / MP4 46 KB + 7 KB poster)
 * instead of the 323 KB GIF; same frames. Files: public/gif/wrongturn.{webm,mp4,jpg}.
 */
const NOT_FOUND_VIDEO = "/gif/wrongturn";

type NotFoundViewProps = {
  title: string;
  backLabel: string;
};

export default function NotFoundView({ title, backLabel }: NotFoundViewProps) {
  useEffect(() => {
    document.title = title;
  }, [title]);

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.assign("/");
  };

  return (
    <main className="section flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <video
        width={220}
        height={165}
        poster={`${NOT_FOUND_VIDEO}.jpg`}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        className="mb-8 h-72 w-full max-w-2xl object-fill motion-reduce:hidden sm:h-80"
      >
        <source src={`${NOT_FOUND_VIDEO}.webm`} type="video/webm" />
        <source src={`${NOT_FOUND_VIDEO}.mp4`} type="video/mp4" />
      </video>
      <h1 className="font-georgian text-2xl font-semibold text-fg sm:text-3xl">
        {title}
      </h1>
      <button
        type="button"
        onClick={goBack}
        className="mt-8 inline-flex h-12 items-center justify-center rounded-control bg-accent px-6 text-sm font-semibold text-on-accent transition hover:bg-accent-strong"
      >
        {backLabel}
      </button>
    </main>
  );
}
