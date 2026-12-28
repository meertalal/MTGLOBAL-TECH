import type { ReactNode } from "react";

export type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  titleId?: string;
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  titleId,
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={`section-header ${className}`}>
      <div className="section-header-copy">
        {eyebrow && (
          <p className="section-header-eyebrow">
            <span aria-hidden="true" className="section-header-diamond" />
            {eyebrow}
            <span aria-hidden="true" className="section-header-line" />
          </p>
        )}
        <h2
          id={titleId}
          data-text={title}
          className="outline-title section-header-title"
        >
          {title}
        </h2>
      </div>
      {description && (
        <p className="section-header-description">
          {description}
        </p>
      )}
    </header>
  );
}
