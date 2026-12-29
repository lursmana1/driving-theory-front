import type { User } from "@/lib/auth";

/** The name, or the e-mail of someone who gave none. */
export function userDisplayName(user: User): string {
  return [user.name, user.surname].filter(Boolean).join(" ") || user.email;
}

/** The category with the most mistakes to repeat today; null when nothing waits. The API sends the most due first. */
export function dueMistakes(
  user: User | null,
): { categoryId: number; dueNow: number } | null {
  return user?.trainer?.find(({ dueNow }) => dueNow > 0) ?? null;
}
