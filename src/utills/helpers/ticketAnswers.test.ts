import { describe, expect, it } from "vitest";
import {
  isTopicDone,
  nextOpenTopic,
  parseTicketAnswers,
  ticketState,
  topicProgress,
  withAnswer,
  type TopicProgress,
} from "./ticketAnswers";

const ticket = (id: number, subject: number, categories = [1]) => ({
  id,
  subject,
  categories,
});
const topic = (id: number, right: number, total: number | null = 2) =>
  ({ id, name: `topic ${id}`, right, total }) satisfies TopicProgress;

describe("the last answer of every ticket", () => {
  it("counts right answers by topic and category", () => {
    let answers = withAnswer({}, ticket(10, 3, [1, 2]), true);
    answers = withAnswer(answers, ticket(11, 3), true);
    answers = withAnswer(answers, ticket(12, 3), false);
    answers = withAnswer(answers, ticket(20, 4), true);
    const topics = [
      { id: 3, name: "a", total: 32 },
      { id: 4, name: "b", total: 1 },
      { id: 5, name: "c", total: 9 },
    ];
    const right = (categoryId: number) =>
      topicProgress(topics, answers, categoryId).map((each) => each.right);
    expect(right(1)).toEqual([2, 1, 0]);
    expect(right(2)).toEqual([1, 0, 0]);
  });

  it("forgets a mistake once the ticket is answered right", () => {
    const wrong = withAnswer({}, ticket(10, 3), false);
    expect(ticketState(wrong, 10)).toBe("wrong");
    expect(ticketState(withAnswer(wrong, ticket(10, 3), true), "10")).toBe(
      "correct",
    );
    expect(ticketState(wrong, 11)).toBe("open");
  });

  it("reads back what was kept and drops what is broken", () => {
    const answers = withAnswer({}, ticket(10, 3), true);
    expect(parseTicketAnswers(JSON.stringify(answers))).toEqual(answers);
    expect(
      parseTicketAnswers('{"7":{"right":1},"8":null,"9":{"right":true}}'),
    ).toEqual({});
    expect(parseTicketAnswers("{oops")).toEqual({});
    expect(parseTicketAnswers("null")).toEqual({});
    expect(parseTicketAnswers(null)).toEqual({});
  });
});

describe("topics", () => {
  it("is done only with every ticket right, never on an unknown count", () => {
    expect(isTopicDone(topic(1, 2))).toBe(true);
    expect(isTopicDone(topic(1, 1))).toBe(false);
    expect(isTopicDone(topic(1, 5, null))).toBe(false);
  });

  it("goes on with the next one that has something left", () => {
    const topics = [topic(1, 0), topic(2, 1), topic(3, 2), topic(4, 0)];
    expect(nextOpenTopic(topics, 2)?.id).toBe(4);
    expect(nextOpenTopic(topics, 4)?.id).toBe(1);
  });

  it("never offers the same topic, and nothing when all is done", () => {
    expect(nextOpenTopic([topic(1, 0)], 1)).toBeNull();
    expect(nextOpenTopic([topic(1, 2), topic(2, 0)], 2)).toBeNull();
  });
});
