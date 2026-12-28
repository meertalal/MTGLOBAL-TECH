import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
  pageHeroFromTopClass,
  pageHeroViewportClass,
} from "../../../../components/shared/section.styles";
import { letsTalkCopy, letsTalkSteps } from "../../data/lets-talk.data";
import ContactDetailsRow from "./ContactDetailsRow";
import LetsTalkContactForm from "./LetsTalkContactForm";
import LetsTalkSteps, { type LetsTalkStep } from "./LetsTalkSteps";

type LetsTalkSectionProps = {
  hero?: boolean;
  copy?: { title: string; description: string };
  steps?: readonly LetsTalkStep[];
  /** Render the cinematic home header (gold eyebrow + outline-echo title). */
  cinematicHeader?: boolean;
  sectionHeaderStyle?: boolean;
};

/**
 * Let's Talk — out of outer card.
 * Left: header + steps + contacts · Right: form
 */
export default function LetsTalkSection({
  hero = false,
  copy = letsTalkCopy,
  steps = letsTalkSteps,
  cinematicHeader = false,
  sectionHeaderStyle = false,
}: LetsTalkSectionProps) {
  const titleWords = copy.title.split(" ");
  const titleLineCount = Math.min(3, titleWords.length);
  const titleBase = Math.floor(titleWords.length / titleLineCount);
  const titleRem = titleWords.length % titleLineCount;
  const titleLines: string[] = [];
  let titleWordIndex = 0;
  for (let i = 0; i < titleLineCount; i += 1) {
    const size = titleBase + (i < titleRem ? 1 : 0);
    titleLines.push(titleWords.slice(titleWordIndex, titleWordIndex + size).join(" "));
    titleWordIndex += size;
  }

  return (
    <section
      id="contact"
      aria-labelledby="lets-talk-title"
      className={`
        ${innerSectionClass}
        ${hero ? `${pageHeroFromTopClass} ${pageHeroViewportClass}` : ""}
        bg-[#1a1a1a]
        2xl:px-16
        min-[1920px]:px-20
        min-[2560px]:px-24
      `}
    >
      <div className={`${innerContainerClass} relative z-10`}>
        <div
          className="
            grid grid-cols-1 items-start gap-7
            sm:gap-10
            min-[900px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]
            min-[900px]:gap-10 xl:gap-14
          "
        >
          <Reveal className="min-w-0 min-[900px]:col-start-1 min-[900px]:row-start-1">
            <div className="[&>header]:mb-0">
              {sectionHeaderStyle ? (
                <SectionHeader
                  titleId="lets-talk-title"
                  eyebrow={cinematicHeader ? letsTalkCopy.eyebrow : undefined}
                  title={copy.title}
                  description={copy.description}
                />
              ) : cinematicHeader ? (
                <header>
                  <p className="fw-eyebrow">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a]"
                    />
                    {letsTalkCopy.eyebrow}
                    <span aria-hidden="true" className="h-px w-10 bg-white/15" />
                  </p>
                  <div className="relative mt-4">
                    <h2
                      id="lets-talk-title"
                      data-text={titleLines.join("\n")}
                      className="outline-title"
                    >
                      {titleLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </h2>
                  </div>
                  <p className="fw-description mt-5 max-w-md text-[17px] leading-[1.7]">
                    {copy.description}
                  </p>
                </header>
              ) : (
                <SectionHeader
                  titleId="lets-talk-title"
                  title={copy.title}
                  description={copy.description}
                />
              )}
            </div>
          </Reveal>

          <Reveal
            delay={100}
            className="min-w-0 min-[900px]:col-start-2 min-[900px]:row-span-2 min-[900px]:row-start-1"
          >
            <LetsTalkContactForm />
          </Reveal>

          <Reveal
            delay={80}
            className="flex min-w-0 flex-col gap-6 sm:gap-7 min-[900px]:col-start-1 min-[900px]:row-start-2 min-[900px]:-mt-16 min-[900px]:gap-8"
          >
            <LetsTalkSteps steps={steps} />
            <ContactDetailsRow />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
