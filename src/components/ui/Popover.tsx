"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type PopoverProps = {
  /** "hover" on mouse devices; "click" on touch (a tap fires hover and click together). */
  trigger: "hover" | "click";
  /** The card shown above (or below, when there is no room) the trigger. */
  content: React.ReactNode;
  /** The trigger button's text. */
  children: React.ReactNode;
  buttonClassName?: string;
  buttonLabel?: string;
};

/** Space kept between the card and the viewport edge (antd lets the card touch it). */
const EDGE = 0;
/** Space between the card and its trigger (same as the antd Popover it replaced). */
const OFFSET = 11;
const CLOSE_DELAY_MS = 150;

type Place = { left: number; top: number; arrowLeft: number; below: boolean };

/**
 * A small card attached to an inline button. Rendered (in a portal) only while open, so long
 * texts with many triggers cost nothing. Closes on Esc, a click outside, or (hover mode) when
 * the pointer leaves both the trigger and the card.
 */
export default function Popover({ trigger, content, children, buttonClassName = "", buttonLabel }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<Place | null>(null);
  /** An open `<dialog>` covers the page and makes it unusable: from inside one the card opens there too. */
  const [host, setHost] = useState<Element | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const panelId = useId();

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };
  useEffect(() => cancelClose, []);
  const show = () => {
    cancelClose();
    setHost(buttonRef.current?.closest("dialog") ?? document.body);
    setOpen(true);
  };

  const position = useCallback(() => {
    const button = buttonRef.current;
    const panel = panelRef.current;
    if (!button || !panel) return;
    // an inline trigger can wrap over two lines: attach to its first line box
    const r = button.getClientRects()[0] ?? button.getBoundingClientRect();
    const { offsetWidth: w, offsetHeight: h } = panel;
    const vw = document.documentElement.clientWidth;
    const center = r.left + r.width / 2;
    const left = Math.min(Math.max(center - w / 2, EDGE), Math.max(EDGE, vw - w - EDGE));
    const below = r.top - h - OFFSET < EDGE;
    const top = below ? r.bottom + OFFSET : r.top - h - OFFSET;
    const arrowLeft = Math.min(Math.max(center - left, 14), w - 14);
    // whole pixels, rounded down like antd: a fractional position blurs the text and the picture
    setPlace({ left: Math.floor(left), top: Math.floor(top), arrowLeft: Math.round(arrowLeft), below });
  }, []);

  useLayoutEffect(() => {
    // runs before paint, so a reopened card never shows at its old place
    if (!open) return;
    position();
    // the card is `fixed`: follow the trigger when the page or a scroll box moves
    const onMove = () => position();
    window.addEventListener("scroll", onMove, true);
    window.addEventListener("resize", onMove);
    return () => {
      window.removeEventListener("scroll", onMove, true);
      window.removeEventListener("resize", onMove);
    };
  }, [open, position]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Esc closes only this card, not a panel or dialog it sits in (e.g. the open sign in SignGrid)
      e.stopPropagation();
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (buttonRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      setOpen(false);
    };
    // capture on window: runs before any other Esc listener
    window.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const hover = trigger === "hover";
  const hoverHandlers = hover
    ? {
        onPointerEnter: (e: React.PointerEvent) => {
          if (e.pointerType === "mouse") show();
        },
        onPointerLeave: (e: React.PointerEvent) => {
          if (e.pointerType === "mouse") closeSoon();
        },
      }
    : {};

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={buttonLabel}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => {
          // hover mode: a click (or Enter) opens and keeps it open; click mode toggles
          if (open && !hover) setOpen(false);
          else show();
        }}
        className={buttonClassName}
        {...hoverHandlers}
      >
        {children}
      </button>
      {open && host
        ? createPortal(
            <div
              ref={panelRef}
              id={panelId}
              role="dialog"
              aria-label={buttonLabel}
              style={{
                left: place?.left ?? 0,
                top: place?.top ?? 0,
                visibility: place ? "visible" : "hidden",
              }}
              className="fixed z-50 max-w-[calc(100vw-1rem)] rounded-card bg-surface p-3 text-fg shadow-raised"
              {...hoverHandlers}
            >
              {content}
              <span
                aria-hidden
                style={{ left: place?.arrowLeft ?? 0 }}
                className={`absolute h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-surface ${
                  place?.below ? "-top-1.25" : "-bottom-1.25"
                }`}
              />
            </div>,
            host,
          )
        : null}
    </>
  );
}
