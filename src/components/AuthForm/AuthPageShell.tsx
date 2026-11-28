import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import PravaLogo from "../../../public/images/jpg/pravaLogo.jpg";

/** Page frame shared by /auth, /auth/forgot-password and /auth/reset-password. */
export default function AuthPageShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen py-8 font-georgian">
      <div className="section mb-6">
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
      <div className="section">{children}</div>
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
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center py-12">
      <div className="rounded-card border border-line bg-surface p-8 shadow-overlay sm:p-10">
        <h1 className="font-georgian text-2xl font-bold text-fg">{title}</h1>
        {intro ? (
          <p className="mt-2 text-sm leading-6 text-fg-muted">{intro}</p>
        ) : null}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
