import type { ExamQuestion } from "@/lib/types/exam";
import QuestionImage from "@/components/QuestionImage/QuestionImage";

type ExamQuestionContentProps = {
  question: ExamQuestion;
};

export default function ExamQuestionContent({
  question,
}: ExamQuestionContentProps) {
  const image = question.hasImg ? question.img : null;

  return (
    <div className="mb-3 shrink-0 px-3 sm:mb-4 sm:px-4">
      {image && (
        <QuestionImage
          src={image}
          alt={question.question || ""}
          className="mb-3 max-h-52 sm:max-h-[min(18rem,50dvh)]"
          priority
        />
      )}

      <p
        className={`font-georgian min-w-0 wrap-break-word rounded-control border border-stage-line bg-stage-deep/60 font-medium text-stage-fg sm:tracking-wide ${
          image
            ? "p-3 text-body leading-snug sm:p-4 sm:text-base"
            : "p-4 text-base leading-snug sm:p-6 sm:text-lg sm:leading-relaxed"
        }`}
      >
        {question.question}
      </p>
    </div>
  );
}
