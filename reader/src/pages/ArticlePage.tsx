import { Link, useParams } from "react-router";
import { CommentForm } from "@/components/CommentForm.tsx";
import { CommentItem } from "@/components/CommentItem.tsx";
import { Markdown } from "@/components/Markdown.tsx";
import { Alert, Spinner } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useArticle } from "@/hooks/useArticle.ts";
import { useArticleComments } from "@/hooks/useArticleComments.ts";
import { formatDate } from "@/utils/formatDate.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

export function ArticlePage() {
  const { id = "" } = useParams();
  const article = useArticle(id);
  const comments = useArticleComments(id);

  return (
    <div className="flex flex-col gap-8">
      <Link
        to={ROUTES.HOME}
        className="text-sm font-semibold text-gold-700 underline-offset-4 hover:underline"
      >
        All articles
      </Link>

      {article.isPending && <Spinner className="text-gold-700" label="Loading article" />}

      {article.isError && <Alert variant="error">{getErrorMessage(article.error)}</Alert>}

      {article.data && (
        <>
          <article className="flex flex-col gap-4">
            <h1 className="text-4xl font-bold">{article.data.title}</h1>
            <p className="text-sm text-ink-500">
              {article.data.author.name} ·{" "}
              {formatDate(article.data.publishedAt ?? article.data.createdAt)}
            </p>
            <Markdown>{article.data.content}</Markdown>
          </article>

          <section className="flex flex-col gap-4 border-t border-parchment-200 pt-8">
            <h2 className="text-2xl font-semibold">
              Comments{comments.data ? ` (${comments.data.length})` : ""}
            </h2>

            <CommentForm articleId={id} />

            {comments.isPending && <Spinner className="text-gold-700" label="Loading comments" />}

            {comments.isError && (
              <Alert variant="error">{getErrorMessage(comments.error)}</Alert>
            )}

            {comments.data?.length === 0 && (
              <p className="text-ink-500">No comments yet.</p>
            )}

            {comments.data && comments.data.length > 0 && (
              <ul className="flex flex-col gap-4">
                {comments.data.map((comment) => (
                  <CommentItem key={comment.id} articleId={id} comment={comment} />
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
