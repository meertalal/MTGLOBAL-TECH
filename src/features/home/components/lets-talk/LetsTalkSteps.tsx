import { letsTalkSteps } from "../../data/lets-talk.data";
import type { LucideIcon } from "lucide-react";

export type LetsTalkStep = {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};

type LetsTalkStepsProps = {
  steps?: readonly LetsTalkStep[];
};

/** Steps — same font/icon language as contact rows below (DRY). */
export default function LetsTalkSteps({
  steps = letsTalkSteps,
}: LetsTalkStepsProps) {
  return (
    <ul className="grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-2">
      {steps.map(({ id, title, description, Icon }) => (
        <li key={id} className="flex min-w-0 items-start gap-3.5">
          <span
            className="
              inline-flex h-11 w-11 shrink-0 items-center justify-center
              rounded-[0.85rem] border border-[#ffc50a] bg-[#ffc50a] text-[#141414]
            "
          >
            <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div className="min-w-0 pt-0.5">
            <h3 className="font-inter text-[15px] font-medium text-[#ffffff]">
              {title}
            </h3>
            <p className="hero-description mt-0.5 font-inter text-sm leading-relaxed text-[#a3a3a3]">
              {description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
