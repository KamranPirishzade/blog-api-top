import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment } from "@/api/comments.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useDeleteComment(articleId: string, commentId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deleteComment(commentId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ARTICLE_COMMENTS(articleId) }),
  });
}
