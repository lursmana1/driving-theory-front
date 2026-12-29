"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { LineIcon, type LineIconName } from "@/components/Icon/LineIcon";
import { Link, usePathname } from "@/i18n/navigation";
import {
  APP_EXAM_HREF,
  APP_PLAN_HREF,
  APP_SIGNS_HREF,
  APP_TICKETS_HREF,
} from "@/utills/helpers/appMode";
import { isActivePath } from "@/utills/helpers/pathMatch";

type AppTab = { href: string; label: string; icon: LineIconName };

/**
 * The bottom bar of the installed app: the four things the app is for.
 * The profile is on the first screen, the rest of the website is not in the app. `AppShell` decides when it shows;
 * while it is on the page, `--app-tab-bar` (globals.css) holds its height.
 */
export default function AppTabBar() {
  const tHeader = useTranslations("Header");
  const tA11y = useTranslations("A11y");
  const pathname = usePathname();
  /** The bar answers a tap at once, also when the page needs a moment. `AppShell` starts it afresh on every page (`key`). */
  const [opening, setOpening] = useState<string | null>(null);

  const tabs: AppTab[] = [
    { href: APP_TICKETS_HREF, label: tHeader("navTickets"), icon: "ticket" },
    { href: APP_EXAM_HREF, label: tHeader("navExam"), icon: "timer" },
    { href: APP_PLAN_HREF, label: tHeader("navPlan"), icon: "road" },
    { href: APP_SIGNS_HREF, label: tHeader("navSigns"), icon: "sign" },
  ];

  return (
    <nav
      data-app-tab-bar
      aria-label={tA11y("appTabs")}
      // A long press would open the browser's link menu ("Open in new tab").
      onContextMenu={(e) => e.preventDefault()}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pb-[env(safe-area-inset-bottom,0px)]"
    >
      <ul className="mx-auto flex max-w-xl">
        {tabs.map((tab) => (
          <AppTabItem
            key={tab.icon}
            tab={tab}
            active={
              opening ? opening === tab.href : isActivePath(pathname, tab.href)
            }
            onTap={() => setOpening(tab.href)}
          />
        ))}
      </ul>
    </nav>
  );
}

type AppTabItemProps = { tab: AppTab; active: boolean; onTap: () => void };

function AppTabItem({ tab, active, onTap }: AppTabItemProps) {
  const look = active
    ? "border-accent text-accent"
    : "border-transparent text-fg-muted active:bg-fg/5";
  return (
    <li className="min-w-0 flex-1">
      <Link
        href={tab.href}
        // The whole page ahead of the tap, not only its loading state: with four tabs that is cheap.
        prefetch
        onNavigate={onTap}
        aria-current={active ? "page" : undefined}
        className={`group flex h-14 flex-col items-center justify-center gap-0.5 border-t-2 text-2xs font-medium transition-colors ${look}`}
      >
        <LineIcon
          name={tab.icon}
          className="h-6 w-6 transition-transform duration-100 group-active:scale-90"
        />
        <span className="max-w-full truncate px-1">{tab.label}</span>
      </Link>
    </li>
  );
}
