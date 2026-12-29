import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { AppScreen, AppScreenTop } from "@/components/AppParts/AppScreen";
import HeaderLogo from "@/layoutComponents/Header/HeaderLogo";

type AppPlanFrameProps = {
  /** At the end of the top row. */
  action?: ReactNode;
  children?: ReactNode;
};

/** The plan's screens with the bottom bar: logo and name on top. */
export function AppPlanFrame({ action, children }: AppPlanFrameProps) {
  const title = useTranslations("StudyPlan")("title");
  return (
    <AppScreen title={title}>
      <AppScreenTop>
        <HeaderLogo />
        <p aria-hidden className="min-w-0 truncate text-lg font-bold">
          {title}
        </p>
        {action}
      </AppScreenTop>
      {children}
    </AppScreen>
  );
}

/** The shape of a day while the plan loads: the blue board and its steps. */
export function AppPlanSkeleton() {
  return (
    <div aria-hidden className="flex-1 overflow-hidden">
      <div className="h-39 bg-hero" />
      <div className="space-y-6 px-4 pt-5 motion-safe:animate-pulse">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xs bg-surface-sunken" />
            <div className="h-5 flex-1 rounded-xs bg-surface-sunken" />
          </div>
        ))}
      </div>
    </div>
  );
}
