import { useQuery } from "@tanstack/react-query";
import { getArticleComments } from "@/api/comments.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useArticleComments(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.ARTICLE_COMMENTS(id),
    queryFn: () => getArticleComments(id),
  });
}
