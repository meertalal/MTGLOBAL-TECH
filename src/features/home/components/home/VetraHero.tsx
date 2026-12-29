import { Fragment, useRef, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Zap } from "lucide-react";
import { heroData } from "../../data/hero.data";
import CtaButton from "../../../../components/layout/navbar/CtaButton";
import { useCountryMarkets } from "../../../countries/useCountryMarkets";
import { useSiteSettings } from "../../../site-settings/useSiteSettings";
import "./cine-hero.css";

function ServicesMarquee() {
  const items = [...heroData.marquee, ...heroData.marquee];

  return (
    <div className="cine-hero__marquee" aria-hidden="true">
      <div className="cine-hero__marquee-track">
        {items.map((item, index) => (
          <span
            key={`${item.label}-${index}`}
            className={
              item.outline
                ? "cine-hero__marquee-item cine-hero__marquee-item--outline"
                : "cine-hero__marquee-item"
            }
          >
            {item.label}
            <span className="cine-hero__marquee-sep" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}



export default function VetraHero() {
  const { eyebrow, headline, bio, ctas, socials, visual, tags } = heroData;
  const siteSettings = useSiteSettings();
  const socialLinks = socials
    .map((social) => ({
      label: social.label,
      href: siteSettings.social[social.key] ?? "",
    }))
    .filter((social) => social.href !== "");
  const heroCountries = useCountryMarkets().filter(
    (country) => country.show_in_hero && country.flag_image.trim(),
  );
  const socialHref = (value: string, fallback: string) => {
    const href = value.trim() || fallback;
    return /^https?:\/\//i.test(href) ? href : `https://${href}`;
  };
  const countrySocials = [
    {
      label: "LinkedIn.com",
      href: socialHref(siteSettings.social.linkedin, "linkedin.com"),
    },
    {
      label: "GitHub.com",
      href: socialHref(siteSettings.social.github, "github.com"),
    },
    {
      label: "Instagram.com",
      href: socialHref(siteSettings.social.instagram, "instagram.com"),
    },
    {
      label: "WhatsApp",
      href: socialHref(siteSettings.whatsappHref, "wa.me/14389054165"),
    },
  ];
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    section.style.setProperty("--ch-px", `${x * 16}px`);
    section.style.setProperty("--ch-py", `${y * 12}px`);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="cine-hero"
      data-no-reveal
      onMouseMove={handleMouseMove}
    >
      <div className="cine-hero__frame">
        <span className="cine-hero__line cine-hero__line--left" aria-hidden="true" />
        <span className="cine-hero__line cine-hero__line--right" aria-hidden="true" />

        <span className="cine-hero__tag cine-hero__tag--left">{tags.left}</span>
        <span className="cine-hero__tag cine-hero__tag--right">{tags.right}</span>

        <p className="cine-hero__eyebrow">{eyebrow}</p>

        <div className="cine-hero__title-wrap">
          <h1
            id="hero-title"
            className="cine-hero__title"
            aria-label={headline}
          >
            {headline.split("").map((char, index) =>
              char === " " ? (
                <Fragment key={index}>
                  {" "}
                  <br className="cine-hero__br" />
                </Fragment>
              ) : (
                <span
                  key={index}
                  className="cine-hero__letter"
                  style={{ animationDelay: `${index * 45}ms` }}
                  aria-hidden="true"
                >
                  {char}
                </span>
              ),
            )}
          </h1>

          <span className="cine-hero__echo" aria-hidden="true">
            {headline.split(" ").map((word, index) => (
              <Fragment key={index}>
                {index > 0 && " "}
                {index > 0 && <br className="cine-hero__br" />}
                {word}
              </Fragment>
            ))}
          </span>
        </div>

        <div className="cine-hero__portrait">
          <div className="cine-hero__portrait-media">
            <img src={visual.photoSrc} alt={visual.photoAlt} />
          </div>
          <i className="cine-hero__tick cine-hero__tick--tl" aria-hidden="true" />
          <i className="cine-hero__tick cine-hero__tick--tr" aria-hidden="true" />
          <i className="cine-hero__tick cine-hero__tick--bl" aria-hidden="true" />
          <i className="cine-hero__tick cine-hero__tick--br" aria-hidden="true" />
          <svg className="cine-hero__orbit" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path
                id="cine-hero-orbit-path"
                d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
              />
            </defs>
            <text>
              <textPath href="#cine-hero-orbit-path">
                OPEN FOR PROJECTS • LET&apos;S TALK •
              </textPath>
            </text>
            <circle cx="50" cy="50" r="3" fill="var(--ch-accent, #ffc50a)" />
          </svg>
          <span className="cine-hero__portrait-badge">
            <Zap
              size={13}
              strokeWidth={2.2}
              aria-hidden="true"
              className="cine-hero__portrait-badge-icon"
            />
            <i aria-hidden="true" />
            {visual.badge}
          </span>
        </div>

        <div className="cine-hero__bottom">
          <div className="cine-hero__intro">
            <p className="cine-hero__bio">
              {bio.split("Mir Talal").map((part, index, parts) => (
                <span key={index}>
                  {part}
                  {index < parts.length - 1 && (
                    <span className="cine-hero__bio-name">Mir Talal</span>
                  )}
                </span>
              ))}
            </p>

            <div className="cine-hero__ctas">
              {ctas.map((cta) =>
                cta.primary ? (
                  <CtaButton
                    key={cta.label}
                    label={cta.label}
                    href={cta.to}
                    size="md"
                  />
                ) : (
                  <Link
                    key={cta.label}
                    to={cta.to}
                    className="cine-hero__cta cine-hero__cta--ghost"
                  >
                    {cta.label}
                  </Link>
                ),
              )}
            </div>

          </div>

          <nav className="cine-hero__socials" aria-label="Social links">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                className="cine-hero__social"
              >
                {social.label}
                <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <div className="cine-hero__side-wrap">
          <div className="cine-hero__countries-side" aria-label="Countries I work with">
          <span className="cine-hero__countries-side-label">Working in</span>
          <div
            className="cine-hero__countries-viewport"
            style={{ height: 150 }}
          >
            <ul className="cine-hero__countries-track">
              {[...heroCountries, ...heroCountries].map((country, index) => (
                <li key={`${country.id}-${index}`}>
                  <img
                    src={country.flag_image}
                    alt=""
                    loading="lazy"
                    className="cine-hero__country-flag"
                  />
                  <span className="cine-hero__country-name">{country.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav className="cine-hero__side-socials" aria-label="Social profiles">
          {countrySocials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="cine-hero__countries-social"
            >
              {social.label}
              <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </a>
          ))}
        </nav>
        </div>

        <div className="cine-hero__scroll" aria-hidden="true">
          <span className="cine-hero__scroll-line" />
          <span className="cine-hero__scroll-text">Scroll</span>
        </div>
      </div>

      <ServicesMarquee />
    </section>
  );
}
