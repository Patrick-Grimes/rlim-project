import type { Components } from "react-markdown";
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

/** Drop leading ATX H1 — section chrome already supplies the chapter title. */
function stripLeadingH1(markdown: string): string {
  return markdown.replace(/^#\s+[^\n]+\n+/, "").trimStart();
}

const components: Components = {
  table({ children }) {
    return (
      <div className="rlim-table-scroll">
        <table>{children}</table>
      </div>
    );
  },
};

export default function MarkdownArticle({
  markdown,
  className = "",
}: MarkdownArticleProps) {
  const cleaned = stripLeadingH1(stripHtmlComments(markdown));

  return (
    <article
      className={`prose prose-slate rlim-prose prose-headings:font-serif prose-headings:tracking-tight prose-a:text-[#1D4ED8] prose-strong:text-slate-800 prose-table:text-sm ${className}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {cleaned}
      </ReactMarkdown>
    </article>
  );
}
