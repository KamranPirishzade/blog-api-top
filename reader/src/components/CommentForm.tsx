import { useActionState, useId } from "react";
import { Link, useLocation } from "react-router";
import { z } from "zod";
import { Alert, Button } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useCreateComment } from "@/hooks/useCreateComment.ts";
import { useMe } from "@/hooks/useMe.ts";
import { COMMENT_MAX_LENGTH, commentSchema } from "@/schemas/comment.ts";
import type { FormState } from "@/types/form.ts";
import { cn } from "@/utils/cn.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

type CommentState = FormState<"content">;

export function CommentForm({ articleId }: { articleId: string }) {
  const location = useLocation();
  const { data: user } = useMe();
  const createComment = useCreateComment(articleId);
  const textareaId = useId();
  const errorId = `${textareaId}-error`;

  async function commentAction(
    _prevState: CommentState,
    formData: FormData,
  ): Promise<CommentState> {
    const values = { content: String(formData.get("content") ?? "") };
    const result = commentSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      return { values, fieldErrors: z.flattenError(result.error).fieldErrors };
    }

    try {
      await createComment.mutateAsync(result.data);
    } catch (error) {
      return { values, error: getErrorMessage(error) };
    }

    return {};
  }

  const [state, formAction, isPending] = useActionState(commentAction, {});
  const commentError = state.fieldErrors?.content?.[0];

  if (!user) {
    return (
      <p className="rounded-md border border-dashed border-navy-200 px-4 py-4 text-sm text-navy-500">
        <Link
          to={ROUTES.LOGIN}
          state={{ from: location.pathname }}
          className="font-semibold text-mint-700 underline-offset-4 hover:underline"
        >
          Log in
        </Link>{" "}
        to leave a comment.
      </p>
    );
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-2">
      {state.error && <Alert variant="error">{state.error}</Alert>}
      <div
        className={cn(
          "flex items-end gap-2 rounded-md border bg-white p-2 shadow-[0_4px_16px_-8px_rgb(32_39_52/0.15)] transition-[border-color,box-shadow] focus-within:ring-1",
          commentError
            ? "border-crimson-500 focus-within:ring-crimson-500"
            : "border-navy-200 focus-within:border-mint-400 focus-within:ring-mint-400",
        )}
      >
        <textarea
          id={textareaId}
          name="content"
          aria-label="Your comment"
          aria-invalid={commentError ? true : undefined}
          aria-describedby={commentError ? errorId : undefined}
          placeholder="Type your comment here"
          rows={2}
          maxLength={COMMENT_MAX_LENGTH}
          defaultValue={state.values?.content}
          required
          className="min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-sm text-navy-900 placeholder:text-navy-400 focus:outline-none"
        />
        <Button type="submit" isLoading={isPending}>
          Publish
        </Button>
      </div>
      {commentError && (
        <p id={errorId} className="text-sm text-crimson-500">
          {commentError}
        </p>
      )}
    </form>
  );
}
