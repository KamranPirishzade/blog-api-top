import { useActionState, useState } from "react";
import { z } from "zod";
import { Alert, Button, Textarea } from "@/components/ui";
import { useDeleteComment } from "@/hooks/useDeleteComment.ts";
import { useMe } from "@/hooks/useMe.ts";
import { useUpdateComment } from "@/hooks/useUpdateComment.ts";
import { COMMENT_MAX_LENGTH, commentSchema } from "@/schemas/comment.ts";
import type { Comment } from "@/types/article.ts";
import type { FormState } from "@/types/form.ts";
import { formatDate } from "@/utils/formatDate.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

type EditState = FormState<"content">;

type CommentItemProps = {
  articleId: string;
  comment: Comment;
};

export function CommentItem({ articleId, comment }: CommentItemProps) {
  const { data: user } = useMe();
  const [isEditing, setIsEditing] = useState(false);
  const updateComment = useUpdateComment(articleId, comment.id);
  const deleteComment = useDeleteComment(articleId, comment.id);

  const canManage = user && (user.id === comment.authorId || user.role === "ADMIN");
  const wasEdited =
    new Date(comment.updatedAt).getTime() - new Date(comment.createdAt).getTime() > 1000;

  async function editAction(_prevState: EditState, formData: FormData): Promise<EditState> {
    const values = { content: String(formData.get("content") ?? "") };
    const result = commentSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      return { values, fieldErrors: z.flattenError(result.error).fieldErrors };
    }

    try {
      await updateComment.mutateAsync(result.data);
    } catch (error) {
      return { values, error: getErrorMessage(error) };
    }

    setIsEditing(false);
    return {};
  }

  const [state, formAction, isSaving] = useActionState(editAction, {});

  function handleDelete() {
    if (window.confirm("Delete this comment? This cannot be undone.")) {
      deleteComment.mutate();
    }
  }

  return (
    <li className="border-l-2 border-parchment-300 pl-4">
      <p className="text-sm text-ink-500">
        <span className="font-semibold text-ink-900">{comment.author.name}</span> ·{" "}
        {formatDate(comment.createdAt)}
        {wasEdited && " · edited"}
      </p>

      {isEditing ? (
        <form action={formAction} noValidate className="mt-2 flex flex-col gap-2">
          {state.error && <Alert variant="error">{state.error}</Alert>}
          <Textarea
            name="content"
            aria-label="Edit comment"
            rows={3}
            maxLength={COMMENT_MAX_LENGTH}
            defaultValue={state.values?.content ?? comment.content}
            error={state.fieldErrors?.content?.[0]}
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" isLoading={isSaving}>
              Save
            </Button>
          </div>
        </form>
      ) : (
        <p className="mt-1 whitespace-pre-line text-ink-900">{comment.content}</p>
      )}

      {deleteComment.isError && (
        <Alert variant="error" className="mt-2">
          {getErrorMessage(deleteComment.error)}
        </Alert>
      )}

      {canManage && !isEditing && (
        <div className="mt-1 flex gap-1">
          <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
            Edit
          </Button>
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
      )}
    </li>
  );
}
