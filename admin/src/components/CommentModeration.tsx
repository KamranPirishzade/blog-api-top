import { Alert, Button, Spinner } from "@/components/ui";
import { useArticleComments } from "@/hooks/useArticleComments.ts";
import { useDeleteComment } from "@/hooks/useDeleteComment.ts";
import type { Comment } from "@/types/article.ts";
import { formatDate } from "@/utils/formatDate.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

function ModeratedComment({ articleId, comment }: { articleId: string; comment: Comment }) {
  const deleteComment = useDeleteComment(articleId, comment.id);

  function handleDelete() {
    if (window.confirm("Delete this comment? This cannot be undone.")) {
      deleteComment.mutate();
    }
  }

  return (
    <li className="flex items-start justify-between gap-4 border-b border-parchment-200 py-3">
      <div>
        <p className="text-sm text-ink-500">
          <span className="font-semibold text-ink-900">{comment.author.name}</span> ·{" "}
          {formatDate(comment.createdAt)}
        </p>
        <p className="mt-1 whitespace-pre-line text-ink-900">{comment.content}</p>
        {deleteComment.isError && (
          <p className="mt-1 text-sm text-crimson-500">{getErrorMessage(deleteComment.error)}</p>
        )}
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="text-crimson-500 hover:bg-crimson-100"
        isLoading={deleteComment.isPending}
        onClick={handleDelete}
      >
        Delete
      </Button>
    </li>
  );
}

export function CommentModeration({ articleId }: { articleId: string }) {
  const comments = useArticleComments(articleId);

  return (
    <section className="flex flex-col gap-3 border-t border-parchment-200 pt-6">
      <h2 className="text-2xl font-semibold">
        Comments{comments.data ? ` (${comments.data.length})` : ""}
      </h2>

      {comments.isPending && <Spinner className="text-gold-700" label="Loading comments" />}

      {comments.isError && <Alert variant="error">{getErrorMessage(comments.error)}</Alert>}

      {comments.data?.length === 0 && <p className="text-ink-500">No comments yet.</p>}

      {comments.data && comments.data.length > 0 && (
        <ul>
          {comments.data.map((comment) => (
            <ModeratedComment key={comment.id} articleId={articleId} comment={comment} />
          ))}
        </ul>
      )}
    </section>
  );
}
