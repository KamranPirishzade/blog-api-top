import { Link, useParams } from "react-router";
import { ArticleMeta } from "@/components/ArticleMeta.tsx";
import { CommentForm } from "@/components/CommentForm.tsx";
import { CommentItem } from "@/components/CommentItem.tsx";
import { Markdown } from "@/components/Markdown.tsx";
import { Alert, Spinner } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useArticle } from "@/hooks/useArticle.ts";
import { useArticleComments } from "@/hooks/useArticleComments.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

export function ArticlePage() {
  const { id = "" } = useParams();
  const article = useArticle(id);
  const comments = useArticleComments(id);

  return (
    <div className="flex flex-col gap-8">
      <Link
        to={ROUTES.HOME}
        className="w-fit text-xs font-semibold tracking-[0.14em] text-navy-500 uppercase transition-colors hover:text-navy-900"
      >
        <span aria-hidden="true">← </span>All articles
      </Link>

      {article.isPending && <Spinner className="text-mint-700" label="Loading article" />}

      {article.isError && <Alert variant="error">{getErrorMessage(article.error)}</Alert>}

      {article.data && (
        <>
          <article className="flex flex-col gap-4">
            <ArticleMeta article={article.data} />
            <h1 className="text-3xl leading-tight font-semibold text-navy-900 sm:text-4xl">
              {article.data.title}
            </h1>
            <p className="text-sm text-navy-500">By {article.data.author.name}</p>
            <Markdown className="mt-4">{article.data.content}</Markdown>
          </article>

          <section className="flex flex-col gap-5 border-t border-navy-100 pt-10">
            <h2 className="text-2xl font-semibold text-navy-900">
              Comments
              {comments.data && (
                <span className="ml-2 text-base font-normal text-navy-400">
                  {comments.data.length}
                </span>
              )}
            </h2>

            <CommentForm articleId={id} />

            {comments.isPending && <Spinner className="text-mint-700" label="Loading comments" />}

            {comments.isError && <Alert variant="error">{getErrorMessage(comments.error)}</Alert>}

            {comments.data?.length === 0 && <p className="text-navy-500">No comments yet.</p>}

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
