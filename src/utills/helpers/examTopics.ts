import type { Subject } from "@/lib/types/subject";

/** The topics an exam is made of; `null` = all of them. */
export type ExamTopics = readonly number[] | null;

/** The address of an exam. All topics = no list: the server counts it as a full exam. */
export function examHref(categoryId: number, topics: ExamTopics): string {
  const params = new URLSearchParams({ category: String(categoryId) });
  if (topics) params.set("subjects", topics.join(","));
  return `/exam?${params}`;
}

/** The choice with one topic switched on or off, in the list's order; `null` once every topic is chosen. */
export function toggleTopic(
  topics: ExamTopics,
  id: number,
  allIds: readonly number[],
): ExamTopics {
  const chosen = new Set(topics ?? allIds);
  if (!chosen.delete(id)) chosen.add(id);
  return chosen.size === allIds.length
    ? null
    : allIds.filter((topicId) => chosen.has(topicId));
}

/** How many questions the chosen topics have together. */
export function countTopicQuestions(
  topics: ExamTopics,
  subjects: readonly Subject[],
): number {
  return subjects
    .filter(({ id }) => !topics || topics.includes(id))
    .reduce((sum, { questionsCount }) => sum + (questionsCount ?? 0), 0);
}
