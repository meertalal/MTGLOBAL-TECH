import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";

type ProcessSectionHeaderProps = {
  titleId: string;
  eyebrow: string;
  title: string;
  description?: string;
  sectionHeaderStyle?: boolean;
};

/**
 * Shared section header used by the process and pricing sections.
 */
export default function ProcessSectionHeader({
  titleId,
  eyebrow,
  title,
  description,
  sectionHeaderStyle = false,
}: ProcessSectionHeaderProps) {
  return (
    <Reveal>
      {sectionHeaderStyle ? (
        <SectionHeader
          titleId={titleId}
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="mb-7 sm:mb-10 lg:mb-12 2xl:mb-14"
        />
      ) : (
        <header className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-3 font-oswald text-[11px] font-semibold uppercase tracking-[0.32em] text-[#ffc50a] sm:text-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a]" />
            {eyebrow}
            <span className="h-px w-10 bg-gradient-to-r from-[#ffc50a]/60 to-transparent sm:w-14" aria-hidden="true" />
          </p>
          <h2 id={titleId} data-text={title} className="outline-title process-outline-title">
            {title}
          </h2>
          {description && (
            <p className="mx-auto mt-4 max-w-xl font-hand text-[17px] leading-[1.7] text-white/55 sm:text-lg">
              {description}
            </p>
          )}
        </header>
      )}
    </Reveal>
  );
}
