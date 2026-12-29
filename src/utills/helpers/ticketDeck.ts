import { DEFAULT_CATEGORY_ID, isValidCategoryId } from "@/CONSTS/categories";
import { isKnownSubjectId } from "@/CONSTS/subjects";
import type { ExamQuestion } from "@/lib/types/exam";

/** The tickets the learner goes through in the app: one category, and one topic of it or all of them (`null`). */
export type TicketFilter = { categoryId: number; subjectId: number | null };

/** What is loaded so far. `tickets` is keyed by the place in the list, from 0. */
export type TicketDeck = {
  total: number;
  tickets: Readonly<Record<number, ExamQuestion>>;
  batches: readonly number[];
};

/** A ticket, or the partner card that comes after it. */
export type DeckPlace = { index: number; onPartner: boolean };

/** Kept on the phone: the last choice and the last ticket of every choice (by `filterKey`). */
export type SavedTickets = {
  version: 1;
  filter: TicketFilter;
  places: Readonly<Record<string, number>>;
};

/** Tickets per request: the API never gives more than 20. */
export const DECK_BATCH_SIZE = 20;

/** The partner card is a screen of its own here, so it comes less often than in the website's list. */
export const DECK_PARTNER_EVERY = 10;

/** The next batch is asked for this many tickets before it is needed. */
const LOAD_AHEAD = 5;

export function filterKey({ categoryId, subjectId }: TicketFilter): string {
  return `${categoryId}:${subjectId ?? "all"}`;
}

const batchOf = (index: number) => Math.floor(index / DECK_BATCH_SIZE) + 1;

/** A saved place can be past the end when the list got shorter since. */
export function clampIndex(index: number, total: number): number {
  return Math.max(0, Math.min(index, total - 1));
}

/** Batches the learner needs around `index` (its own one first) that are not there yet. */
export function missingBatches(
  deck: TicketDeck | undefined,
  index: number,
): number[] {
  const last = deck ? deck.total - 1 : index;
  const nearby = [index, index + LOAD_AHEAD, index - 1].filter(
    (i) => i === index || (i >= 0 && i <= last),
  );
  const loaded = deck?.batches ?? [];
  return [...new Set(nearby.map(batchOf))].filter((b) => !loaded.includes(b));
}

/** The deck with one more batch in it. */
export function addBatch(
  deck: TicketDeck | undefined,
  batch: number,
  loaded: { questions: ExamQuestion[]; total: number },
): TicketDeck {
  const start = (batch - 1) * DECK_BATCH_SIZE;
  const added = Object.fromEntries(
    loaded.questions.map((question, i) => [start + i, question]),
  );
  return {
    total: loaded.total,
    tickets: { ...deck?.tickets, ...added },
    batches: [...(deck?.batches ?? []), batch],
  };
}

const partnerFollows = (index: number, hasPartner: boolean) =>
  hasPartner && (index + 1) % DECK_PARTNER_EVERY === 0;

/** Where „next“ leads; null on the last ticket. */
export function nextPlace(
  { index, onPartner }: DeckPlace,
  total: number,
  hasPartner: boolean,
): DeckPlace | null {
  if (index >= total - 1) return null;
  if (!onPartner && partnerFollows(index, hasPartner)) {
    return { index, onPartner: true };
  }
  return { index: index + 1, onPartner: false };
}

/** Where „previous“ leads; null on the first ticket. */
export function previousPlace(
  { index, onPartner }: DeckPlace,
  hasPartner: boolean,
): DeckPlace | null {
  if (onPartner) return { index, onPartner: false };
  if (index === 0) return null;
  return {
    index: index - 1,
    onPartner: partnerFollows(index - 1, hasPartner),
  };
}

/** The category and topic of a link; null when they are not real ones. */
function toFilter(
  categoryId: unknown,
  subjectId: unknown,
): TicketFilter | null {
  if (typeof categoryId !== "number" || !isValidCategoryId(categoryId)) {
    return null;
  }
  const known = typeof subjectId === "number" && isKnownSubjectId(subjectId);
  return { categoryId, subjectId: known ? subjectId : null };
}

const isPlace = (value: unknown): value is number =>
  Number.isInteger(value) && Number(value) >= 0;

const NOTHING_SAVED: SavedTickets = {
  version: 1,
  filter: { categoryId: DEFAULT_CATEGORY_ID, subjectId: null },
  places: {},
};

/** Reads what the phone kept. Anything broken starts over instead of breaking the screen. */
export function parseSavedTickets(raw: string | null): SavedTickets {
  if (!raw) return NOTHING_SAVED;
  try {
    // Our own JSON, but it may be old or edited: every field is checked below.
    const saved = JSON.parse(raw) as Partial<SavedTickets> | null;
    const filter = toFilter(
      saved?.filter?.categoryId,
      saved?.filter?.subjectId,
    );
    if (saved?.version !== 1 || !filter) return NOTHING_SAVED;
    const places = Object.fromEntries(
      Object.entries(saved.places ?? {}).filter(([, place]) => isPlace(place)),
    );
    return { version: 1, filter, places };
  } catch {
    return NOTHING_SAVED;
  }
}

/** Makes `filter` the current choice; with `index` also remembers the ticket. */
export function withPlace(
  saved: SavedTickets,
  filter: TicketFilter,
  index?: number,
): SavedTickets {
  if (index == null) return { ...saved, filter };
  return {
    ...saved,
    filter,
    places: { ...saved.places, [filterKey(filter)]: index },
  };
}

export type TicketLink = {
  /** One ticket on its own (a search by number, a link from the profile or the plan). */
  questionId: string | null;
  /** A choice that wins over the saved one. */
  filter: TicketFilter | null;
};

const toNumber = (value: string | null) =>
  value && /^\d+$/.test(value) ? Number(value) : null;

/** What the address of the app's tickets screen asks for (built by `appPathFor`). */
export function readTicketLink(
  params: Pick<URLSearchParams, "get">,
): TicketLink {
  const questionId = toNumber(params.get("questionId"));
  return {
    questionId: questionId == null ? null : String(questionId),
    filter: toFilter(
      toNumber(params.get("category")),
      toNumber(params.get("subjects")),
    ),
  };
}
