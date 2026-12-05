import { useQuery } from "@tanstack/react-query";
import { getAdminArticle } from "@/api/articles.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useAdminArticle(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.ADMIN_ARTICLE(id),
    queryFn: () => getAdminArticle(id),
  });
}
