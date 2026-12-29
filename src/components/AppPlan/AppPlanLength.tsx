"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  STUDY_PLAN_MAX_DAYS,
  STUDY_PLAN_MIN_DAYS,
  STUDY_PLAN_PRESET_DAYS,
} from "@/CONSTS/studyPlan";

type AppPlanLengthProps = { days: number; onChange: (days: number) => void };

/** 7, 14, 28 days or any other number on a slider. */
export function AppPlanLength({ days, onChange }: AppPlanLengthProps) {
  const t = useTranslations("StudyPlan");
  const [isCustom, setIsCustom] = useState(false);

  const choosePreset = (preset: number) => {
    setIsCustom(false);
    onChange(preset);
  };

  return (
    <section className="px-4 pt-5">
      <h2 className="font-bold">{t("planLengthLabel")}</h2>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {STUDY_PLAN_PRESET_DAYS.map((preset) => (
          <LengthTile
            key={preset}
            title={String(preset)}
            unit={t("daysUnit")}
            chosen={!isCustom && days === preset}
            onChoose={() => choosePreset(preset)}
          />
        ))}
        <LengthTile
          title={isCustom ? String(days) : t("presetCustom")}
          unit={
            isCustom
              ? t("daysUnit")
              : `${STUDY_PLAN_MIN_DAYS}–${STUDY_PLAN_MAX_DAYS}`
          }
          chosen={isCustom}
          onChoose={() => setIsCustom(true)}
        />
      </div>
      {isCustom && (
        <input
          type="range"
          min={STUDY_PLAN_MIN_DAYS}
          max={STUDY_PLAN_MAX_DAYS}
          value={days}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={t("customDaysLabel", {
            min: STUDY_PLAN_MIN_DAYS,
            max: STUDY_PLAN_MAX_DAYS,
          })}
          className="mt-3 h-11 w-full accent-accent"
        />
      )}
    </section>
  );
}

type LengthTileProps = {
  title: string;
  unit: string;
  chosen: boolean;
  onChoose: () => void;
};

function LengthTile({ title, unit, chosen, onChoose }: LengthTileProps) {
  const look = chosen
    ? "bg-accent text-on-accent"
    : "bg-surface-strong text-fg-muted";
  return (
    <button
      type="button"
      onClick={onChoose}
      aria-pressed={chosen}
      className={`flex h-18 flex-col items-center justify-center rounded-control ${look}`}
    >
      <span
        className={`font-bold tabular-nums ${/\d/.test(title) ? "text-2xl" : "text-body"}`}
      >
        {title}
      </span>
      <span className="text-xs tabular-nums">{unit}</span>
    </button>
  );
}
