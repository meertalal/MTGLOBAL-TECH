import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, Lightbulb, Search, TrendingUp } from "lucide-react";
import { useBlogPosts } from "../features/content/useEditorialContent";
import { innerContainerClass, pageHeroDirectTopClass } from "../components/shared/section.styles";
import Reveal from "../components/shared/Reveal";
import SectionHeader from "../components/shared/SectionHeader";
import CtaBanner from "../components/shared/CtaBanner";
import BlogTopicCta from "../features/blog/components/BlogTopicCta";
import "../features/services/services-hero.css";

const allTopicsLabel = "All Topics";

const blogHighlights = [
  { label: "Practical Guides", Icon: BookOpen },
  { label: "Expert Tips", Icon: Lightbulb },
  { label: "Industry Insights", Icon: TrendingUp },
] as const;

const marqueeItems = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "SEO",
  "E-Commerce",
  "AI Tools",
  "Freelancing",
  "Business Growth",
] as const;

export default function BlogPage() {
  const { data: blogPosts } = useBlogPosts();
  const [activeTopic, setActiveTopic] = useState<string>(allTopicsLabel);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const searchQuery = submittedSearch.trim().toLocaleLowerCase();
  const isAll = activeTopic === allTopicsLabel;
  const articles = blogPosts.filter((post) => {
    const matchesTopic = isAll || post.category === activeTopic;
    if (!matchesTopic || !searchQuery) return matchesTopic;

    const searchableContent = [
      post.title,
      post.excerpt,
      post.category,
      post.intro,
      ...post.takeaways,
      ...post.sections.flatMap((section) => [
        section.heading,
        ...section.paragraphs,
        ...(section.bullets ?? []),
      ]),
    ];

    return searchableContent.some((content) =>
      content.toLocaleLowerCase().includes(searchQuery),
    );
  });
  const [featured, ...rest] = articles;
  const FeaturedIcon = featured?.Icon;
  const topics = [...new Set(blogPosts.map((post) => post.category).filter(Boolean))];
  const topicOptions = [allTopicsLabel, ...topics];
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedSearch(searchTerm.trim());
  };

  return (
    <>
      {/* Hero — identical cinematic banner treatment to the services hero */}
      <section
        aria-labelledby="blog-hero-title"
        data-no-reveal
        className={`${pageHeroDirectTopClass} services-hero relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-[#0d0d0d] lg:min-h-[88svh]`}
      >
        {/* Full-bleed background image */}
        <img
          src="/image/background-image/around-the-world-landmarks-dark.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="services-hero-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        {/* Cinematic overlays: top for navbar, left for text, bottom fade into marquee */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/82 to-[#0d0d0d]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-[#0d0d0d]/70"
        />
        {/* Warm gold glow top-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-8%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,197,10,0.14),transparent_65%)] blur-2xl"
        />
        {/* Faint dot texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_35%,black,transparent)]"
        />

        {/* Content */}
        <div className="services-hero-content relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-4 pb-16 pt-10 min-[480px]:px-5 sm:px-6 sm:pb-20 sm:pt-16 lg:px-10 lg:pt-20 xl:px-14 xl:pt-24">
          {/* Eyebrow */}
          <p className="services-hero-eyebrow flex items-center gap-3 font-oswald text-[11px] font-semibold uppercase tracking-[0.32em] text-[#ffc50a] sm:text-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a]" />
            Our Blog
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gradient-to-r from-[#ffc50a]/60 to-transparent sm:w-14"
            />
          </p>

          {/* Display heading */}
          <h1
            id="blog-hero-title"
            className="mt-5 font-oswald font-bold uppercase leading-[0.95] tracking-[-0.01em] text-white"
          >
            <span className="outline-title block" data-text="INSIGHTS &">
              INSIGHTS &amp;
            </span>
            <span className="outline-title block" data-text="GUIDES">
              GUIDES
            </span>
            <span className="services-hero-script mt-3 block font-hand text-[clamp(22px,5vw,48px)] font-normal normal-case leading-[1.1] tracking-normal text-[#ffc50a]/90">
              for your project
            </span>
          </h1>

          {/* Description */}
          <p className="services-hero-desc mt-6 max-w-[560px] font-hand text-[17px] leading-[1.7] text-white/60 sm:text-lg">
            Explore practical guides, industry insights, and expert tips on
            web development, mobile apps, design, and growing your business
            online.
          </p>

          {/* Search */}
          <form
            role="search"
            onSubmit={handleSearch}
            className="group services-hero-cta mt-8 flex min-h-14 max-w-[560px] items-center gap-2 rounded-full border border-white/10 bg-[#222222] p-1.5 pl-4  backdrop-blur-md transition-[border-color] duration-300 focus-within:border-[#ffc50a]/60  sm:min-h-12 sm:gap-1.5 sm:p-1 sm:pl-3 lg:min-h-14 lg:gap-2 lg:p-1.5 lg:pl-4"
          >
            <Search size={19} strokeWidth={2} className="h-[19px] w-[19px] shrink-0 text-white/40 transition-colors duration-300 group-focus-within:text-[#ffc50a] sm:h-4 sm:w-4 lg:h-[19px] lg:w-[19px]" aria-hidden="true" />
            <label htmlFor="blog-search" className="sr-only">Search blog posts</label>
            <input
              id="blog-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search blog posts, guides, or topics..."
              className="blog-search-input min-w-0 flex-1 bg-transparent py-2 font-hand text-[15px] text-white outline-none transition-colors duration-300 placeholder:text-white/35 focus:placeholder:text-white/25 sm:text-sm lg:text-[15px]"
            />
            <button
              type="submit"
              className="blog-search-submit contact-form-action group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#ffc50a] px-7 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-[#141414] transition duration-200 hover:border-[#ffc50a] hover:bg-[#141414] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc50a]"
            >
              Search
              <ArrowRight
                size={16}
                className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </form>

          {/* Topic pills */}
          <div className="services-hero-features mt-5 flex max-w-[640px] flex-wrap items-center gap-2" role="group" aria-label="Popular topics: filter articles by topic">
            <span className="mr-1 font-oswald text-[10px] font-light uppercase tracking-[0.14em] text-white/45 sm:text-[11px]">Popular Topics:</span>
            {topicOptions.map((topic) => {
              const isActive = topic === activeTopic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setActiveTopic(topic)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-9 items-center rounded-full border px-3.5 font-oswald text-[11px] font-light uppercase tracking-[0.06em] transition-[transform,background-color,border-color,color] duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc50a] sm:min-h-8 sm:px-2.5 sm:text-[10px] lg:min-h-9 lg:px-3.5 lg:text-[11px] ${isActive ? "border-[#ffc50a] bg-[#ffc50a] text-[#141414] " : "border-white/10 bg-[#1c1c1e]/80 text-white hover:border-[#ffc50a]/50 hover:text-[#ffc50a]"}`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          {/* Highlights */}
          <ul className="services-hero-features mt-8 flex flex-wrap items-center gap-y-3 font-hand text-sm text-white/60 sm:text-base">
            {blogHighlights.map(({ label, Icon }, index) => (
              <li key={label} className="flex items-center">
                <span className="inline-flex items-center gap-2 pr-4 sm:pr-5">
                  <Icon
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="shrink-0 text-[#ffc50a]"
                  />
                  {label}
                </span>
                {index < blogHighlights.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mr-4 hidden h-4 w-px bg-white/15 sm:mr-5 sm:block"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom keyword marquee */}
        <div className="services-hero-marquee relative z-10 border-t border-white/[0.08] bg-[#0d0d0d]/70 backdrop-blur-sm">
          <div className="services-hero-marquee-viewport flex overflow-hidden py-3.5">
            <div className="services-hero-marquee-track flex shrink-0 items-center gap-8 pr-8">
              {[...marqueeItems, ...marqueeItems].map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="flex items-center gap-8 whitespace-nowrap font-oswald text-[11px] font-medium uppercase tracking-[0.3em] text-white/40"
                >
                  {item}
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a]/60"
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section id="articles" className="relative isolate scroll-mt-24 overflow-hidden bg-[#141414] px-4 py-10 min-[480px]:px-5 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-12 xl:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#ffc50a]/[0.05] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/[0.03] blur-3xl"
        />

        <div className={`relative z-10 ${innerContainerClass}`}>
          <Reveal>
            <SectionHeader
              eyebrow={isAll ? "From the blog" : activeTopic}
              title="Latest articles"
              description={
                searchQuery
                  ? `${articles.length} ${articles.length === 1 ? "result" : "results"} for "${submittedSearch}"`
                  : `${articles.length} ${articles.length === 1 ? "article" : "articles"}${isAll ? "" : ` in ${activeTopic}`}`
              }
              className="border-b border-white/10 pb-5 sm:pb-6"
            />
          </Reveal>

          {featured ? (
            <Reveal delay={70}>
              <Link
                to={`/blog/${featured.slug}`}
                className="group relative mt-6 block min-h-[380px] overflow-hidden rounded-[20px] border border-white/[0.08] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[#ffc50a]/40 before:absolute before:inset-x-10 before:top-0 before:z-10 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#ffc50a]/60 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100 sm:mt-7 lg:min-h-[440px]"
              >
                {featured.coverImage ? (
                  <img
                    src={featured.coverImage}
                    alt={featured.coverImageAlt || ""}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${featured.coverClass}`} />
                )}
                {FeaturedIcon && !featured.coverImage && (
                  <FeaturedIcon size={140} strokeWidth={1} className="absolute right-[8%] top-1/2 -translate-y-1/2 text-white/[0.07] transition duration-700 group-hover:scale-110" aria-hidden="true" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/55 to-[#0d0d0d]/15 lg:bg-gradient-to-r lg:from-[#0d0d0d]/90 lg:via-[#0d0d0d]/45 lg:to-transparent" aria-hidden="true" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#141414] to-transparent" aria-hidden="true" />

                <span className="pointer-events-none absolute right-6 top-5 z-10 font-oswald text-7xl font-semibold leading-none text-white/[0.08] transition-colors duration-300 group-hover:text-[#ffc50a]/25 lg:text-8xl" aria-hidden="true">01</span>

                <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-end p-6 sm:p-9 lg:min-h-[440px] lg:max-w-[62%] lg:p-12">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#ffc50a]/40 bg-[#141414]/70 px-3.5 py-1.5 font-oswald text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ffd34d] backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a]" aria-hidden="true" />
                      Featured
                    </span>
                    <span className="rounded-full border border-white/20 bg-[#141414]/60 px-3.5 py-1.5 font-oswald text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">{featured.category}</span>
                  </div>
                  <h3 className="mt-4 font-oswald text-3xl font-semibold uppercase leading-[1.05] tracking-[0.03em] text-white transition-colors duration-300 group-hover:text-[#ffc50a] sm:text-4xl lg:text-[2.75rem]">{featured.title}</h3>
                  <p className="mt-4 line-clamp-2 max-w-[56ch] font-hand text-[15px] leading-relaxed text-white/65 sm:text-base lg:line-clamp-3">{featured.excerpt}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                    {featured.authorAvatar && (
                      <img src={featured.authorAvatar} alt={featured.authorName || ""} className="h-9 w-9 rounded-full border border-white/20 object-cover" />
                    )}
                    <div className="flex flex-col">
                      {featured.authorName && <span className="font-oswald text-xs font-semibold uppercase tracking-[0.1em] text-white/85">{featured.authorName}</span>}
                      <span className="font-hand text-[13px] text-white/50">
                        <time dateTime={featured.dateTime}>{featured.date}</time>
                        <span aria-hidden="true" className="mx-2 text-white/30">·</span>
                        {featured.readTime}
                      </span>
                    </div>
                    <span className="ml-auto flex items-center gap-3">
                      <span className="font-oswald text-[11px] font-medium uppercase tracking-[0.14em] text-white/50 transition-colors duration-300 group-hover:text-[#ffc50a]">Read article</span>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/20 bg-[#141414]/50 text-white backdrop-blur-sm transition-[background-color,border-color,color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#ffc50a] group-hover:bg-[#ffc50a] group-hover:text-[#141414]">
                        <ArrowUpRight size={19} aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ) : (
            <div className="mt-6 rounded-[18px] border border-white/10 bg-[#17171a] px-6 py-14 text-center">
              <p className="font-oswald text-base font-semibold uppercase tracking-[0.04em] text-white">Nothing here yet</p>
              <p className="mt-1 font-hand text-[15px] text-white/55">{searchQuery ? `No articles matched "${submittedSearch}". Try another search or topic.` : "No articles in this topic. Try another topic or suggest one."}</p>
            </div>
          )}

          {rest.length > 0 && (
            <div className="mt-5 grid gap-5 sm:mt-7 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, index) => {
                const Icon = post.Icon;
                return (
                  <Reveal key={post.slug} delay={index * 55} className="h-full">
                    <Link to={`/blog/${post.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border border-white/[0.08] bg-gradient-to-b from-[#1b1b1b] via-[#181818] to-[#151515] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[#ffc50a]/35 before:absolute before:inset-x-8 before:top-0 before:z-10 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#ffc50a]/50 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100">
                      <span className="pointer-events-none absolute left-4 top-3 z-10 font-oswald text-2xl font-semibold leading-none text-white/[0.08] transition-colors duration-300 group-hover:text-[#ffc50a]/30" aria-hidden="true">{String(index + 2).padStart(2, "0")}</span>
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#101010]">
                        {post.coverImage ? (
                          <img src={post.coverImage} alt={post.coverImageAlt || ""} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Icon size={54} strokeWidth={1.25} className="text-white/30 transition duration-500 group-hover:scale-105" aria-hidden="true" />
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#151515]/85 to-transparent" aria-hidden="true" />
                        <span className="absolute bottom-3 left-4 z-10 rounded-full border border-[#ffc50a]/35 bg-[#141414]/75 px-3 py-1 font-oswald text-[9px] font-semibold uppercase tracking-[0.14em] text-[#ffd34d] backdrop-blur-sm">{post.category}</span>
                      </div>
                      <div className="relative flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-hand text-[13px] text-white/45">
                          {post.authorAvatar && (
                            <img src={post.authorAvatar} alt={post.authorName || ""} className="h-6 w-6 rounded-full border border-white/15 object-cover" />
                          )}
                          {post.authorName && <span className="min-w-0 max-w-full truncate font-semibold text-white/65">{post.authorName}</span>}
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/25" />
                          <time dateTime={post.dateTime}>{post.date}</time><span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/25" /><span>{post.readTime}</span>
                        </div>
                        <h3 className="mt-2.5 line-clamp-2 font-oswald text-lg font-semibold uppercase leading-snug tracking-[0.04em] text-white transition-colors duration-300 group-hover:text-[#ffc50a]">{post.title}</h3>
                        <p className="mt-2.5 line-clamp-3 font-hand text-[14px] leading-relaxed text-[#a8aebc] sm:text-[15px]">{post.excerpt}</p>
                        <span className="mt-auto flex items-center justify-between gap-3 pt-5">
                          <span className="font-oswald text-[11px] font-medium uppercase tracking-[0.14em] text-white/40 transition-colors duration-300 group-hover:text-[#ffc50a]">Read article</span>
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-white transition-[background-color,border-color,color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#ffc50a] group-hover:bg-[#ffc50a] group-hover:text-[#141414]">
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </span>
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}

          <BlogTopicCta />
        </div>
      </section>

      <CtaBanner sectionHeaderStyle />
    </>
  );
}
