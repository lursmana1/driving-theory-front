import Image from "next/image";
import { useTranslations } from "next-intl";
import type { MouseEvent, ReactNode } from "react";
import { LineIcon } from "@/components/Icon/LineIcon";
import { Link } from "@/i18n/navigation";
import PravaLogo from "../../../public/images/jpg/pravaLogo.jpg";

type ExamHeaderProps = {
  timeLabel: ReactNode;
  currentQuestion: number;
  totalQuestions: number;
  correct: number;
  mistakes: number;
  questionId: string | number;
  /** Lets a running exam stop the logo link and ask first. */
  onLogoClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

const cellBase =
  "flex min-w-0 flex-1 items-center justify-center gap-1 truncate border-r border-stage-line px-1 text-sm font-semibold tabular-nums last:border-r-0 sm:px-4";

const infoCell = `${cellBase} text-stage-highlight`;

const logoCell =
  "flex w-11 shrink-0 items-center justify-center rounded-control border border-stage-line bg-stage-deep/80 transition-colors hover:bg-stage-hover";

const ExamHeader = ({
  timeLabel,
  currentQuestion,
  totalQuestions,
  correct,
  mistakes,
  questionId,
  onLogoClick,
}: ExamHeaderProps) => {
  const t = useTranslations("Exam");

  return (
    <div className="flex h-11 w-full min-w-0 items-stretch gap-2">
      <Link
        href="/"
        className={logoCell}
        aria-label="prava.ge"
        onClick={onLogoClick}
      >
        <Image
          src={PravaLogo}
          alt="prava.ge"
          width={18}
          height={18}
          className="h-4.5 w-4.5 shrink-0 object-contain"
        />
      </Link>

      <div className="flex min-w-0 flex-1 overflow-hidden rounded-control border border-stage-line bg-stage-deep/80">
        <div className={infoCell}>{timeLabel}</div>
        <div className={infoCell}>
          {currentQuestion}/{totalQuestions}
        </div>
        <div className={`${cellBase} text-stage-success`}>
          <LineIcon
            name="check"
            label={t("correctCount")}
            strokeWidth={3}
            className="h-3.5 w-3.5"
          />
          {correct}
        </div>
        <div className={`${cellBase} text-stage-danger`}>
          <LineIcon
            name="x"
            label={t("wrongCount")}
            strokeWidth={3}
            className="h-3.5 w-3.5"
          />
          {mistakes}
        </div>
        <div className={infoCell}>#{questionId}</div>
      </div>
    </div>
  );
};

export default ExamHeader;
