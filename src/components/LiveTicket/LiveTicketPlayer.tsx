"use client";

import {
  useCallback,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { ART } from "./art";
import { distanceAt, HEIGHT, pathData, poseAt, RAD, WIDTH } from "./motion";
import type { LiveActor, LiveScene, LiveStep, LiveText } from "./types";

/** Scene seconds per real second. */
const SPEED = 1.15;
/** Scene seconds ↔ the browser's animation clock. */
const toMs = (time: number) => (time / SPEED) * 1000;
const timeOf = (animation: Animation) => (Number(animation.currentTime ?? 0) / 1000) * SPEED;
/** The photo and its button turn into the animation and its panel (and back) in this time, ms. */
const SWITCH_MS = 240;
/** Badge distance from the vehicle's centre, px: on its left, where the other lane is usually free. */
const BADGE_OFFSET = 60;

const BUTTON =
  "inline-flex h-11 items-center justify-center rounded-control border px-1 text-xs font-semibold whitespace-nowrap sm:px-3 sm:text-sm transition";

type LiveTicketPlayerProps = {
  scene: LiveScene;
  onClose: () => void;
  /** Watched to the end, counted once. */
  onFinish: () => void;
  /** Height of the button the panel takes the place of. */
  buttonHeight: number;
  /** The element exactly around the photo; the picture is drawn over it. */
  photoBox: HTMLElement;
};

const MARK = { go: "✓", stop: "✕" } as const;
const BADGE_FILL = { go: ART.go, stop: ART.signRed } as const;
/** The number of the turn, or ✓ / ✕ when the ticket is about who may go. */
const signOf = (step: LiveStep, index: number) => (step.mark ? MARK[step.mark] : String(index + 1));

const mayNotGo = (scene: LiveScene, actor: LiveActor) =>
  !!actor.forbidden || scene.steps.some((s) => s.mark === "stop" && s.actors.includes(actor.id));

const stepAt = (scene: LiveScene, time: number) =>
  time >= scene.duration ? -1 : scene.steps.findLastIndex((s) => time >= s.start);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A moving part is a small square layer of its own, this many scene px wide, centred on the part. */
const ACTOR_SIZE = 240; // the longest drawing: a bus, 230
const BADGE_SIZE = 64;

/** Percentages of the layer itself, so the position needs no measuring at any picture size. */
const moveTo = (x: number, y: number, size: number) =>
  `translate(${((x / size) * 100).toFixed(2)}%,${((y / size) * 100).toFixed(2)}%)`;

/** Route points handed to the browser per scene second; it slides between them. */
const SAMPLES = 20;
/** How often the lights and the current turn are checked, ms. */
const TICK_MS = 80;

/** CSS positions of a vehicle and its number after `d` px. */
function transformsAt(actor: LiveActor, d: number) {
  const { x, y, heading } = poseAt(actor.path, d);
  const ahead = heading * RAD;
  const side = ahead + (actor.numberRight ? Math.PI / 2 : -Math.PI / 2);
  // beside the cab of a long vehicle, so the number is in the picture when its back isn't
  const forward = Math.max(0, actor.size[0] / 2 - 50);
  return {
    vehicle: `${moveTo(x, y, ACTOR_SIZE)} rotate(${heading.toFixed(2)}deg)`,
    badge: moveTo(
      x + BADGE_OFFSET * Math.cos(side) + forward * Math.cos(ahead),
      y + BADGE_OFFSET * Math.sin(side) + forward * Math.sin(ahead),
      BADGE_SIZE,
    ),
  };
}

/**
 * The whole drive as CSS animations, computed once. The browser plays them on its compositor, so nothing runs in our
 * code (and nothing is redrawn) on each frame: smooth on slow phones too (measured 2026-12-03).
 */
function createAnimations(stage: HTMLElement, scene: LiveScene): Animation[] {
  const count = Math.round(scene.duration * SAMPLES);
  const options: KeyframeAnimationOptions = {
    duration: toMs(scene.duration),
    fill: "both",
  };
  return scene.actors.flatMap((actor) => {
    const points = Array.from({ length: count + 1 }, (_, i) =>
      transformsAt(actor, distanceAt(actor.keys, (i / count) * scene.duration)),
    );
    const parts = actor.partOf ? (["vehicle"] as const) : (["vehicle", "badge"] as const);
    return parts.map((part) => {
      const attribute = part === "vehicle" ? "data-actor" : "data-badge";
      const animation = stage
        .querySelector(`[${attribute}="${actor.id}"]`)!
        .animate(points.map((p) => ({ transform: p[part] })), options);
      animation.pause();
      return animation;
    });
  });
}

function playFrom(animations: readonly Animation[], time: number) {
  for (const animation of animations) {
    animation.currentTime = toMs(time);
    animation.play();
  }
}

function setOpacity(el: Element | null, value: string) {
  // writing the same value again would still redraw the layer
  if (el && el.getAttribute("opacity") !== value) el.setAttribute("opacity", value);
}

/** Brake lights, blinkers, beacon and which numbers are visible. */
function drawLights(stage: HTMLElement, scene: LiveScene, time: number) {
  const done = time >= scene.duration;
  const step = stepAt(scene, time);
  // one clock for every light: each change costs a redraw
  const phase = Math.floor(time * 3) % 2;

  // traffic lights: flashing (always lit in a still picture), and those that change at a second
  stage.querySelectorAll("[data-flash]").forEach((light) => {
    setOpacity(light, done || phase === 0 || reducedMotion() ? "1" : "0");
  });
  stage.querySelectorAll<SVGElement>("[data-from]").forEach((light) => {
    setOpacity(light, time >= Number(light.dataset.from) ? "1" : "0");
  });

  for (const actor of scene.actors) {
    const el = stage.querySelector(`[data-actor="${actor.id}"]`);
    if (!el) continue;
    const turn = scene.steps.findIndex((s) => s.actors.includes(actor.id));
    const speed = done
      ? 0
      : (distanceAt(actor.keys, time) - distanceAt(actor.keys, time - 0.05)) / 0.05;

    setOpacity(stage.querySelector(`[data-badge="${actor.id}"] g`), done || turn <= step ? "1" : "0");
    setOpacity(el.querySelector('[data-light="brake"]'), speed < 4 ? "1" : "0.3");
    if (actor.blinker) {
      setOpacity(el.querySelector(`[data-light="${actor.blinker}"]`), !done && phase === 0 ? "1" : "0");
    }
    el.querySelectorAll("[data-beacon]").forEach((light, i) => {
      setOpacity(light, done || phase === i ? "1" : "0.25");
    });
  }
}

/** Layer box around (0, 0) of the scene, moved to the waiting place; the animations override the transform. */
function layerStyle(size: number, transform: string): CSSProperties {
  return {
    position: "absolute",
    width: `${(size / WIDTH) * 100}%`,
    aspectRatio: 1,
    left: `${(-size / 2 / WIDTH) * 100}%`,
    top: `${(-size / 2 / HEIGHT) * 100}%`,
    transform,
    willChange: "transform",
  };
}

function waitingBadge(scene: LiveScene, actorId: string): string {
  const actor = scene.actors.find((a) => a.id === actorId)!;
  return transformsAt(actor, actor.waitsAt).badge;
}

const layerViewBox = (size: number) => `${-size / 2} ${-size / 2} ${size} ${size}`;

/** Plays a live ticket over the photo: numbered turns, pause, replay, back to the photo. */
export default function LiveTicketPlayer({
  scene,
  onClose,
  onFinish,
  buttonHeight,
  photoBox,
}: LiveTicketPlayerProps) {
  const t = useTranslations("Tickets");
  const locale = useLocale() as keyof LiveText;
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  // Plays at once; with reduced motion it opens on the last picture (the whole order).
  // Loaded without SSR, so `window` is there on the first render.
  const [autoplay] = useState(() => !reducedMotion());
  const timeRef = useRef(autoplay ? 0 : scene.duration);
  const animationsRef = useRef<Animation[]>([]);
  /** Playing stops here: the end, or the end of one turn. */
  const stopAtRef = useRef(scene.duration);
  const [playing, setPlaying] = useState(autoplay);
  const [step, setStep] = useState(autoplay ? 0 : -1);
  /** Changes when a turn is picked while another one plays, so playing starts again from there. */
  const [run, setRun] = useState(0);
  const [ended, setEnded] = useState(!autoplay);
  const finishedRef = useRef(false);

  /** The picture at `time`, standing still. */
  const show = useCallback(
    (time: number) => {
      const done = time >= scene.duration;
      timeRef.current = time;
      for (const animation of animationsRef.current) {
        animation.pause();
        if (done) animation.cancel(); // back to the waiting places (`layerStyle`)
        else animation.currentTime = toMs(time);
      }
      if (stageRef.current) drawLights(stageRef.current, scene, time);
      setStep(stepAt(scene, time));
      setEnded(done);
    },
    [scene],
  );

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const animations = createAnimations(stage, scene);
    animationsRef.current = animations;
    for (const animation of animations) {
      if (timeRef.current >= scene.duration) animation.cancel();
      else animation.currentTime = toMs(timeRef.current);
    }
    drawLights(stage, scene, timeRef.current);
    playRef.current?.focus({ preventScroll: true });
    return () => animations.forEach((animation) => animation.cancel());
  }, [scene]);

  const reportFinish = useEffectEvent(onFinish);

  useEffect(() => {
    if (!playing) return;
    const stage = stageRef.current;
    const animations = animationsRef.current;
    if (!stage || animations.length === 0) return;
    playFrom(animations, timeRef.current);
    const tick = () => {
      const time = timeOf(animations[0]);
      if (time >= stopAtRef.current - 0.001) {
        // the end of one turn stays in that turn
        show(stopAtRef.current === scene.duration ? scene.duration : stopAtRef.current - 0.001);
        setPlaying(false);
        if (stopAtRef.current === scene.duration && !finishedRef.current) {
          finishedRef.current = true;
          reportFinish();
        }
        return;
      }
      timeRef.current = time;
      drawLights(stage, scene, time);
      setStep(stepAt(scene, time));
      timer = setTimeout(tick, Math.min(TICK_MS, toMs(stopAtRef.current - time)));
    };
    let timer = setTimeout(tick, TICK_MS);
    return () => {
      clearTimeout(timer);
      if (animations[0].playState !== "running") return; // `show` already stopped it
      // the exact moment, so "play" goes on from where the cars stand
      timeRef.current = timeOf(animations[0]);
      animations.forEach((animation) => animation.pause());
    };
  }, [playing, run, scene, show]);

  /** Opens or closes smoothly, so the question below glides instead of jumping. */
  const glide = useCallback(
    (direction: "normal" | "reverse") => {
      const [panel, stage] = [panelRef.current, stageRef.current];
      if (!panel || !stage || reducedMotion()) return [];
      const options: KeyframeAnimationOptions = {
        duration: SWITCH_MS,
        easing: "ease-in-out",
        direction,
        fill: direction === "reverse" ? "forwards" : "none",
      };
      const clip = { overflow: "hidden" };
      return [
        panel.animate(
          [
            { height: `${buttonHeight}px`, opacity: 0.3, ...clip },
            { height: `${panel.offsetHeight}px`, opacity: 1, ...clip },
          ],
          options,
        ),
        stage.animate([{ opacity: 0 }, { opacity: 1 }], options),
      ];
    },
    [buttonHeight],
  );

  useLayoutEffect(() => {
    const opening = glide("normal");
    return () => opening.forEach((animation) => animation.cancel());
  }, [glide]);

  const close = () => {
    setPlaying(false);
    void Promise.allSettled(glide("reverse").map((animation) => animation.finished)).then(onClose);
  };

  // Scrolled away: pause.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    stopAtRef.current = scene.duration;
    if (timeRef.current >= scene.duration) show(0);
    setPlaying(true);
  };

  const playStep = (index: number) => {
    const { start, still } = scene.steps[index];
    if (reducedMotion()) {
      setPlaying(false);
      show(still);
      return;
    }
    stopAtRef.current = scene.steps[index + 1]?.start ?? scene.duration;
    show(start);
    setPlaying(true);
    setRun((n) => n + 1);
  };

  const caption = ended
    ? scene.steps
        .map((s, i) => `${signOf(s, i)}${s.mark ? "" : "."} ${s.label[locale]}`)
        .join(scene.steps[0].mark ? ", " : " → ") // ✓ and ✕ are not an order
    : scene.steps[Math.max(step, 0)].caption[locale];
  const playLabel = t(playing ? "livePause" : ended ? "liveReplay" : "livePlay");

  return (
    <>
      {createPortal(
        <div
          ref={stageRef}
          role="img"
          aria-label={t("liveAlt")}
          className="absolute inset-y-0 left-1/2 h-full -translate-x-1/2 overflow-hidden rounded-xs"
          style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
        >
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden className="absolute inset-0 h-full w-full">
            {scene.renderWorld(step)}
            {scene.actors
              .filter((actor) => !actor.partOf)
              .map((actor) => (
                <path
                  key={actor.id}
                  d={pathData(actor.forbidden ?? actor.path)}
                  fill="none"
                  stroke={mayNotGo(scene, actor) ? ART.signRed : ART.route}
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeDasharray="3 20"
                  opacity={ended || scene.steps[step]?.actors.includes(actor.id) ? 0.95 : 0.2}
                />
              ))}
          </svg>
          {scene.actors.map((actor) => (
            <svg
              key={actor.id}
              data-actor={actor.id}
              viewBox={layerViewBox(ACTOR_SIZE)}
              aria-hidden
              style={layerStyle(ACTOR_SIZE, transformsAt(actor, actor.waitsAt).vehicle)}
            >
              {actor.art}
            </svg>
          ))}
          {scene.steps.flatMap((s, i) =>
            s.actors.map((id) => (
              <svg
                key={id}
                data-badge={id}
                viewBox={layerViewBox(BADGE_SIZE)}
                aria-hidden
                style={layerStyle(BADGE_SIZE, waitingBadge(scene, id))}
              >
                <g opacity={0}>
                  <circle r={27} fill={s.mark ? BADGE_FILL[s.mark] : ART.ink} stroke={ART.white} strokeWidth={5} />
                  <text y={12} textAnchor="middle" fontSize={34} fontWeight={700} fill={ART.white}>
                    {signOf(s, i)}
                  </text>
                </g>
              </svg>
            )),
          )}
        </div>,
        photoBox,
      )}

      <div
        ref={panelRef}
        className="mt-2 mb-3 rounded-control border border-stage-line bg-stage-raised p-3 font-georgian text-stage-fg"
      >
        {/* room for the longest caption, so the buttons never move */}
        <p aria-live="polite" className="min-h-15 text-sm leading-5 font-medium sm:min-h-10 md:min-h-5">
          {caption}
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {scene.steps.map((s, i) => (
              <button
                key={s.actors[0]}
                type="button"
                onClick={() => playStep(i)}
                aria-pressed={!ended && step === i}
                className={`${BUTTON} flex-auto ${
                  !ended && step === i
                    ? "border-stage-highlight text-stage-highlight"
                    : "border-stage-line hover:bg-stage-hover"
                }`}
              >
                {signOf(s, i)} {s.label[locale]}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              ref={playRef}
              type="button"
              onClick={togglePlay}
              className={`${BUTTON} flex-1 border-stage-line hover:bg-stage-hover`}
            >
              {playLabel}
            </button>
            <button
              type="button"
              onClick={close}
              className={`${BUTTON} flex-1 border-stage-line hover:bg-stage-hover`}
            >
              {t("liveBack")}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
