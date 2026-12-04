"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const sections = [
  { id: "overview", label: "Overview", route: "/" },
  { id: "evidence", label: "Evidence", route: "/evidence" },
  { id: "data", label: "Red Line Data", route: "/explorer" },
  { id: "policy", label: "Policy", route: "/policy" },
  { id: "references", label: "References", route: "/references" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("overview");

  useEffect(() => {
    if (!onHome) return;

    const hash = window.location.hash.replace(/^#/, "");
    if (hash && sections.some((s) => s.id === hash)) {
      // Defer until section content (map/charts) has a chance to mount
      const t = window.setTimeout(() => {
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

    const nodes = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (a.boundingClientRect.top ?? 0) - (b.boundingClientRect.top ?? 0),
          );
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        // Sticky nav offset + prefer the section near the upper viewport
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.1, 0.25],
      },
    );

    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onHome]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    setActiveId(id);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#FAFAFA]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <Link
            href="/#overview"
            className="group"
            onClick={(e) => {
              if (onHome) {
                e.preventDefault();
                scrollToSection("overview");
              }
            }}
          >
            <span className="block font-serif text-lg font-semibold tracking-tight text-slate-800 sm:text-xl">
              Red Line Impact Model
            </span>
            <span className="block text-xs text-slate-500 sm:text-sm">
              Corridor Exposure &amp; Land Policy · Charlotte CATS Red Line
            </span>
          </Link>
          <span className="hidden text-xs font-medium uppercase tracking-wider text-[#B91C1C] sm:inline">
            RLIM
          </span>
        </div>
        <nav aria-label="Primary" className="overflow-x-auto">
          <ul className="flex min-w-max gap-1 sm:gap-2">
            {sections.map((tab) => {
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
                    className={`inline-block rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-white text-[#B91C1C] shadow-sm ring-1 ring-slate-200"
                        : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                    }`}
                    aria-current={active ? "true" : undefined}
                  >
                    {tab.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
