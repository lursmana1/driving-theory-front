"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import {
  isGlobalAudioPlaying,
  playGlobalAudio,
  stopGlobalAudio,
  subscribeGlobalAudio,
} from "@/lib/globalAudio";
import { Icon } from "@/components/Icon/Icon";

type QuestionAudioButtonProps = {
  id: string;
  src: string;
  namespace?: "Tickets" | "Exam";
  /** `bar`: in the bottom row of the app, with its label where there is room. */
  size?: "default" | "compact" | "labeled" | "bar";
  /** Overrides the listen label (e.g. a lesson card, which is not a question) */
  label?: string;
  /** `stage` = on the dark exam / photo stage, `surface` = on a light card */
  tone?: "stage" | "surface";
};

const TONE_CLASS = {
  stage:
    "border-stage-fg/40 bg-stage-fg/10 text-stage-fg backdrop-blur-sm hover:bg-stage-fg/20 focus-visible:ring-stage-fg/60",
  surface:
    "border-line bg-surface-muted text-fg hover:bg-surface-sunken focus-visible:ring-accent",
} as const;

/** Size and corner per variant: the 32 px ones get the small corner (16 px would make them circles). */
const SIZE_CLASS = {
  default: "h-11 w-11 rounded-control",
  compact: "h-8 w-8 rounded-control-sm",
  labeled: "h-8 gap-1.5 px-2.5 text-xs font-semibold rounded-control-sm sm:px-3",
  bar: "h-12 gap-1.5 px-3 text-sm font-semibold rounded-control",
} satisfies Record<NonNullable<QuestionAudioButtonProps["size"]>, string>;

export function QuestionAudioButton({
  id,
  src,
  namespace = "Tickets",
  size = "default",
  label,
  tone = "stage",
}: QuestionAudioButtonProps) {
  const t = useTranslations(namespace);
  const [playing, setPlaying] = useState(false);
  // Playback failed (codec the browser can't play, network): say so instead of silently resetting.
  // Holds where the message goes: into an open `<dialog>`, which covers everything else, or on <body>.
  const [failedIn, setFailedIn] = useState<Element | null>(null);
  const labeled = size === "labeled" || size === "bar";
  const compact = size === "compact" || size === "labeled";

  useEffect(() => {
    const sync = () => setPlaying(isGlobalAudioPlaying(id));
    return subscribeGlobalAudio(sync);
  }, [id]);

  useEffect(() => {
    return () => {
      if (isGlobalAudioPlaying(id)) stopGlobalAudio();
    };
  }, [id]);

  const handleClick = useCallback((e: MouseEvent) => {
    const toastHost = e.currentTarget.closest("dialog") ?? document.body;
    if (playing) {
      stopGlobalAudio();
      return;
    }

    const fail = () => {
      stopGlobalAudio();
      setFailedIn(toastHost);
    };
    setFailedIn(null);
    const audio = new Audio(src);
    audio.onended = () => stopGlobalAudio();
    audio.onerror = fail;
    playGlobalAudio(id, audio);
    audio.play().catch((err: unknown) => {
      // AbortError = the user (or another button) stopped it before it started: not a failure.
      if (err instanceof DOMException && err.name === "AbortError") stopGlobalAudio();
      else fail();
    });
  }, [id, playing, src]);

  useEffect(() => {
    if (!failedIn) return;
    const timer = setTimeout(() => setFailedIn(null), 4000);
    return () => clearTimeout(timer);
  }, [failedIn]);

  const listenLabel = label ?? t("questionListen");
  const stopLabel = t("questionStop");
  // the icon files are drawn white; on a surface they turn dark in the light theme only
  const iconClass = `${compact ? "h-3.5 w-3.5" : "h-5 w-5"}${tone === "surface" ? " icon-white-on-surface" : ""}`;

  return (
    <button
      type="button"
      onClick={handleClick}
      title={playing ? stopLabel : listenLabel}
      aria-label={playing ? stopLabel : listenLabel}
      aria-pressed={playing}
      className={`relative inline-flex shrink-0 items-center justify-center border transition after:absolute after:-inset-1 focus:outline-none focus-visible:ring-2 ${TONE_CLASS[tone]} ${SIZE_CLASS[size]}`}
    >
      {playing ? (
        <Icon name="stop" className={iconClass} />
      ) : (
        <Icon name="speaker" className={iconClass} />
      )}
      {labeled ? (
        <span className={size === "bar" ? "max-[22rem]:hidden" : undefined}>
          {playing ? stopLabel : (label ?? t("questionListenShort"))}
        </span>
      ) : null}
      {/* A toast outside the card: inside the ticket card the photo would paint over it, and the button's backdrop-blur
          would trap a fixed element. */}
      {failedIn
        ? createPortal(
            <div
              role="status"
              className="fixed inset-x-4 bottom-6 z-110 mx-auto mb-(--app-tab-bar) max-w-sm rounded-card bg-fg px-4 py-3 text-center pointer-events-none text-sm font-medium text-canvas shadow-overlay sm:bottom-8"
            >
              {t("audioFailed")}
            </div>,
            failedIn,
          )
        : null}
    </button>
  );
}
