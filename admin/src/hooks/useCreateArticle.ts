import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createArticle } from "@/api/articles.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useCreateArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createArticle,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ARTICLES }),
  });
}
