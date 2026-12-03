import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownArticleProps = {
  markdown: string;
  className?: string;
};

/** Strip HTML comments used as drop-in authoring markers in content/*.md */
function stripHtmlComments(markdown: string): string {
  return markdown.replace(/<!--[\s\S]*?-->/g, "").trimStart();
}

export default function MarkdownArticle({
  markdown,
  className = "",
}: MarkdownArticleProps) {
  const cleaned = stripHtmlComments(markdown);

  return (
    <article
      className={`prose prose-slate max-w-none prose-headings:font-serif prose-headings:tracking-tight prose-a:text-[#1D4ED8] prose-strong:text-slate-800 prose-table:text-sm ${className}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{cleaned}</ReactMarkdown>
    </article>
  );
}
