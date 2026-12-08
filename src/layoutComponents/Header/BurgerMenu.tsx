"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { navLinks } from "@/CONSTS/navLinks";
import { moreInfoLinks } from "@/CONSTS/moreInfoLinks";

import { useUser } from "@/contexts/UserContext";
import { InstallAppItem } from "@/components/Pwa/InstallAppItem";
import Image from "next/image";
import FireImage from "../../../public/images/jpg/fire.webp";
import { useInstallPrompt } from "@/utills/helpers/hooks/useInstallPrompt";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  burgerAccountLink,
  burgerDivider,
  burgerDrawer,
  burgerNavItem,
  burgerNavItemActive,
  burgerOverlay,
  burgerSubItem,
} from "./headerStyles";

/** The phone menu leaves out links marked `showInBurger: false` (it would start scrolling on small phones). */
const burgerMoreLinks = moreInfoLinks.filter((link) => link.showInBurger);

function isActivePath(pathname: string, href: string) {
  const base = href.replace(/\/\d+$/, "");
  if (base === "/") return pathname === "/";
  return pathname === base || pathname.startsWith(`${base}/`);
}

export default function BurgerMenu() {
  const user = useUser();
  const tAuth = useTranslations("Auth");
  const tHeader = useTranslations("Header");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const { canInstall, install, guide } = useInstallPrompt();

  const closeMenu = () => {
    setIsClosing(true);
    setTimeout(() => {
      setMenuOpen(false);
      setIsClosing(false);
    }, 200);
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    if (menuOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        aria-label={menuOpen ? tHeader("closeMenu") : tHeader("openMenu")}
        className={`relative z-60 flex h-11 w-11 shrink-0 touch-manipulation flex-col items-center justify-center gap-1.5 rounded-control transition-colors hover:bg-fg/5 lg:hidden`}
      >
        <span
          className={`block h-0.5 w-6 rounded-full transition-all duration-200 bg-fg ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
        />
        <span
          className={`block h-0.5 w-6 rounded-full transition-all duration-200 bg-fg ${menuOpen ? "opacity-0 scale-0" : ""}`}
        />
        <span
          className={`block h-0.5 w-6 rounded-full transition-all duration-200 bg-fg ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </button>

      {menuOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <>
            <div
              className={`fixed inset-x-0 bottom-0 top-12 z-100 backdrop-blur-sm transition-opacity duration-200 sm:top-14 lg:hidden ${burgerOverlay} ${
                isClosing ? "opacity-0" : "opacity-100"
              }`}
              aria-hidden
              role="dialog"
              onClick={closeMenu}
            />
            <nav
              id="mobile-menu"
              role="navigation"
              aria-label="Mobile navigation"
              className={`fixed left-0 right-0 top-12 z-110 max-h-[min(100dvh-3rem,calc(100vh-3rem))] overflow-y-auto sm:top-14 lg:hidden ${burgerDrawer} ${
                isClosing ? "burger-menu-exit" : "burger-menu-enter"
              }`}
            >
              <div className="section flex flex-col pb-4 pt-2">
                <ul className="flex flex-col">
                  {navLinks.map((link) => {
                    const active = isActivePath(pathname, link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={closeMenu}
                          aria-current={active ? "page" : undefined}
                          className={`${burgerNavItem} ${active ? burgerNavItemActive : ""}`}
                        >
                          {tHeader(link.labelKey)}
                        </Link>
                      </li>
                    );
                  })}
                  <li className="mt-2 border-t border-line pt-2">
                    <p className="px-3 pt-1 pb-1 text-2xs font-semibold uppercase tracking-wide text-fg-subtle">
                      {tHeader("navMoreInfo")}
                    </p>
                    <ul className="flex flex-col">
                      {burgerMoreLinks.map((link) => {
                        const active = isActivePath(pathname, link.href);
                        return (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={closeMenu}
                              aria-current={active ? "page" : undefined}
                              className={`${burgerSubItem} ${active ? burgerNavItemActive : ""}`}
                            >
                              {tHeader(link.labelKey)}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                </ul>

                <div className={burgerDivider}>
                  {user ? (
                    <Link
                      href="/profile"
                      onClick={closeMenu}
                      className={burgerAccountLink}
                    >
                      <span className="text-left">{tAuth("profile")}</span>
                    </Link>
                  ) : (
                    <Link
                      href="/auth"
                      onClick={closeMenu}
                      className={burgerAccountLink}
                    >
                      {tAuth("login")}
                    </Link>
                  )}
                  {/* Phones: the streak lives here (the header keeps the theme button). */}
                  {user?.streak && user.streak.current > 0 && (
                    <Link
                      href="/profile"
                      onClick={closeMenu}
                      title={tAuth("streakDayHint")}
                      className={`${burgerAccountLink} w-full gap-2 sm:hidden`}
                    >
                      <Image
                        src={FireImage}
                        alt=""
                        aria-hidden
                        className="h-4 w-auto"
                      />
                      {tAuth("streakLabel", { count: user.streak.current })}
                    </Link>
                  )}
                  <div>
                    <InstallAppItem
                      canInstall={canInstall}
                      guide={guide}
                      onInstall={() => {
                        closeMenu();
                        void install();
                      }}
                    />
                  </div>
                </div>
              </div>
            </nav>
          </>,
          document.body,
        )}
    </>
  );
}
