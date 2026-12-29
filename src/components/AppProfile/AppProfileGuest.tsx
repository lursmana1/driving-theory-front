import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** Without an account: what it is good for, and the login. */
export function AppProfileGuest() {
  const t = useTranslations("Auth");
  return (
    <section className="bg-hero px-4 py-5 text-on-hero">
      <h2 className="text-xl leading-snug font-bold">
        {t("guestBannerTitle")}
      </h2>
      <p className="mt-1.5 text-sm">{t("guestBannerText")}</p>
      <Link
        href="/auth"
        prefetch
        className="mt-4 flex h-12 items-center justify-center rounded-control bg-on-hero font-bold text-hero transition duration-100 active:scale-98"
      >
        {t("login")}
      </Link>
    </section>
  );
}
