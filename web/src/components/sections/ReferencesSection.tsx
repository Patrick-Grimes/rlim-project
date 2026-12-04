import MarkdownArticle from "@/components/MarkdownArticle";
import { getCreditsMarkdown } from "@/lib/data";

type ReferencesSectionProps = {
  standalone?: boolean;
};

export default async function ReferencesSection({
  standalone = false,
}: ReferencesSectionProps) {
  const markdown = await getCreditsMarkdown();
  const Title = standalone ? "h1" : "h2";

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          References &amp; credits
        </p>
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
          Sources and acknowledgments
        </Title>
        <p className="text-sm text-slate-500">
          Drop-in content from{" "}
          <code className="rounded bg-slate-100 px-1">content/credits.md</code>
        </p>
      </header>
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <MarkdownArticle markdown={markdown} />
      </div>
    </div>
  );
}
