import { generatePath } from "react-router";
import { apiClient } from "@/api/client.ts";
import { API_ENDPOINTS } from "@/constants/api.ts";
import type { Comment } from "@/types/article.ts";

export async function getArticleComments(articleId: string) {
  const { data } = await apiClient.get<Comment[]>(
    generatePath(API_ENDPOINTS.ARTICLES.ADMIN_COMMENTS, { id: articleId }),
  );
  return data;
}

export async function deleteComment(commentId: number) {
  await apiClient.delete(generatePath(API_ENDPOINTS.COMMENTS.DETAIL, { id: String(commentId) }));
}
