"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AppCard } from "@/components/AppParts/AppCard";
import { AppPagerScreen } from "@/components/AppParts/AppPagerScreen";
import { QuestionAudioButton } from "@/components/QuestionAudio/QuestionAudioButton";
import type { AppSignGroup } from "@/lib/types/signs";

type AppSignProps = {
  group: AppSignGroup;
  /** Place of the open sign in the group. */
  index: number;
  onOpenSign: (groupId: number, slug: string) => void;
  onLeave: () => void;
};

/** One sign over the whole screen, „next“ and a swipe go through its group. */
export function AppSign({ group, index, onOpenSign, onLeave }: AppSignProps) {
  const t = useTranslations("SignsPage");
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const { id, kind, signs } = group;
  const { slug, number, name, image, shape, text, audio } = signs[index];
  const nextImage = signs[index + 1]?.image;

  // The next picture is there before the card slides in.
  useEffect(() => {
    if (nextImage) new Image().src = nextImage;
  }, [nextImage]);

  const goTo = (side: "next" | "prev") => {
    setDirection(side);
    onOpenSign(id, signs[side === "next" ? index + 1 : index - 1].slug);
  };
  const goNext = () => {
    if (index === signs.length - 1) onLeave();
    else goTo("next");
  };

  return (
    <AppPagerScreen
      title={t(`groups.${id}`)}
      place={{ number: index + 1, total: signs.length }}
      backLabel={t("close")}
      onLeave={onLeave}
    >
      <AppCard
        key={slug}
        card={{
          id: slug,
          image,
          shape,
          // The name of a marking is its number.
          number: kind === "marking" ? null : number,
          title: name,
          text,
        }}
        direction={direction}
        onPrev={index > 0 ? () => goTo("prev") : undefined}
        onNext={goNext}
        signLinks={{ exceptSlug: slug, onOpenSign }}
      >
        <QuestionAudioButton
          id={`sign-audio-${slug}`}
          src={audio}
          size="bar"
          tone="surface"
          label={t("listen")}
        />
      </AppCard>
    </AppPagerScreen>
  );
}
