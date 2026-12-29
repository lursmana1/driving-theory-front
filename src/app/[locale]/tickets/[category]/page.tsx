import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { getTicketQuestions } from "@/api/questions";
import { apiErrorStatus } from "@/api/publicApi";
import { getCategoryById, licenseCategories } from "@/CONSTS/categories";
import { getSubjectName, isKnownSubjectId } from "@/CONSTS/subjects";
import { TICKETS_PAGE_SIZE } from "@/CONSTS/pagination";
import Pagination from "@/components/Pagination/Pagination";
import CategoryCardsGrid from "@/components/categoryComponents/CategoryCardsGrid/CategoryCardsGrid";
import TicketsQuizList from "@/components/TicketsQuiz/TicketsQuizList";
import { AdSlot } from "@/components/AdSlot/AdSlot";
import { SlowTapReport } from "@/components/TicketsQuiz/SlowTapReport";
import { pageHref } from "@/utills/helpers/pagination";
import QuestionIdSearch from "@/components/QuestionIdSearch/QuestionIdSearch";
import type { ExamQuestion } from "@/lib/types/exam";
import SubjectAsideMenu from "@/components/SubjectAsideMenu/SubjectAsideMenu";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/pageMeta";
import { ticketsJsonLd } from "@/lib/seo";
import GuestAuthBanner from "@/components/GuestAuth/GuestAuthBanner";

/** Anchor of the ticket list: page links open the new page scrolled to it. */
const TICKETS_LIST_ID = "tickets";

type PageProps = {
  params: Promise<{ locale: string; category: string }>;
  searchParams?: Promise<{
    page?: string;
    size?: string;
    subjects?: string;
    questionId?: string;
  }>;
};

function ticketsListingState(
  category: string,
  sp: { page?: string; subjects?: string; questionId?: string },
  locale: string,
) {
  const rawPage = Number(sp.page ?? "1");
  const page =
    Number.isFinite(rawPage) && rawPage > 1 ? Math.floor(rawPage) : 1;
  const questionId = sp.questionId?.trim() ?? "";
  const subjectsRaw = (sp.subjects ?? "").trim();
  const subjectId = /^\d+$/.test(subjectsRaw) ? Number(subjectsRaw) : null;
  const knownSubject = subjectId != null && isKnownSubjectId(subjectId);
  const isListing = !questionId && (subjectsRaw === "" || knownSubject);

  const params = new URLSearchParams();
  if (isListing && knownSubject && subjectId != null) {
    params.set("subjects", String(subjectId));
  }
  if (isListing && page > 1) params.set("page", String(page));
  const query = params.toString();

  return {
    index: isListing,
    path: query ? `/tickets/${category}?${query}` : `/tickets/${category}`,
    page,
    subjectName:
      knownSubject && subjectId != null
        ? getSubjectName(subjectId, locale)
        : undefined,
  };
}

export async function generateMetadata({ params, searchParams }: PageProps) {
  const { locale, category } = await params;
  const sp = searchParams ? await searchParams : {};
  const cat = getCategoryById(Number(category));
  const categoryLabel = cat?.name ?? category;
  const listing = ticketsListingState(category, sp, locale);
  return pageMeta("tickets", {
    locale,
    path: listing.path,
    category: categoryLabel,
    subject: listing.subjectName,
    page: listing.page,
    index: listing.index,
  });
}

export default async function TicketsCategoryPage({
  params,
  searchParams,
}: PageProps) {
  const { locale, category } = await params;
  const sp = searchParams ? await searchParams : {};

  const categoryId = Number(category);
  const page = Number(sp.page ?? "1");
  const size = TICKETS_PAGE_SIZE;
  const subjects = sp.subjects ?? "";
  const questionId = sp.questionId?.trim() ?? "";

  const t = await getTranslations("Tickets");
  const tMeta = await getTranslations("Meta");
  const categoryLabel = getCategoryById(categoryId)?.name ?? String(categoryId);
  const listing = ticketsListingState(category, sp, locale);

  let questions: ExamQuestion[] = [];
  let pagination = { page: 1, total: 0 };
  try {
    const result = await getTicketQuestions({
      locale,
      categoryId,
      page,
      size,
      subjects,
      questionId,
    });
    questions = result.questions;
    pagination = { page: result.page, total: result.total };
  } catch (err) {
    // A ticket link with an unknown id shows "not found" below. Anything else (API down) goes to
    // the error page with status 500, so Google never indexes an empty tickets page as a real one.
    if (!(questionId && apiErrorStatus(err) === 404)) throw err;
  }

  const year = new Date().getFullYear();
  const listingHeading = listing.subjectName
    ? tMeta("ticketsTitleCategorySubject", {
        category: categoryLabel,
        subject: listing.subjectName,
      })
    : tMeta("ticketsTitleCategory", { category: categoryLabel, year });
  const listingTitle =
    listing.page > 1
      ? tMeta("ticketsTitlePage", {
          title: listingHeading,
          page: listing.page,
        })
      : listingHeading;
  const nextPageHref =
    pagination.page * TICKETS_PAGE_SIZE < pagination.total
      ? pageHref(
          `/tickets/${category}`,
          { subjects: sp.subjects, size: sp.size },
          pagination.page + 1,
          TICKETS_LIST_ID,
        )
      : null;
  const listingIntro = listing.subjectName
    ? tMeta("ticketsDescriptionCategorySubject", {
        category: categoryLabel,
        subject: listing.subjectName,
      })
    : tMeta("ticketsDescriptionCategory", { category: categoryLabel, year });

  // Hidden in the installed app: `AppShell` is already opening the app's own tickets screen.
  return (
    <div className="section space-y-6 py-8 installed:hidden">
      <JsonLd
        data={ticketsJsonLd({
          locale,
          categoryLabel: listing.subjectName
            ? `${categoryLabel} — ${listing.subjectName}`
            : categoryLabel,
          path: listing.path,
          description: listingIntro,
        })}
      />
      <CategoryCardsGrid
        categories={licenseCategories}
        activeCategoryId={categoryId}
      />

      {questionId && questions.length === 0 && (
        <p className="text-center text-fg-subtle">
          {t("questionNotFound", { id: questionId })}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">
        <SubjectAsideMenu category={category} sp={sp} />

        <main className="space-y-6 order-1 lg:order-2">
          {listing.index ? (
            <h1 className="text-center text-xl font-bold tracking-tight text-fg sm:text-2xl">
              {listingTitle}
            </h1>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Suspense
              fallback={
                <div className="h-10 w-48 bg-surface-strong rounded-xs animate-pulse" />
              }
            >
              <QuestionIdSearch category={category} currentParams={sp} />
            </Suspense>
            <Pagination
              page={pagination.page}
              total={pagination.total}
              pathname={`/tickets/${category}`}
              pageSize={TICKETS_PAGE_SIZE}
              params={{ subjects: sp.subjects, size: sp.size }}
              hash={TICKETS_LIST_ID}
              jump
            />
          </div>

          {questions.length > 0 && (
            <p className="text-sm text-fg-subtle">{t("audioHint")}</p>
          )}

          {/* Page links open the next page scrolled to the list (below the sticky header), not at the top. */}
          <div
            id={TICKETS_LIST_ID}
            className="scroll-mt-14 sm:scroll-mt-16 lg:scroll-mt-20"
          >
            {/* Sign-up banner below the first tickets: it appears only after /auth/me answers, so at the top it pushed the page down (CLS). */}
            <TicketsQuizList
              questions={questions}
              insert={<GuestAuthBanner />}
              ad={<AdSlot slot="tickets" />}
              categoryId={categoryId}
              showScore={!questionId}
              nextPageHref={nextPageHref}
            />
            <SlowTapReport />
          </div>

          <div className="flex flex-wrap justify-end gap-4">
            <Pagination
              page={pagination.page}
              total={pagination.total}
              pathname={`/tickets/${category}`}
              pageSize={TICKETS_PAGE_SIZE}
              params={{ subjects: sp.subjects, size: sp.size }}
              hash={TICKETS_LIST_ID}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
