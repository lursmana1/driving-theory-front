import type { LessonCard } from "@/lib/types/studyPlan";

const GEORGIAN = /[Ⴀ-ჿᲐ-Ჿⴀ-⴯]/;

/**
 * The text a lesson card shows and the audio it offers.
 *
 * The API fills every field in the page language with a Georgian fallback per
 * field (`COALESCE(t.tutor, k.tutor)`). A rule card that has an English or
 * Russian title / body but no tutor text in that language yet would then show
 * the Georgian tutor text (and its Georgian audio) under an English title. In
 * that case the card shows its own-language body and no audio, like a sign card
 * without a recording. Georgian pages, and cards with no translation at all,
 * are unchanged.
 */
export function lessonCardContent(
  card: Pick<LessonCard, "title" | "body" | "tutor" | "audio">,
  locale: string,
): { text: string | null; audio: string | null } {
  const text = card.tutor ?? card.body;
  if (
    locale !== "ka" &&
    card.tutor &&
    GEORGIAN.test(card.tutor) &&
    !GEORGIAN.test(card.title) &&
    card.body &&
    !GEORGIAN.test(card.body)
  ) {
    return { text: card.body, audio: null };
  }
  return { text, audio: card.audio };
}
