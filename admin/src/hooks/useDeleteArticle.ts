import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteArticle } from "@/api/articles.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useDeleteArticle(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deleteArticle(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ARTICLES }),
  });
}
