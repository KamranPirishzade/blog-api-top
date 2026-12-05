import { useQuery } from "@tanstack/react-query";
import { getAdminArticles } from "@/api/articles.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useAdminArticles() {
  return useQuery({
    queryKey: QUERY_KEYS.ADMIN_ARTICLES,
    queryFn: getAdminArticles,
  });
}
