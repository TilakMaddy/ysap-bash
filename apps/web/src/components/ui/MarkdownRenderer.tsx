import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className = "" }: MarkdownRendererProps) {
  return (
    <div
      className={`prose prose-invert prose-base max-w-none
        prose-headings:text-cyber-neon prose-headings:font-mono
        prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg
        prose-p:text-gray-200 prose-p:leading-relaxed prose-p:text-base prose-p:my-4
        prose-a:text-cyber-purple prose-a:no-underline hover:prose-a:underline
        prose-code:text-cyber-neon prose-code:bg-cyber-black prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-code:text-sm
        prose-pre:bg-cyber-black prose-pre:border prose-pre:border-white/10 prose-pre:text-sm
        prose-blockquote:border-cyber-purple prose-blockquote:bg-cyber-dark/30 prose-blockquote:py-2 prose-blockquote:text-base
        prose-ul:text-gray-200 prose-ol:text-gray-200 prose-ul:text-base prose-ol:text-base
        prose-li:marker:text-cyber-neon prose-li:my-1
        prose-strong:text-cyber-neon prose-strong:font-semibold
        prose-em:text-cyber-purple
        prose-hr:border-white/10
        prose-table:border-white/10
        prose-th:text-cyber-neon prose-th:border-white/10 prose-th:text-base
        prose-td:border-white/10 prose-td:text-base
        ${className}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]} rehypePlugins={[rehypeHighlight]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
