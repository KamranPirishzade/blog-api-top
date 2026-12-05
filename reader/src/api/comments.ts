import { generatePath } from "react-router";
import { apiClient } from "@/api/client.ts";
import { API_ENDPOINTS } from "@/constants/api.ts";
import type { CommentInput } from "@/schemas/comment.ts";
import type { Comment } from "@/types/article.ts";

export async function getArticleComments(articleId: string) {
  const { data } = await apiClient.get<Comment[]>(
    generatePath(API_ENDPOINTS.ARTICLES.COMMENTS, { id: articleId }),
  );
  return data;
}

export async function createComment(articleId: string, input: CommentInput) {
  const { data } = await apiClient.post<{ comment: Comment }>(
    generatePath(API_ENDPOINTS.ARTICLES.COMMENTS, { id: articleId }),
    input,
  );
  return data.comment;
}
