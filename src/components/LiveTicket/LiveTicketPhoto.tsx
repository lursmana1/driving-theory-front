"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { LIVE_TICKETS } from "@/CONSTS/liveTickets";
import { trackLiveTicket } from "@/utills/helpers/liveTicketAnalytics";
import type { LiveScene } from "./types";

type Live = { scene: LiveScene; Player: typeof import("./LiveTicketPlayer").default };

/** The player and the ticket's scene, two small files; the browser keeps them after the first call. */
async function loadLive(loadScene: () => Promise<{ default: LiveScene }>): Promise<Live> {
  const [player, scene] = await Promise.all([import("./LiveTicketPlayer"), loadScene()]);
  return { scene: scene.default, Player: player.default };
}

type LiveTicketPhotoProps = {
  questionId: string | number;
  answered: boolean;
  /** Offer it before the answer too (the button says that it shows the answer); else it is locked until then. */
  early: boolean;
  /** The app: the button lies on the empty dark strip at the photo's bottom edge instead of taking a row of its own. */
  onStrip?: boolean;
  /** The ticket photo; it stays mounted under the animation and keeps the size. */
  children: ReactNode;
};

/** Where the button is and how it looks before and after the answer. */
const BUTTON_CLASS = {
  underPhoto: {
    place:
      "mt-2 mb-3 min-h-11 w-full rounded-control px-4 py-2 text-sm font-semibold",
    before:
      "border border-stage-line text-stage-fg enabled:hover:bg-stage-hover",
    after: "bg-accent text-on-accent hover:bg-accent-strong",
  },
  // The strip is 25 px high on a phone: the invisible part makes it a 44 px target.
  onStrip: {
    place:
      "absolute inset-x-0 bottom-0 h-[7cqw] text-xs font-semibold after:absolute after:inset-x-0 after:-top-5 after:bottom-0",
    before: "text-on-hero",
    after: "bg-accent text-on-accent",
  },
};

/** The ticket photo, plus "see it in motion" on tickets that have a scene. */
export function LiveTicketPhoto({
  questionId,
  answered,
  early,
  onStrip = false,
  children,
}: LiveTicketPhotoProps) {
  const t = useTranslations("Tickets");
  const [live, setLive] = useState<(Live & { buttonHeight: number }) | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "failed">("idle");
  const [photoBox, setPhotoBox] = useState<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const load = LIVE_TICKETS[String(questionId)];

  // Downloaded right after the answer, so the tap opens it at once on slow phones too. The short wait lets the
  // phone show the answer first.
  useEffect(() => {
    if (!answered || !load) return;
    const timer = setTimeout(() => {
      void loadLive(load).catch(() => null); // the tap tries again
    }, 300);
    return () => clearTimeout(timer);
  }, [answered, load]);

  if (!load) return children;
  const unlocked = answered || early;
  const label = answered ? "liveShow" : early ? "liveShowEarly" : "liveLocked";
  const button = BUTTON_CLASS[onStrip ? "onStrip" : "underPhoto"];

  const open = async () => {
    setStatus("loading");
    try {
      const loaded = await loadLive(load);
      setLive({ ...loaded, buttonHeight: buttonRef.current?.offsetHeight ?? 44 });
      setStatus("idle");
      trackLiveTicket("live_open", questionId, answered);
    } catch {
      setStatus("failed");
    }
  };

  const finish = () => trackLiveTicket("live_finish", questionId, answered);

  const close = () => {
    setLive(null);
    // the button is back in the next frame
    requestAnimationFrame(() => buttonRef.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      {/* the same box before and after the answer, so the photo is never loaded again */}
      <div ref={setPhotoBox} className="relative">
        {children}
      </div>
      {/* there before the answer too, so the answers never move under the finger */}
      {!live && (
        <button
          ref={buttonRef}
          type="button"
          onClick={open}
          disabled={!unlocked || status === "loading"}
          className={`flex items-center justify-center gap-2 font-georgian transition disabled:opacity-70 ${button.place} ${answered ? button.after : button.before}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 shrink-0 fill-current">
            <path d="M7 4.5v15l12-7.5z" />
          </svg>
          {t(status === "failed" ? "liveFailed" : label)}
        </button>
      )}
      {unlocked && live && photoBox && (
        <live.Player
          scene={live.scene}
          onClose={close}
          onFinish={finish}
          buttonHeight={live.buttonHeight}
          photoBox={photoBox}
        />
      )}
    </>
  );
}
