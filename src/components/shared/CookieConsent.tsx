import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Cookie } from "lucide-react";

const COOKIE_CONSENT_KEY = "mir-talal-cookie-consent";

type CookieConsentChoice = "all" | "essential";
type Status = "hidden" | "showing" | "hiding";

function hasStoredChoice() {
  try {
    return Boolean(window.localStorage.getItem(COOKIE_CONSENT_KEY));
  } catch {
    return false;
  }
}

export default function CookieConsent() {
  const [status, setStatus] = useState<Status>("hidden");

  useEffect(() => {
    if (hasStoredChoice()) return;
    const timer = window.setTimeout(() => setStatus("showing"), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const choose = (choice: CookieConsentChoice) => {
    try {
      window.localStorage.setItem(
        COOKIE_CONSENT_KEY,
        JSON.stringify({ choice, date: new Date().toISOString() }),
      );
    } catch {
      // Storage can be unavailable in private mode; the banner still closes.
    }
    setStatus("hiding");
    window.setTimeout(() => setStatus("hidden"), 250);
  };

  if (status === "hidden") return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] px-3 pb-3 sm:px-6 sm:pb-5">
      <div
        role="dialog"
        aria-live="polite"
        aria-label="Cookie preferences"
        className={`pointer-events-auto mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl border border-[#ffc50a]/20 bg-[#0d0d0d]/95 p-4  backdrop-blur-md transition duration-300 motion-reduce:transition-none sm:p-5 lg:flex-row lg:items-center lg:gap-6 ${
          status === "showing"
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0"
        }`}
      >
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ffc50a]/12 text-[#ffc50a]">
            <Cookie className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-oswald text-sm font-medium uppercase tracking-[0.08em] text-white">
              Cookies &amp; privacy
            </p>
            <p className="mt-1 font-hand text-[15px] leading-relaxed text-white/60 [word-spacing:0.08em]">
              Essential cookies keep the site working. With your permission I
              would also use analytics cookies to understand how pages are
              used. Read the{" "}
              <Link
                to="/cookies"
                className="font-semibold text-[#ffc50a] underline decoration-[#ffc50a]/40 underline-offset-2 transition hover:text-[#ffd23f]"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center lg:ml-auto">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#ffc50a] px-5 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-[#141414] transition duration-200 hover:border-[#ffc50a] hover:bg-[#141414] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc50a]"
          >
            Essential only
            <ArrowRight
              size={16}
              className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => choose("all")}
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#ffc50a] px-5 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-[#141414] transition duration-200 hover:border-[#ffc50a] hover:bg-[#141414] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc50a]"
          >
            Accept all
            <ArrowRight
              size={16}
              className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
