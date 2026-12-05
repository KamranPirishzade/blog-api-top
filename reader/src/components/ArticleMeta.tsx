import type { Article } from "@/types/article.ts";
import { formatDate } from "@/utils/formatDate.ts";
import { readingTime } from "@/utils/readingTime.ts";
import { toPlainText } from "@/utils/toPlainText.ts";

export function ArticleMeta({ article }: { article: Article }) {
  return (
    <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.14em] text-mint-700 uppercase">
      <span>Published: {formatDate(article.publishedAt ?? article.createdAt)}</span>
      <span aria-hidden="true">•</span>
      <span>Reading time: {readingTime(toPlainText(article.content))} min</span>
    </p>
  );
}
