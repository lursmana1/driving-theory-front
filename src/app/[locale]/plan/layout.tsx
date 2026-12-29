import type { ReactNode } from "react";
import { ExtraMessages } from "@/i18n/ExtraMessages";

/** The study plan's client components also need the `StudyPlan` namespace. */
export default function PlanLayout({ children }: { children: ReactNode }) {
  return <ExtraMessages namespaces={["StudyPlan"]}>{children}</ExtraMessages>;
}
