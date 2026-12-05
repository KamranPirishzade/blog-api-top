import { useActionState } from "react";
import { Link, useLocation } from "react-router";
import { z } from "zod";
import { Alert, Button, Textarea } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useCreateComment } from "@/hooks/useCreateComment.ts";
import { useMe } from "@/hooks/useMe.ts";
import { COMMENT_MAX_LENGTH, commentSchema } from "@/schemas/comment.ts";
import type { FormState } from "@/types/form.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

type CommentState = FormState<"content">;

export function CommentForm({ articleId }: { articleId: string }) {
  const location = useLocation();
  const { data: user } = useMe();
  const createComment = useCreateComment(articleId);

  async function commentAction(_prevState: CommentState, formData: FormData): Promise<CommentState> {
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

  if (!user) {
    return (
      <p className="text-sm text-ink-500">
        <Link
          to={ROUTES.LOGIN}
          state={{ from: location.pathname }}
          className="font-semibold text-gold-700 underline-offset-4 hover:underline"
        >
          Log in
        </Link>{" "}
        to leave a comment.
      </p>
    );
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-3">
      {state.error && <Alert variant="error">{state.error}</Alert>}
      <Textarea
        name="content"
        label="Leave a comment"
        rows={3}
        maxLength={COMMENT_MAX_LENGTH}
        hint={`Up to ${COMMENT_MAX_LENGTH} characters`}
        defaultValue={state.values?.content}
        error={state.fieldErrors?.content?.[0]}
        required
      />
      <Button type="submit" isLoading={isPending} className="self-end">
        Post comment
      </Button>
    </form>
  );
}
