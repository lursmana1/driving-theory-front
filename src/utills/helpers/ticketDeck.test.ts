import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/types/exam";
import {
  addBatch,
  clampIndex,
  continueFilter,
  isPastEnd,
  missingBatches,
  nextPlace,
  parseSavedTickets,
  previousPlace,
  readTicketLink,
  ticketListQuery,
  unloadedBatches,
  withCategory,
  withPlace,
  type DeckPlace,
} from "./ticketDeck";

const ticket = (id: number) => ({ id }) as ExamQuestion;
const batchOfTickets = (from: number, count: number, total: number) => ({
  questions: Array.from({ length: count }, (_, i) => ticket(from + i)),
  total,
});
const at = (index: number, onPartner = false): DeckPlace => ({
  index,
  onPartner,
});

describe("loading in batches", () => {
  it("asks for the batch of the ticket first, also when nothing is known yet", () => {
    expect(missingBatches(undefined, 0)).toEqual([1]);
    expect(missingBatches(undefined, 46)).toEqual([3]);
  });

  it("asks for the next batch a few tickets early and for the one before when going back", () => {
    const deck = addBatch(undefined, 2, batchOfTickets(21, 20, 60));
    expect(missingBatches(deck, 25)).toEqual([]);
    expect(missingBatches(deck, 35)).toEqual([3]);
    expect(missingBatches(deck, 20)).toEqual([1]);
  });

  it("asks for nothing past the end and never twice, even if a batch came short", () => {
    const deck = addBatch(undefined, 1, batchOfTickets(1, 3, 5));
    expect(missingBatches(deck, 2)).toEqual([]);
    expect(missingBatches(deck, 4)).toEqual([]);
  });

  it("puts tickets at their place in the list", () => {
    const first = addBatch(undefined, 1, batchOfTickets(1, 20, 25));
    const deck = addBatch(first, 2, batchOfTickets(21, 5, 25));
    expect(deck.tickets[0].id).toBe(1);
    expect(deck.tickets[24].id).toBe(25);
    expect(deck.total).toBe(25);
  });

  it("knows which batches the whole list still needs", () => {
    expect(unloadedBatches(undefined)).toEqual([1]);
    const deck = addBatch(undefined, 2, batchOfTickets(21, 20, 41));
    expect(unloadedBatches(deck)).toEqual([1, 3]);
    const short = addBatch(undefined, 1, batchOfTickets(1, 7, 7));
    expect(unloadedBatches(short)).toEqual([]);
  });

  it("brings a place past the end back to the last ticket", () => {
    expect(clampIndex(500, 30)).toBe(29);
    expect(clampIndex(3, 30)).toBe(3);
    expect(clampIndex(3, 0)).toBe(0);
  });
});

describe("next and previous", () => {
  it("shows the partner card after every tenth ticket, in both directions", () => {
    expect(nextPlace(at(9), 898, true)).toEqual(at(9, true));
    expect(nextPlace(at(9, true), 898, true)).toEqual(at(10));
    expect(previousPlace(at(10), true)).toEqual(at(9, true));
    expect(previousPlace(at(9, true), true)).toEqual(at(9));
  });

  it("goes straight on without a partner", () => {
    expect(nextPlace(at(9), 898, false)).toEqual(at(10));
    expect(previousPlace(at(10), false)).toEqual(at(9));
  });

  it("stops at the first ticket and goes from the last one straight to the end", () => {
    expect(previousPlace(at(0), true)).toBeNull();
    const end = nextPlace(at(9), 10, true);
    expect(end).toEqual(at(10));
    expect(isPastEnd(end.index, 10)).toBe(true);
    expect(isPastEnd(9, 10)).toBe(false);
    expect(isPastEnd(0, 0)).toBe(false);
  });
});

describe("what the phone remembers", () => {
  it("keeps the choice and a place for each choice", () => {
    const start = parseSavedTickets(null);
    const signs = { categoryId: 1, subjectId: 2 };
    const moved = withPlace(withPlace(start, start.filter, 46), signs, 3);
    const read = parseSavedTickets(JSON.stringify(moved));
    expect(read.filter).toEqual(signs);
    expect(read.places).toEqual({ "1:all": 46, "1:2": 3 });
  });

  it("changes the category without forgetting any place", () => {
    const signs = { categoryId: 1, subjectId: 2 };
    const saved = withPlace(parseSavedTickets(null), signs, 3);
    expect(withCategory(saved, 1)).toBe(saved);
    expect(withCategory(saved, 4)).toEqual({
      ...saved,
      filter: { categoryId: 4, subjectId: null },
    });
  });

  it("starts over when the saved text is broken or not ours", () => {
    const empty = parseSavedTickets(null);
    expect(parseSavedTickets("{oops")).toEqual(empty);
    expect(parseSavedTickets("null")).toEqual(empty);
    expect(
      parseSavedTickets('{"version":1,"filter":{"categoryId":77}}'),
    ).toEqual(empty);
  });

  it("drops only the broken parts of a readable text", () => {
    const read = parseSavedTickets(
      '{"version":1,"filter":{"categoryId":2,"subjectId":999},"places":{"2:all":-4,"1:all":7}}',
    );
    expect(read.filter).toEqual({ categoryId: 2, subjectId: null });
    expect(read.places).toEqual({ "1:all": 7 });
  });
});

describe("continueFilter", () => {
  const topic = (id: number, right: number) => ({
    id,
    name: String(id),
    total: 10,
    right,
  });
  const topics = [topic(2, 10), topic(3, 4), topic(4, 0)];
  const signs = { categoryId: 1, subjectId: 3 };
  const savedAt = (index: number) =>
    withPlace(parseSavedTickets(null), signs, index);

  it("has nothing to go on with before the first tickets and in another category", () => {
    expect(continueFilter(parseSavedTickets(null), 1, topics)).toBeNull();
    expect(continueFilter(savedAt(4), 2, topics)).toBeNull();
  });

  it("goes on in the same topic, after its end in the next one that is not done", () => {
    expect(continueFilter(savedAt(4), 1, topics)).toEqual(signs);
    expect(continueFilter(savedAt(10), 1, topics)?.subjectId).toBe(4);
  });

  it("is over when no other topic has anything left", () => {
    const done = [topic(2, 10), topic(3, 10)];
    expect(continueFilter(savedAt(10), 1, done)).toBeNull();
  });

  it("stays with all topics and with a topic whose count is unknown", () => {
    const all = { categoryId: 1, subjectId: null };
    const inAll = withPlace(parseSavedTickets(null), all, 46);
    expect(continueFilter(inAll, 1, topics)).toEqual(all);
    const uncounted = topics.map((each) => ({ ...each, total: null }));
    expect(continueFilter(savedAt(10), 1, uncounted)).toEqual(signs);
  });
});

describe("readTicketLink", () => {
  const link = (query: string) => readTicketLink(new URLSearchParams(query));

  it("reads one ticket or a choice", () => {
    expect(link("questionId=310").questionId).toBe("310");
    expect(link("category=2&subjects=20").filter).toEqual({
      categoryId: 2,
      subjectId: 20,
    });
  });

  it("opens all topics, and reads back what it writes itself", () => {
    const all = { categoryId: 3, subjectId: null };
    const signs = { categoryId: 3, subjectId: 5 };
    const readBack = (filter: typeof all | typeof signs) =>
      readTicketLink(new URLSearchParams(ticketListQuery(filter))).filter;
    expect(readBack(all)).toEqual(all);
    expect(readBack(signs)).toEqual(signs);
  });

  it("opens the list of topics when no single one is named", () => {
    const topics = (categoryId: number | null) => ({
      questionId: null,
      categoryId,
      filter: null,
    });
    expect(link("")).toEqual(topics(null));
    expect(link("category=2")).toEqual(topics(2));
    expect(link("category=2&subjects=1,2")).toEqual(topics(2));
    expect(link("questionId=abc&category=77")).toEqual(topics(null));
  });
});
