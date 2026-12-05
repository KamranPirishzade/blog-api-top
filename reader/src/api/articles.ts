import { generatePath } from "react-router";
import { apiClient } from "@/api/client.ts";
import { API_ENDPOINTS } from "@/constants/api.ts";
import type { Article, Comment } from "@/types/article.ts";

export async function getArticles() {
  const { data } = await apiClient.get<Article[]>(API_ENDPOINTS.ARTICLES.LIST);
  return data;
}

export async function getArticle(id: string) {
  const { data } = await apiClient.get<Article>(
    generatePath(API_ENDPOINTS.ARTICLES.DETAIL, { id }),
  );
  return data;
}

export async function getArticleComments(id: string) {
  const { data } = await apiClient.get<Comment[]>(
    generatePath(API_ENDPOINTS.ARTICLES.COMMENTS, { id }),
  );
  return data;
}
