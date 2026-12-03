"use client";

import dynamic from "next/dynamic";

const CorridorMap = dynamic(() => import("@/components/CorridorMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[560px] items-center justify-center rounded-lg border border-slate-200 bg-white text-sm text-slate-500 sm:h-[640px]">
      Loading corridor map…
    </div>
  ),
});

export default function CorridorMapLoader() {
  return <CorridorMap />;
}
