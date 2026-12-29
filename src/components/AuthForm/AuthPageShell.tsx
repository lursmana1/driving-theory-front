import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { AuthAppBack } from "./AuthAppBack";
import { AUTH_CARD_CLASS, AUTH_TITLE_CLASS } from "./authStyles";
import PravaLogo from "../../../public/images/jpg/pravaLogo.jpg";

/** Page frame shared by /auth, /auth/forgot-password and /auth/reset-password. */
export default function AuthPageShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen py-8 font-georgian installed:relative installed:mx-auto installed:max-w-md installed:animate-app-page installed:py-0">
      <AuthAppBack />
      <div className="section mb-6 installed:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-lg font-bold text-fg"
        >
          {/* The same round logo as the site header. */}
          <Image
            src={PravaLogo}
            alt=""
            width={36}
            height={36}
            className="rounded-full"
          />
          prava.ge
        </Link>
      </div>
      {/* `!`: `section` comes later in the same CSS layer. */}
      <div className="section installed:px-4!">{children}</div>
    </main>
  );
}

/** Centered card used by the forgot/reset password pages. */
export function AuthCard({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center py-12 installed:min-h-0 installed:justify-start installed:py-0">
      <div className={AUTH_CARD_CLASS}>
        <h1 className={AUTH_TITLE_CLASS}>{title}</h1>
        {intro ? (
          <p className="mt-2 text-sm leading-6 text-fg-muted">{intro}</p>
        ) : null}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
