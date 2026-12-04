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
      <header className="max-w-3xl space-y-4">
        <ChapterKicker
          chapter={chapter}
          label="References & credits"
          accent="slate"
        />
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl lg:text-[2.65rem]">
          Sources and acknowledgments
        </Title>
        <p className="text-sm text-slate-500">
          Drop-in content from{" "}
          <code className="rounded bg-slate-100 px-1">content/credits.md</code>
        </p>
      </header>
      <div className="border-t border-slate-200 pt-8 sm:pt-10">
        <MarkdownArticle
          markdown={markdown}
          className="prose-lg prose-headings:scroll-mt-28"
        />
      </div>
    </div>
  );
}
