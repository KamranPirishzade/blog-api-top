import { useQuery } from "@tanstack/react-query";
import { getArticles } from "@/api/articles.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useArticles() {
  return useQuery({
    queryKey: QUERY_KEYS.ARTICLES,
    queryFn: getArticles,
  });
}
