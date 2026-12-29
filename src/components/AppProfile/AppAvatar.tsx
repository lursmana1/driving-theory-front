import type { User } from "@/lib/auth";
import { userDisplayName } from "@/utills/helpers/account";

const SIZE_CLASS = {
  small: "h-8 w-8 text-body",
  large: "h-13 w-13 text-2xl",
} as const;

type AppAvatarProps = { user: User; size: keyof typeof SIZE_CLASS };

/** The first letter of the learner's name. */
export function AppAvatar({ user, size }: AppAvatarProps) {
  // Not `[0]`: a letter can take two characters.
  const [letter] = userDisplayName(user);
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-hero font-bold text-on-hero ${SIZE_CLASS[size]}`}
    >
      {letter}
    </span>
  );
}
