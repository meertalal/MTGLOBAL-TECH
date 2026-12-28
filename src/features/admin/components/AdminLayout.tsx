import { Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import AutoRevealRoot from "../../../components/shared/AutoRevealRoot";
import {
  ArrowUpRight,
  Activity,
  BookOpenText,
  ChevronDown,
  CreditCard,
  FileSearch,
  HelpCircle,
  FolderKanban,
  Globe2,
  Inbox,
  LayoutDashboard,
  Layers,
  LogOut,
  Quote,
  Search,
  Settings2,
  MessageSquareQuote,
  UserRound,
} from "lucide-react";
import { useAdminAuth } from "../context/adminAuth";

const navItems = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/submissions", label: "Messages", icon: Inbox, end: false },
  { to: "/admin/testimonials", label: "Testimonials", icon: Quote, end: false },
  { to: "/admin/services", label: "Services", icon: Layers, end: false },
  { to: "/admin/pricing", label: "Pricing Management", icon: CreditCard, end: false },
  { to: "/admin/portfolio", label: "Portfolio", icon: FolderKanban, end: false },
  { to: "/admin/blog", label: "Blog", icon: BookOpenText, end: false },
  { to: "/admin/feedback", label: "Feedback", icon: MessageSquareQuote, end: false },
  { to: "/admin/faqs", label: "FAQ editor", icon: HelpCircle, end: false },
  { to: "/admin/countries", label: "Country markets", icon: Globe2, end: false },
  { to: "/admin/seo", label: "SEO controls", icon: FileSearch, end: false },
  { to: "/admin/system", label: "Backup & activity", icon: Activity, end: false },
  { to: "/admin/settings", label: "Site settings", icon: Settings2, end: false },
  { to: "/admin/account", label: "Account", icon: UserRound, end: false },
];

function AdminFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center rounded-2xl border border-slate-200 bg-white">
      <p className="font-inter text-sm text-slate-500">Loading your workspace…</p>
    </div>
  );
}

export default function AdminLayout() {
  const { admin, signOut } = useAdminAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const activeItem = [...navItems].reverse().find((item) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to),
  ) ?? navItems[0];

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Admin | Mir Talal";

    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    robots.dataset.adminRobots = "true";
    document.head.appendChild(robots);

    return () => {
      document.title = previousTitle;
      document.querySelectorAll('meta[data-admin-robots="true"]').forEach((element) => element.remove());
    };
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
        window.requestAnimationFrame(() => searchRef.current?.focus());
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const searchResults = navItems.filter((item) =>
    item.label.toLowerCase().includes(search.trim().toLowerCase()),
  ).slice(0, 5);

  return (
    <div className="main-layout min-h-screen bg-[#141414] text-white">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] flex-col overflow-y-auto overscroll-contain bg-[#0d0d0d] text-white [scrollbar-color:rgba(255,197,10,0.25)_transparent] [scrollbar-width:thin] lg:flex">
        <div className="border-b border-white/10 px-6 py-6">
          <Link to="/admin" className="group flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ffc50a] font-oswald text-sm font-bold tracking-wide text-[#141414] shadow-lg shadow-black/40 ring-1 ring-[#ffc50a]/40">MT</span>
            <span className="min-w-0">
              <span className="block font-oswald text-sm font-bold uppercase tracking-[0.14em]">Mir Talal</span>
              <span className="mt-0.5 block font-hand text-sm text-white/50">Studio workspace</span>
            </span>
          </Link>
        </div>

        <div className="px-4 pt-7">
          <p className="px-3 pb-3 font-oswald text-[10px] font-semibold uppercase tracking-[0.28em] text-[#ffc50a]/70">Workspace</p>
          <nav aria-label="Admin navigation" className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => [
                    "group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition",
                    isActive
                      ? "bg-[#ffc50a] text-[#141414] shadow-[0_8px_20px_rgba(255,197,10,0.2)]"
                      : "text-white/60 hover:bg-white/5 hover:text-[#ffc50a]",
                  ].join(" ")}
                >
                  <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-[#ffc50a]/20 bg-white/[0.04] p-4">
            <p className="font-oswald text-xs font-semibold uppercase tracking-[0.14em] text-white">Your website</p>
            <p className="mt-1 font-inter text-xs leading-5 text-white/50">See the public experience whenever you need.</p>
            <Link to="/" className="mt-3 inline-flex items-center gap-1.5 font-inter text-xs font-bold text-[#ffc50a] transition hover:text-[#ffd23f]">
              Open website <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <p className="px-2 pt-4 font-inter text-[10px] text-white/30">© {new Date().getFullYear()} Mir Talal</p>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[264px]">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0d0d0d]/95 shadow-[0_4px_20px_rgba(0,0,0,0.4)] backdrop-blur-xl">
          <div className="flex min-h-[72px] items-center justify-between gap-4 px-4 sm:px-6 xl:px-10">
            <div className="min-w-0 shrink-0">
              <Link to="/admin" className="font-oswald text-xs font-semibold uppercase tracking-[0.2em] text-[#ffc50a] transition hover:text-[#ffd23f] lg:hidden">MIR TALAL</Link>
              <h1 className="truncate font-oswald text-base font-bold uppercase tracking-[0.04em] text-white sm:text-lg">{activeItem.label}</h1>
            </div>
            <div className="relative hidden min-w-0 max-w-[390px] flex-1 md:block">
              <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"/>
              <input
                ref={searchRef}
                value={search}
                onFocus={() => setSearchOpen(true)}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setSearchOpen(false);
                  if (event.key === "Enter" && searchResults[0]) {
                    navigate(searchResults[0].to);
                    setSearchOpen(false);
                  }
                }}
                aria-label="Search admin pages"
                aria-expanded={searchOpen}
                placeholder="Search anything…"
                className="h-10 w-full rounded-xl border border-white/12 bg-[#141414] pl-10 pr-16 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#ffc50a] focus:ring-4 focus:ring-[#ffc50a]/15"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-white/12 bg-[#141414] px-1.5 py-0.5 text-[10px] font-semibold text-white/40">Ctrl K</span>
              {searchOpen && (
                <>
                  <button type="button" aria-label="Close admin search" className="fixed inset-0 z-10 cursor-default" onClick={() => setSearchOpen(false)}/>
                  <div className="absolute left-0 right-0 top-full z-20 mt-2 rounded-2xl border border-white/12 bg-[#141414] p-2 shadow-xl">
                    <p className="px-2.5 py-1.5 font-oswald text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffc50a]/70">Admin pages</p>
                    {searchResults.length ? searchResults.map((item) => {
                      const Icon = item.icon;
                      return <NavLink key={item.to} to={item.to} onClick={() => { setSearchOpen(false); setSearch(""); }} className="flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-sm font-semibold text-white/70 transition hover:bg-white/5 hover:text-[#ffc50a]"><Icon size={16}/>{item.label}</NavLink>;
                    }) : <p className="px-2.5 py-4 text-sm text-white/40">No matching admin pages.</p>}
                    <p className="border-t border-white/10 px-2.5 pt-2 text-[10px] text-white/35">Press Ctrl+K to search</p>
                  </div>
                </>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <Link to="/" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/12 px-3 font-inter text-xs font-semibold text-white/75 transition hover:border-[#ffc50a]/50 hover:text-[#ffc50a] sm:px-3.5 sm:text-sm">
                <span className="hidden sm:inline">View site</span><ArrowUpRight size={16} aria-hidden="true" />
              </Link>
                <div className="relative">
                  <button type="button" onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen} aria-label="Open profile menu" className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/12 bg-[#141414] px-1.5 text-left transition hover:bg-white/5 sm:gap-2.5 sm:px-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#ffc50a]/15 font-oswald text-xs font-bold text-[#ffc50a]">
                      {(admin?.name ?? admin?.email ?? "A").slice(0, 1).toUpperCase()}
                    </span>
                    <span className="hidden max-w-[150px] truncate font-inter text-xs font-semibold text-white/80 sm:block">{admin?.name ?? admin?.email}</span>
                    <ChevronDown size={14} className="mr-1 text-white/40" aria-hidden="true"/>
                  </button>
                  {profileOpen && (
                    <>
                      <button type="button" aria-label="Close profile menu" className="fixed inset-0 z-10 cursor-default" onClick={() => setProfileOpen(false)}/>
                      <div className="absolute right-0 top-full z-20 mt-2 w-60 rounded-2xl border border-white/12 bg-[#141414] p-2 shadow-xl">
                        <div className="border-b border-white/10 px-3 py-2.5">
                          <p className="truncate text-sm font-bold text-white">{admin?.name ?? "Administrator"}</p>
                          <p className="mt-0.5 truncate text-xs text-white/40">{admin?.email}</p>
                        </div>
                        <Link to="/admin/account" onClick={() => setProfileOpen(false)} className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/70 hover:bg-white/5 hover:text-[#ffc50a]"><UserRound size={15}/>Account settings</Link>
                        <button type="button" onClick={signOut} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-rose-400 hover:bg-rose-500/10"><LogOut size={15}/>Sign out</button>
                      </div>
                    </>
                  )}
                </div>
            </div>
          </div>
          <nav aria-label="Admin navigation" className="flex gap-1 overflow-x-auto border-t border-white/10 px-3 py-2 lg:hidden">
            {navItems.map((item) => {
              const Icon = item.icon;
              return <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition ${isActive ? "bg-[#ffc50a] text-[#141414]" : "text-white/60 hover:bg-white/5 hover:text-[#ffc50a]"}`}><Icon size={15} aria-hidden="true" />{item.label}</NavLink>;
            })}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 sm:py-8 xl:px-10">
          <Suspense fallback={<AdminFallback />}>
            <AutoRevealRoot mode="admin">
              <Outlet />
            </AutoRevealRoot>
          </Suspense>
        </main>
      </div>
    </div>
  );
}
