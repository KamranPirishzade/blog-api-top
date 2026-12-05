import { generatePath, Link } from "react-router";
import { Badge, Button } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useDeleteArticle } from "@/hooks/useDeleteArticle.ts";
import { useUpdateArticle } from "@/hooks/useUpdateArticle.ts";
import type { Article } from "@/types/article.ts";
import { formatDate } from "@/utils/formatDate.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

export function ArticleRow({ article }: { article: Article }) {
  const id = String(article.id);
  const updateArticle = useUpdateArticle(id);
  const deleteArticle = useDeleteArticle(id);
  const error = updateArticle.error ?? deleteArticle.error;

  function togglePublished() {
    updateArticle.mutate({
      title: article.title,
      content: article.content,
      published: !article.published,
    });
  }

  function handleDelete() {
    if (window.confirm(`Delete "${article.title}" and all its comments? This cannot be undone.`)) {
      deleteArticle.mutate();
    }
  }

  return (
    <tr className="border-b border-parchment-200 align-top">
      <td className="py-3 pr-4">
        <Link
          to={generatePath(ROUTES.ARTICLE_EDIT, { id })}
          className="font-semibold text-ink-900 hover:text-gold-700"
        >
          {article.title}
        </Link>
        {error && <p className="mt-1 text-sm text-crimson-500">{getErrorMessage(error)}</p>}
      </td>
      <td className="py-3 pr-4">
        <Badge variant={article.published ? "success" : "warning"}>
          {article.published ? "Published" : "Draft"}
        </Badge>
      </td>
      <td className="py-3 pr-4 text-sm whitespace-nowrap text-ink-500">
        {formatDate(article.updatedAt)}
      </td>
      <td className="py-3">
        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            isLoading={updateArticle.isPending}
            onClick={togglePublished}
          >
            {article.published ? "Unpublish" : "Publish"}
          </Button>
          <Link
            to={generatePath(ROUTES.ARTICLE_EDIT, { id })}
            className="inline-flex h-8 items-center rounded-sm px-3 text-sm font-semibold text-ink-700 hover:bg-parchment-100"
          >
            Edit
          </Link>
          <Button
            variant="ghost"
            size="sm"
            className="text-crimson-500 hover:bg-crimson-100"
            isLoading={deleteArticle.isPending}
            onClick={handleDelete}
          >
            Delete
          </Button>
        </div>
      </td>
    </tr>
  );
}
