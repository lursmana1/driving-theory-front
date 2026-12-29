"use client";

import { useEffect, useState } from "react";
import { getReadiness } from "@/api/userStats";
import type { ReadinessScore } from "@/lib/types/userStats";

/** A signed-in learner's readiness in one category. */
export function useReadiness(
  categoryId: number,
): ReadinessScore | "loading" | "failed" {
  const [loaded, setLoaded] = useState<{
    for: number;
    result: ReadinessScore | "failed";
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const show = (result: ReadinessScore | "failed") => {
      if (!cancelled) setLoaded({ for: categoryId, result });
    };
    getReadiness(categoryId).then(show, () => show("failed"));
    return () => {
      cancelled = true;
    };
  }, [categoryId]);

  return loaded?.for === categoryId ? loaded.result : "loading";
}
