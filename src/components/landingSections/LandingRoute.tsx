import type { ReactNode } from "react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { getLandingTicket, LANDING_TICKETS } from "@/api/landingDemo";
import { Link } from "@/i18n/navigation";
import { LANDING } from "@/CONSTS/landing";
import { DEFAULT_CATEGORY_ID } from "@/CONSTS/categories";
import { DRIVING_LICENCE_HREF } from "@/CONSTS/drivingLicence";
import YardPlan from "@/components/YardExam/YardPlan";
import { getExamYard, getYardMap } from "@/utills/helpers/examYards";
import { LandingSectionHeader } from "./LandingSectionHeader";

/** A yard and a route that read well at this size (the ticket: `LANDING_TICKETS.stage`). */
const YARD_SLUG = "rustavi";
const ROUTE_MAP = "/images/city-routes/kutaisi/route-1.webp";

const PICTURE_SIZES =
  "(min-width: 1024px) 480px, (min-width: 640px) 360px, 100vw";

/** Theory → yard → city: each stage with what it really looks like, and links to the practical modules. */
export default async function LandingRoute() {
  const t = await getTranslations("Home");

  return (
    <section
      id="route"
      className={LANDING.section}
      aria-labelledby="route-title"
    >
      <div className={`section ${LANDING.sideBySide}`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <LandingSectionHeader
            id="route-title"
            title={t("routeTitle")}
            subtitle={t("routeSubtitle")}
            action={
              /* The whole process (booking, fees, deadlines) lives in the guide. */
              <Link href={DRIVING_LICENCE_HREF} className={LANDING.textLink}>
                {t("routeGuideLink")}
              </Link>
            }
          />
        </div>

        <ol className="space-y-8 sm:space-y-6">
          <Stage
            step={t("routeStep", { n: 1 })}
            title={t("route1Title")}
            text={t("route1Text")}
            picture={<TicketPicture />}
          >
            <Link
              href={`/tickets/${DEFAULT_CATEGORY_ID}`}
              className={LANDING.textLink}
            >
              {t("route1Link")}
            </Link>
          </Stage>

          <Stage
            step={t("routeStep", { n: 2 })}
            plate={t("route30Days")}
            title={t("route2Title")}
            text={t("route2Text")}
            picture={<YardPicture />}
          >
            <Link href="/yard-exam" className={LANDING.textLink}>
              {t("route2Link")}
            </Link>
          </Stage>

          <Stage
            step={t("routeStep", { n: 3 })}
            title={t("route3Title")}
            text={t("route3Text")}
            picture={
              <Image
                src={ROUTE_MAP}
                alt=""
                fill
                sizes={PICTURE_SIZES}
                /* Zoomed in on the route, past the map's small legend. */
                className="origin-[40%_35%] scale-140 object-cover"
              />
            }
          >
            <Link href="/city-exam" className={LANDING.textLink}>
              {t("route3Link")}
            </Link>
            <Link href="/city-exam/routes" className={LANDING.textLink}>
              {t("route3RoutesLink")}
            </Link>
          </Stage>
        </ol>
      </div>
    </section>
  );
}

type StageProps = {
  step: string;
  /** Deadline, drawn like the white plate under a road sign. */
  plate?: string;
  title: string;
  text: string;
  /** Only a picture: the text says the same. */
  picture: ReactNode;
  /** Links. */
  children: ReactNode;
};

function Stage({ step, plate, title, text, picture, children }: StageProps) {
  return (
    <li className="grid gap-4 sm:grid-cols-[15rem_minmax(0,1fr)] sm:items-center sm:gap-8 xl:grid-cols-[21rem_minmax(0,1fr)]">
      <div
        aria-hidden
        className="relative aspect-[3/2] overflow-hidden rounded-card border border-line bg-surface-sunken"
      >
        {picture}
      </div>
      <div>
        <p className="flex items-center gap-3 text-sm text-fg-subtle">
          {step}
          {plate ? (
            <span className="rounded-xs border-2 border-fg bg-surface px-2 text-xs leading-5 font-bold text-fg">
              {plate}
            </span>
          ) : null}
        </p>
        <h3 className={`mt-1 ${LANDING.headingCard}`}>{title}</h3>
        <p className={`mt-1 max-w-lg ${LANDING.body}`}>{text}</p>
        <div className="mt-1 flex flex-wrap gap-x-6">{children}</div>
      </div>
    </li>
  );
}

function YardPicture() {
  const yard = getExamYard(YARD_SLUG);
  const map = getYardMap(YARD_SLUG);
  if (!yard || !map) return null;

  return (
    <YardPlan
      map={map}
      steps={yard.order.map((id) => ({ id, label: "" }))}
      cropped
      className="absolute inset-0 h-full w-full bg-stage"
    />
  );
}

/** A whole small ticket, photo and answers, so it is clear what the exam looks like. */
async function TicketPicture() {
  const ticket = await getLandingTicket(
    LANDING_TICKETS.stage,
    await getLocale(),
  );

  return (
    <div className="flex h-full flex-col bg-surface">
      {/* Only the photo's last part is cut off: a blank bar. */}
      <div className="relative aspect-[1006/464] shrink-0 overflow-hidden">
        <Image
          src={`/ticket_media/new/ticketIMG-${LANDING_TICKETS.stage}.jpg`}
          alt=""
          fill
          sizes={PICTURE_SIZES}
          className="scale-102 object-cover object-top"
        />
      </div>
      <ol className="flex flex-1 flex-col divide-y divide-line border-t border-line text-sm font-medium text-fg sm:max-xl:text-xs">
        {ticket?.answers.map((answer, index) => (
          <li key={answer} className="flex flex-1 items-center gap-3 px-3">
            <span className="font-bold tabular-nums">{index + 1}</span>
            {answer}
          </li>
        ))}
      </ol>
    </div>
  );
}
