import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateComment } from "@/api/comments.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";
import type { CommentInput } from "@/schemas/comment.ts";

export function useUpdateComment(articleId: string, commentId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CommentInput) => updateComment(commentId, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ARTICLE_COMMENTS(articleId) }),
  });
}
