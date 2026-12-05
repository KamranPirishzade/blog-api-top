import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateArticle } from "@/api/articles.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";
import type { ArticleInput } from "@/schemas/article.ts";

export function useUpdateArticle(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: ArticleInput) => updateArticle(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ARTICLES }),
  });
}
