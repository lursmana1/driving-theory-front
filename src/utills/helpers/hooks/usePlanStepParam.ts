"use client";

import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useAddressEntry } from "./useAddressEntry";

/** Query key of the open step on `/plan/day/[n]`: a step index or `mistakes`. */
export const PLAN_STEP_QUERY = "step";
export const PLAN_STEP_MISTAKES = "mistakes";
/** Old link form of the mistakes round, still accepted. */
const LEGACY_FIX_QUERY = "fix";

export type PlanStepParam = number | typeof PLAN_STEP_MISTAKES | null;

function parseStep(params: URLSearchParams): PlanStepParam {
  const raw = params.get(PLAN_STEP_QUERY);
  if (raw === PLAN_STEP_MISTAKES || params.get(LEGACY_FIX_QUERY) === "1") {
    return PLAN_STEP_MISTAKES;
  }
  return raw != null && /^\d+$/.test(raw) ? Number(raw) : null;
}

function urlWith(step: Exclude<PlanStepParam, null> | null): URL {
  const url = new URL(window.location.href);
  url.searchParams.delete(LEGACY_FIX_QUERY);
  if (step == null) url.searchParams.delete(PLAN_STEP_QUERY);
  else url.searchParams.set(PLAN_STEP_QUERY, String(step));
  return url;
}

/** The day's open step lives in the URL (`?step=2`): see `useAddressEntry`. */
export function usePlanStepParam() {
  const params = useSearchParams();
  const active = parseStep(new URLSearchParams(params.toString()));
  const { open: openEntry, close: closeEntry } = useAddressEntry(
    active != null,
  );

  const open = useCallback(
    (step: Exclude<PlanStepParam, null>) => openEntry(urlWith(step)),
    [openEntry],
  );
  const close = useCallback(() => closeEntry(urlWith(null)), [closeEntry]);

  return { active, open, close };
}
