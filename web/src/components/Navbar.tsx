"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Overview" },
  { href: "/evidence", label: "Evidence" },
  { href: "/explorer", label: "Explorer" },
  { href: "/policy", label: "Policy" },
  { href: "/references", label: "References" },
] as const;

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#FAFAFA]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <Link href="/" className="group">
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
            {tabs.map((tab) => {
              const active =
                tab.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(tab.href);
              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    className={`inline-block rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-white text-[#B91C1C] shadow-sm ring-1 ring-slate-200"
                        : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {tab.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
