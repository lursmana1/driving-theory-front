import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanTopicSign } from "@/components/StudyPlan/PlanTopicSign";
import {
  isTopicDone,
  type TopicProgress,
} from "@/utills/helpers/ticketAnswers";

type AppTopicRowProps = {
  topic: TopicProgress;
  /** Some ticket of the category is right already: every topic then shows „0 / 18“ and not only its size. */
  isStarted: boolean;
  /** „Continue“ leads into this one. */
  isCurrent: boolean;
  onOpen: () => void;
};

/** A topic: its sign, its name, how many tickets are right. Green once all of them are. */
export function AppTopicRow({
  topic,
  isStarted,
  isCurrent,
  onOpen,
}: AppTopicRowProps) {
  const { id, name, total, right } = topic;
  const isDone = isTopicDone(topic);

  const look = () => {
    if (isDone) return "bg-hero-done text-on-hero active:brightness-90";
    return `active:bg-surface-sunken ${isCurrent ? "bg-accent-soft" : ""}`;
  };
  const count = () => {
    if (total == null) return null;
    return isStarted ? `${right} / ${total}` : total;
  };

  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        aria-current={isCurrent ? "step" : undefined}
        className={`flex min-h-16 w-full items-center gap-3 px-4 py-2.5 text-left ${look()}`}
      >
        <PlanTopicSign subjectId={id} size="tile" />
        <span className="min-w-0 flex-1 text-body leading-snug font-semibold">
          {name}
        </span>
        <span
          className={`shrink-0 text-sm tabular-nums ${isDone || isCurrent ? "font-semibold" : "text-fg-muted"}`}
        >
          {count()}
        </span>
        {isDone && (
          <LineIcon name="check" strokeWidth={3} className="h-5 w-5 shrink-0" />
        )}
      </button>
    </li>
  );
}
