"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon/Icon";
import { LineIcon } from "@/components/Icon/LineIcon";
import SignLinkedText from "@/components/Signs/SignLinkedText";

type AiTutorTextProps = {
  text: string;
  label: string;
};

const CHAR_MS = 18;

/** The ticket's AI explanation behind a tap: closed until the learner asks for it, then it types itself out. */
export function AiTutorText({ text, label }: AiTutorTextProps) {
  const [open, setOpen] = useState(false);
  /** Tagged with the text it belongs to, so a different `text` restarts from 0 without an effect */
  const [typed, setTyped] = useState({ text: "", chars: 0 });
  const rafRef = useRef(0);

  const chars = typed.text === text ? typed.chars : 0;
  const done = chars >= text.length;

  const toggle = () => {
    setOpen((o) => !o);
    setTyped({ text: "", chars: 0 });
  };

  useEffect(() => {
    if (!open) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let i = 0;
    let last = 0;

    const step = (ts: number) => {
      if (!last) last = ts;
      const elapsed = ts - last;
      const target = reduceMotion
        ? text.length
        : Math.min(text.length, Math.floor(elapsed / CHAR_MS));

      if (target > i) {
        i = target;
        setTyped({ text, chars: i });
      }

      if (i < text.length) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [open, text]);

  return (
    <div className="rounded-card border border-stage-line bg-stage-deep/40 text-stage-fg/90 overflow-hidden">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex min-h-11 w-full items-center gap-2 px-3 py-2 text-left text-sm font-medium transition hover:bg-stage-fg/5"
      >
        <Icon name="sparkle" className="h-4 w-4" />
        <span className="flex-1">{label}</span>
        <LineIcon
          name="chevronDown"
          className={`h-5 w-5 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="px-3 pb-3">
          <p className="relative font-georgian text-sm leading-relaxed">
            {/* sign numbers become links once the text has finished typing */}
            <span
              className={done ? undefined : "invisible"}
              aria-hidden={!done}
            >
              {done ? <SignLinkedText text={text} tone="stage" /> : text}
            </span>
            {!done && (
              <span className="absolute inset-0">
                {text.slice(0, chars)}
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-accent align-middle" />
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
