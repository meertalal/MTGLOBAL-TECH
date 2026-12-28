import type { ReactNode } from "react";
import { letsTalkLabelClass } from "./lets-talk.styles";

type LetsTalkFieldProps = {
  label: string;
  required?: boolean;
  htmlFor?: string;
  className?: string;
  children: ReactNode;
};

/** Label + control wrapper (DRY). */
export default function LetsTalkField({
  label,
  required = false,
  htmlFor,
  className = "",
  children,
}: LetsTalkFieldProps) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label
        htmlFor={htmlFor}
        className={`contact-form-label ${letsTalkLabelClass}`}
      >
        {label}
        {required ? (
          <span className="normal-case tracking-normal text-[#ffc50a]"> *</span>
        ) : null}
      </label>
      {children}
    </div>
  );
}
