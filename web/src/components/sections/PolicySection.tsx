import MarkdownArticle from "@/components/MarkdownArticle";
import { getPolicyBriefMarkdown } from "@/lib/data";

type PolicySectionProps = {
  standalone?: boolean;
};

export default async function PolicySection({
  standalone = false,
}: PolicySectionProps) {
  const markdown = await getPolicyBriefMarkdown();
  const Title = standalone ? "h1" : "h2";

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#B91C1C]">
          Policy brief
        </p>
        <Title className="font-serif text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
          Station-area land policy
        </Title>
        <p className="text-sm text-slate-500">
          Drop-in content from{" "}
          <code className="rounded bg-slate-100 px-1">content/policy-brief.md</code>
        </p>
      </header>
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <MarkdownArticle markdown={markdown} />
      </div>
    </div>
  );
}
