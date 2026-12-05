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
    <tr className="flex flex-col gap-2 border-b border-navy-100 py-4 align-top sm:table-row sm:py-0">
      <td className="sm:py-3 sm:pr-4">
        <Link
          to={generatePath(ROUTES.ARTICLE_EDIT, { id })}
          className="font-semibold text-navy-900 hover:text-mint-700"
        >
          {article.title}
        </Link>
        {error && <p className="mt-1 text-sm text-crimson-500">{getErrorMessage(error)}</p>}
      </td>
      <td className="sm:py-3 sm:pr-4">
        <Badge variant={article.published ? "success" : "warning"}>
          {article.published ? "Published" : "Draft"}
        </Badge>
      </td>
      <td className="text-sm whitespace-nowrap text-navy-500 sm:py-3 sm:pr-4">
        {formatDate(article.updatedAt)}
      </td>
      <td className="sm:py-3">
        <div className="-ml-3 flex gap-1 sm:ml-0 sm:justify-end">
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
            className="inline-flex h-8 items-center rounded-sm px-3 text-sm font-semibold text-navy-700 hover:bg-mint-50"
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
