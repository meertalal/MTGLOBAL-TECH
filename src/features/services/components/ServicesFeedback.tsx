import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Clock3,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareQuote,
  Star,
} from "lucide-react";
import { useServices } from "../../content/useContent";
import { servicesFeedbackCopy } from "../data/services-page.data";
import Reveal from "../../../components/shared/Reveal";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import { submitFeedback } from "../../feedback/feedback.service";
import { AppSelect } from "../../../components/ui/AppSelect";
import { useSiteSettings } from "../../site-settings/useSiteSettings";
import SectionHeader from "../../../components/shared/SectionHeader";
import "../services-feedback.css";

const fieldClass =
  "w-full min-h-11 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 font-hand text-[15px] tracking-[0.04em] [word-spacing:0.06em] text-white outline-none transition placeholder:text-white/35 focus:border-[#ffc50a]/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-[#ffc50a]/20 sm:text-sm";

const selectTriggerClass =
  "flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-left font-hand text-[15px] font-light tracking-[0.08em] [word-spacing:0.08em] text-white outline-none transition hover:border-[#ffc50a]/40 focus-visible:border-[#ffc50a] focus-visible:ring-4 focus-visible:ring-[#ffc50a]/15 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "mb-1.5 block font-oswald text-[11px] font-light uppercase tracking-[0.1em] [word-spacing:0.08em] text-white/70 sm:text-xs";

const initialForm = { fullName: "", email: "", company: "", designation: "", service: "", message: "" };

const projectStats = [
  { value: "5+", label: "Years of experience" },
  { value: "100+", label: "Projects delivered" },
  { value: "10+", label: "Global markets" },
  { value: "6", label: "Core services" },
] as const;

export default function ServicesFeedback() {
  const services = useServices();
  const contact = useSiteSettings();
  const [form, setForm] = useState(initialForm);
  const [rating, setRating] = useState(5);
  const [hovered, setHovered] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [notice, setNotice] = useState("");

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setNotice("Please complete your name, email and feedback.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus("error");
      setNotice("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setNotice("");

    try {
      const selectedService = services.find((service) => service.title === form.service);
      const serviceId = selectedService && /^\d+$/.test(selectedService.id)
        ? Number(selectedService.id)
        : null;
      const result = await submitFeedback({
        author: form.fullName.trim(),
        email: form.email,
        company: form.company.trim(),
        role: form.designation.trim(),
        message: form.message,
        rating,
        service_id: serviceId,
        service_title: form.service,
        source: "services",
      });
      setStatus("success");
      setNotice(result.message);
      setForm(initialForm);
      setRating(5);
    } catch (error) {
      setStatus("error");
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <section
      id="client-feedback"
      aria-labelledby="client-feedback-title"
      className={`${innerSectionClass} relative isolate scroll-mt-20 overflow-hidden bg-[#0d0d0d] sm:scroll-mt-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#ffc50a]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/[0.03] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-56 w-[42rem] -translate-x-1/2 rounded-full bg-[#ffc50a]/[0.05] blur-3xl"
      />

      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="client-feedback-title"
            eyebrow={servicesFeedbackCopy.eyebrow}
            title={servicesFeedbackCopy.title}
            description={servicesFeedbackCopy.description}
          />
        </Reveal>

        <div className="relative mx-auto mt-10 max-w-6xl overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#141414] shadow-[0_30px_80px_rgba(0,0,0,0.5)] lg:mt-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#ffc50a]/70 to-transparent"
          />
          <div className="grid lg:grid-cols-2">
          <Reveal className="h-full">
          <div className="services-feedback-stats relative flex h-full flex-col justify-center p-7 sm:p-9 lg:p-10">
            <div className="services-feedback-meta-row flex items-center justify-between gap-3">
              <span
                aria-hidden="true"
                className="services-feedback-stars flex items-center gap-1 text-sm text-[#ffc50a]"
              >
                {"★★★★★"}
              </span>
              <span className="services-feedback-meta-label font-oswald text-[10px] font-normal uppercase tracking-[0.3em] text-white/30">
                Project track record
              </span>
            </div>

            <div className="services-feedback-stats-grid mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-8">
              {projectStats.map((stat) => (
                <div key={stat.label}>
                  <p className="services-feedback-stat-value font-oswald text-4xl font-medium uppercase leading-none tracking-tight text-[#ffc50a] sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="services-feedback-stat-label mt-2 font-hand text-[15px] leading-snug tracking-[0.03em] [word-spacing:0.08em] text-white/55">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="services-feedback-note mt-8 border-t border-white/10 pt-5 font-hand text-[15px] leading-snug tracking-[0.03em] [word-spacing:0.08em] text-white/55">
              Every project is delivered with clear communication, modern
              engineering and measurable results.
            </p>

            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
              <p className="font-oswald text-[10px] font-normal uppercase tracking-[0.3em] text-[#ffc50a]/80">
                Get in touch
              </p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="group flex items-center gap-3 font-hand text-[15px] tracking-[0.03em] [word-spacing:0.08em] text-white/70 transition hover:text-white"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ffc50a]/25 bg-[#ffc50a]/10 text-[#ffc50a]">
                      <Mail size={14} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 break-all">{contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 font-hand text-[15px] tracking-[0.03em] [word-spacing:0.08em] text-white/70 transition hover:text-white"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ffc50a]/25 bg-[#ffc50a]/10 text-[#ffc50a]">
                      <MessageCircle size={14} aria-hidden="true" />
                    </span>
                    <span>{contact.phone}</span>
                  </a>
                </li>
                <li className="flex items-center gap-3 font-hand text-[15px] tracking-[0.03em] [word-spacing:0.08em] text-white/70">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ffc50a]/25 bg-[#ffc50a]/10 text-[#ffc50a]">
                    <Clock3 size={14} aria-hidden="true" />
                  </span>
                  <span>{contact.hours}</span>
                </li>
                <li className="flex items-center gap-3 font-hand text-[15px] tracking-[0.03em] [word-spacing:0.08em] text-white/70">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ffc50a]/25 bg-[#ffc50a]/10 text-[#ffc50a]">
                    <MapPin size={14} aria-hidden="true" />
                  </span>
                  <span>{contact.location}</span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140} className="h-full">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative flex h-full flex-col border-t border-white/[0.08] p-5 sm:p-7 lg:border-l lg:border-t-0 lg:p-9"
          >
            <div className="mb-6 flex items-start gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ffc50a] text-[#141414] shadow-[0_8px_20px_rgba(255,197,10,0.25)]">
                <MessageSquareQuote size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-oswald text-xs font-light uppercase tracking-[0.06em] [word-spacing:0.1em] text-white sm:text-sm">
                  {servicesFeedbackCopy.formTitle}
                </h3>
                <p className="mt-1 font-hand text-sm tracking-[0.03em] [word-spacing:0.08em] text-white/50">
                  {servicesFeedbackCopy.formSubtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>
                  Your Name *
                </span>
                <input
                  required
                  name="fullName"
                  value={form.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.target.value)
                  }
                  className={fieldClass}
                  placeholder="Enter your name"
                  autoComplete="name"
                />
              </label>

              <label className="block">
                <span className={labelClass}>
                  Email Address *
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  className={fieldClass}
                  placeholder="Enter your email"
                  autoComplete="email"
                />
              </label>

              <label className="block">
                <span className={labelClass}>
                  Organization / Company
                </span>
                <input
                  name="company"
                  value={form.company}
                  onChange={(event) => updateField("company", event.target.value)}
                  className={fieldClass}
                  placeholder="Enter your organization or company"
                  autoComplete="organization"
                />
              </label>

              <label className="block">
                <span className={labelClass}>
                  Designation
                </span>
                <input
                  name="designation"
                  value={form.designation}
                  onChange={(event) =>
                    updateField("designation", event.target.value)
                  }
                  className={fieldClass}
                  placeholder="e.g. CEO, Owner, Manager"
                  autoComplete="organization-title"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className={labelClass}>
                  Service Provided
                </span>
                <AppSelect
                  name="service"
                  label="Service provided"
                  value={form.service}
                  onChange={(value) => updateField("service", value)}
                  options={[{ value: "", label: "Select a service" }, ...services.map((service) => ({ value: service.title, label: service.title }))]}
                  triggerClassName={selectTriggerClass}
                  optionClassName="font-hand font-light tracking-[0.08em] [word-spacing:0.08em]"
                  indicatorClassName="text-[#ffc50a]"
                  menuTheme="dark"
                />
              </label>

              <fieldset className="sm:col-span-2">
                <legend className={labelClass}>
                  Your Rating *
                </legend>
                <div
                  className="flex items-center gap-1.5"
                  role="radiogroup"
                  aria-label="Your rating"
                  onMouseLeave={() => setHovered(0)}
                >
                  {[1, 2, 3, 4, 5].map((value) => {
                    const active = value <= (hovered || rating);
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`${value} star${value === 1 ? "" : "s"}`}
                        onMouseEnter={() => setHovered(value)}
                        onFocus={() => setHovered(value)}
                        onBlur={() => setHovered(0)}
                        onClick={() => setRating(value)}
                        className="rounded-lg p-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc50a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                      >
                        <Star
                          size={26}
                          aria-hidden="true"
                          fill={active ? "currentColor" : "none"}
                          strokeWidth={1.6}
                          className={`transition ${
                            active ? "text-[#ffc50a]" : "text-white/20"
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 font-oswald text-sm font-light uppercase tracking-[0.1em] [word-spacing:0.08em] text-white">
                    {rating} of 5
                  </span>
                </div>
              </fieldset>

              <label className="block sm:col-span-2">
                <span className={labelClass}>
                  Your Feedback *
                </span>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  className={`${fieldClass} min-h-32 resize-y`}
                  placeholder="Tell me about your experience working with me..."
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="contact-form-action group mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#ffc50a] px-7 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-[#141414] transition duration-200 hover:border-[#ffc50a] hover:bg-[#141414] hover:text-white disabled:cursor-not-allowed disabled:opacity-70 max-[767px]:w-full"
            >
              {status === "loading" ? (
                <>
                  <LoaderCircle className="animate-spin" size={16} />
                  Sending...
                </>
              ) : (
                <>
                  Send Feedback
                  <ArrowRight
                    size={16}
                    className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>

            {notice && (
              <p
                role="status"
                className={`mt-4 rounded-xl px-3 py-2 font-hand text-[15px] tracking-[0.03em] [word-spacing:0.08em] ${
                  status === "success"
                    ? "bg-emerald-400/10 text-emerald-300"
                    : "bg-rose-400/10 text-rose-300"
                }`}
              >
                {notice}
              </p>
            )}
          </form>
        </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
