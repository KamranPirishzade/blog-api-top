import { useQuery } from "@tanstack/react-query";
import { getArticle } from "@/api/articles.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useArticle(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.ARTICLE(id),
    queryFn: () => getArticle(id),
  });
}
