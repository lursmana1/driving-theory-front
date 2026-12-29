import type { ExamQuestion } from "@/lib/types/exam";
import type { ExamQuestionState } from "./examQuestionStates";

/** How a ticket was answered last. The topic and the categories are kept too: they are counted without the tickets. */
type TicketAnswer = {
  right: boolean;
  subjectId: number;
  categories: readonly number[];
};

/** By ticket number. */
export type TicketAnswers = Readonly<Record<string, TicketAnswer>>;

/** A topic of one category. */
export type TopicProgress = {
  id: number;
  name: string;
  /** Its tickets; null while the counts are not there (no connection). */
  total: number | null;
  /** How many of them were right the last time. */
  right: number;
};

type AnsweredTicket = Pick<ExamQuestion, "id" | "subject" | "categories">;

/** The last answer counts: a mistake answered right later is right, and the other way round. */
export function withAnswer(
  answers: TicketAnswers,
  { id, subject, categories }: AnsweredTicket,
  right: boolean,
): TicketAnswers {
  return { ...answers, [id]: { right, subjectId: subject, categories } };
}

function isAnswer(value: unknown): value is TicketAnswer {
  if (!value || typeof value !== "object") return false;
  // Our own JSON, but it may be old or edited: every field is checked here.
  const { right, subjectId, categories } = value as Partial<TicketAnswer>;
  return (
    typeof right === "boolean" &&
    typeof subjectId === "number" &&
    Array.isArray(categories)
  );
}

/** Reads what the phone kept; drops what is broken in it. */
export function parseTicketAnswers(raw: string | null): TicketAnswers {
  try {
    const kept: unknown = JSON.parse(raw ?? "{}");
    return Object.fromEntries(
      Object.entries(kept ?? {}).filter(([, answer]) => isAnswer(answer)),
    );
  } catch {
    return {};
  }
}

/** Every topic with its right answers in this category. */
export function topicProgress(
  topics: readonly Omit<TopicProgress, "right">[],
  answers: TicketAnswers,
  categoryId: number,
): TopicProgress[] {
  const rightById = new Map<number, number>();
  for (const { right, subjectId, categories } of Object.values(answers)) {
    if (!right || !categories.includes(categoryId)) continue;
    rightById.set(subjectId, (rightById.get(subjectId) ?? 0) + 1);
  }
  return topics.map((topic) => ({
    ...topic,
    right: rightById.get(topic.id) ?? 0,
  }));
}

/** Every ticket of the topic was right the last time. */
export function isTopicDone({
  total,
  right,
}: Pick<TopicProgress, "total" | "right">): boolean {
  return total != null && right >= total;
}

/** The next topic with something left in it, from the start again after the last one; null when there is none. */
export function nextOpenTopic(
  topics: readonly TopicProgress[],
  afterId: number,
): TopicProgress | null {
  const at = topics.findIndex(({ id }) => id === afterId);
  const inOrder = [
    ...topics.slice(at + 1),
    ...topics.slice(0, Math.max(0, at)),
  ];
  return inOrder.find((topic) => !isTopicDone(topic)) ?? null;
}

export function ticketState(
  answers: TicketAnswers,
  ticketId: string | number,
): ExamQuestionState {
  const answer = answers[String(ticketId)];
  if (!answer) return "open";
  return answer.right ? "correct" : "wrong";
}
