import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/types/exam";
import {
  addBatch,
  clampIndex,
  missingBatches,
  nextPlace,
  parseSavedTickets,
  previousPlace,
  readTicketLink,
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

  it("stops at both ends, with no partner card after the last ticket", () => {
    expect(previousPlace(at(0), true)).toBeNull();
    expect(nextPlace(at(9), 10, true)).toBeNull();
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
    expect(withPlace(read, start.filter).places).toEqual(read.places);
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

describe("readTicketLink", () => {
  const link = (query: string) => readTicketLink(new URLSearchParams(query));

  it("reads one ticket or a choice", () => {
    expect(link("questionId=310").questionId).toBe("310");
    expect(link("category=2&subjects=20").filter).toEqual({
      categoryId: 2,
      subjectId: 20,
    });
  });

  it("ignores what is not a real ticket number, category or topic", () => {
    expect(link("questionId=abc&category=77")).toEqual({
      questionId: null,
      filter: null,
    });
    expect(link("category=2&subjects=1,2").filter?.subjectId).toBeNull();
    expect(link("")).toEqual({ questionId: null, filter: null });
  });
});
