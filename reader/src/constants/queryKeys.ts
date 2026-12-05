export const QUERY_KEYS = {
  ME: ["me"],
  ARTICLES: ["articles"],
  ARTICLE: (id: string) => ["articles", id],
  ARTICLE_COMMENTS: (id: string) => ["articles", id, "comments"],
} as const;
