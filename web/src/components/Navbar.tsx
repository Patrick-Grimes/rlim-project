"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ScrollProgress from "@/components/ScrollProgress";

const sections = [
  { id: "overview", label: "Overview", route: "/" },
  { id: "evidence", label: "Evidence", route: "/evidence" },
  { id: "data", label: "Red Line Data", route: "/explorer" },
  { id: "policy", label: "Policy", route: "/policy" },
  { id: "references", label: "References", route: "/references" },
] as const;

/** Distance from viewport top where a chapter "takes" the active nav item. */
const SPY_OFFSET_PX = 140;

const navLinkFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm";

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("overview");
  const [elevated, setElevated] = useState(false);
  const lockUntilRef = useRef(0);

  useEffect(() => {
    if (!onHome) return;

    const hash = window.location.hash.replace(/^#/, "");
    if (hash && sections.some((s) => s.id === hash)) {
      const t = window.setTimeout(() => {
        lockUntilRef.current = Date.now() + 900;
        document.getElementById(hash)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        setActiveId(hash);
      }, 50);
      return () => window.clearTimeout(t);
    }
  }, [onHome]);

  useEffect(() => {
    if (!onHome) return;

    function syncActiveFromScroll() {
      if (Date.now() < lockUntilRef.current) return;

      let current: string = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - SPY_OFFSET_PX <= 0) {
          current = s.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    }

    function onScroll() {
      setElevated(window.scrollY > 8);
      syncActiveFromScroll();
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncActiveFromScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncActiveFromScroll);
    };
  }, [onHome]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    lockUntilRef.current = Date.now() + 900;
    setActiveId(id);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-[#FAFAFA]/98 backdrop-blur-sm transition-shadow ${
        elevated
          ? "border-slate-300/90 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.45)]"
          : "border-slate-200/80 shadow-none"
      }`}
    >
      <div className="relative mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1.5">
          <Link
            href="/#overview"
            className={`group min-w-0 ${navLinkFocus}`}
            onClick={(e) => {
              if (onHome) {
                e.preventDefault();
                scrollToSection("overview");
              }
            }}
          >
            <span className="block font-serif text-lg font-semibold tracking-tight text-slate-800 sm:text-xl">
              Red Line Impact Report
            </span>
            <span className="mt-0.5 block text-[0.7rem] uppercase tracking-[0.14em] text-slate-600 sm:text-xs">
              Corridor exposure &amp; land policy
            </span>
          </Link>
          <span className="hidden items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#B91C1C] sm:inline-flex">
            <span className="h-px w-6 bg-[#B91C1C]/50" aria-hidden />
            RLIM report
          </span>
        </div>

        <nav aria-label="Primary" className="-mx-1 overflow-x-auto px-1 py-1">
          <ul className="flex min-w-max gap-0 sm:gap-1">
            {sections.map((tab, index) => {
              const active = onHome
                ? activeId === tab.id
                : tab.id === "overview"
                  ? pathname === "/"
                  : pathname.startsWith(tab.route);

              const href = onHome ? `#${tab.id}` : `/#${tab.id}`;

              return (
                <li key={tab.id}>
                  <a
                    href={href}
                    onClick={(e) => {
                      if (onHome) {
                        e.preventDefault();
                        scrollToSection(tab.id);
                      }
                    }}
                    className={`group relative inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-medium transition-colors sm:px-3 ${navLinkFocus} ${
                      active
                        ? "text-[#B91C1C]"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                    aria-current={active ? "location" : undefined}
                  >
                    <span
                      className={`hidden tabular-nums text-[0.65rem] tracking-wider sm:inline ${
                        active ? "text-[#B91C1C]/85" : "text-slate-500"
                      }`}
                      aria-hidden
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {tab.label}
                    <span
                      className={`absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full transition-opacity ${
                        active
                          ? "bg-[#B91C1C] opacity-100"
                          : "bg-slate-400 opacity-0 group-hover:opacity-50"
                      }`}
                      aria-hidden
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        {onHome ? <ScrollProgress /> : null}
      </div>
    </header>
  );
}
