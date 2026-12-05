import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createComment } from "@/api/comments.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";
import type { CommentInput } from "@/schemas/comment.ts";

export function useCreateComment(articleId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CommentInput) => createComment(articleId, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ARTICLE_COMMENTS(articleId) }),
  });
}
