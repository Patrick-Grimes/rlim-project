import ChapterKicker from "@/components/ChapterKicker";
import MarkdownArticle from "@/components/MarkdownArticle";
import { getCreditsMarkdown } from "@/lib/data";

type ReferencesSectionProps = {
  standalone?: boolean;
  chapter?: string;
};

export default async function ReferencesSection({
  standalone = false,
  chapter,
}: ReferencesSectionProps) {
  const markdown = await getCreditsMarkdown();
  const Title = standalone ? "h1" : "h2";

  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="max-w-[68ch] space-y-4">
        <ChapterKicker
          chapter={chapter}
          label="References & credits"
          accent="slate"
        />
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-[2rem] lg:text-[2.25rem]">
          Sources and acknowledgments
        </Title>
        <p className="text-base leading-relaxed text-slate-600 sm:text-[1.0625rem]">
          Data provenance, literature cited, and project credits.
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
