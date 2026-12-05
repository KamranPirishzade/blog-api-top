import { Avatar } from "@/components/Avatar.tsx";
import { Alert, Button, Spinner } from "@/components/ui";
import { useArticleComments } from "@/hooks/useArticleComments.ts";
import { useDeleteComment } from "@/hooks/useDeleteComment.ts";
import type { Comment } from "@/types/article.ts";
import { cn } from "@/utils/cn.ts";
import { formatDate } from "@/utils/formatDate.ts";
import { formatRelativeTime } from "@/utils/formatRelativeTime.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

function ModeratedComment({ articleId, comment }: { articleId: string; comment: Comment }) {
  const deleteComment = useDeleteComment(articleId, comment.id);

  function handleDelete() {
    if (window.confirm("Delete this comment? This cannot be undone.")) {
      deleteComment.mutate();
    }
  }

  return (
    <li
      className={cn(
        "rounded-md border border-navy-100 bg-white p-4 shadow-[0_4px_16px_-8px_rgb(32_39_52/0.15)] sm:p-5",
        deleteComment.isPending && "opacity-50",
      )}
    >
      <div className="flex items-center gap-3">
        <Avatar name={comment.author.name} />
        <p className="min-w-0 flex-1 text-sm text-navy-500">
          <span className="font-semibold text-navy-900">{comment.author.name}</span> added a comment{" "}
          <time dateTime={comment.createdAt} title={formatDate(comment.createdAt)}>
            {formatRelativeTime(comment.createdAt)}
          </time>
        </p>
        <Button
          variant="ghost"
          size="sm"
          className="text-crimson-500 hover:bg-crimson-100"
          isLoading={deleteComment.isPending}
          onClick={handleDelete}
        >
          Delete
        </Button>
      </div>
      <p className="mt-3 rounded-sm bg-navy-50 px-4 py-3 whitespace-pre-line text-navy-900">
        {comment.content}
      </p>
      {deleteComment.isError && (
        <p className="mt-2 text-sm text-crimson-500">{getErrorMessage(deleteComment.error)}</p>
      )}
    </li>
  );
}

export function CommentModeration({ articleId }: { articleId: string }) {
  const comments = useArticleComments(articleId);

  return (
    <section className="flex flex-col gap-5 border-t border-navy-100 pt-10">
      <h2 className="text-2xl font-semibold text-navy-900">
        Comments
        {comments.data && (
          <span className="ml-2 text-base font-normal text-navy-400">{comments.data.length}</span>
        )}
      </h2>

      {comments.isPending && <Spinner className="text-mint-700" label="Loading comments" />}

      {comments.isError && <Alert variant="error">{getErrorMessage(comments.error)}</Alert>}

      {comments.data?.length === 0 && <p className="text-navy-500">No comments yet.</p>}

      {comments.data && comments.data.length > 0 && (
        <ul className="flex flex-col gap-4">
          {comments.data.map((comment) => (
            <ModeratedComment key={comment.id} articleId={articleId} comment={comment} />
          ))}
        </ul>
      )}
    </section>
  );
}
