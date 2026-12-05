import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/utils/cn.ts";

type MarkdownProps = {
  children: string;
  className?: string;
};

export function Markdown({ children, className }: MarkdownProps) {
  return (
    <div
      className={cn(
        "prose max-w-none prose-headings:font-serif prose-headings:text-navy-900 prose-a:text-mint-700",
        "prose-code:font-medium prose-code:before:content-none prose-code:after:content-none prose-pre:border prose-pre:border-navy-900 prose-pre:bg-navy-900",
        "[&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-mint-100 [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5",
        className,
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}
