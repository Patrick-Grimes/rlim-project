import ChapterKicker from "@/components/ChapterKicker";
import MarkdownArticle from "@/components/MarkdownArticle";
import { getPolicyBriefMarkdown } from "@/lib/data";

type PolicySectionProps = {
  standalone?: boolean;
  chapter?: string;
};

export default async function PolicySection({
  standalone = false,
  chapter,
}: PolicySectionProps) {
  const markdown = await getPolicyBriefMarkdown();
  const Title = standalone ? "h1" : "h2";

  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="max-w-[68ch] space-y-4">
        <ChapterKicker
          chapter={chapter}
          label="Policy brief"
          accent="crimson"
        />
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-[2rem] lg:text-[2.25rem]">
          Station-area land policy
        </Title>
        <p className="text-base leading-relaxed text-slate-600 sm:text-[1.0625rem]">
          Station-area actions for the 2026–2028 design window — informed by
          Blue Line benchmarks and cadastral exposure, not a Red Line price
          forecast.
        </p>
      </header>
      <div className="border-t border-slate-200 pt-8 sm:pt-10">
        <MarkdownArticle
          markdown={markdown}
          className="prose-headings:scroll-mt-28"
        />
      </div>
    </div>
  );
}
