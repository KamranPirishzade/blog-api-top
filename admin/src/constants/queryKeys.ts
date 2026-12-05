export const QUERY_KEYS = {
  ME: ["me"],
  ARTICLES: ["articles"],
  ARTICLE: (id: string) => ["articles", id],
  ARTICLE_COMMENTS: (id: string) => ["articles", id, "comments"],
  ADMIN_ARTICLES: ["articles", "admin"],
  ADMIN_ARTICLE: (id: string) => ["articles", "admin", id],
} as const;
