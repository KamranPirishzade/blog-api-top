import { generatePath } from "react-router";
import { apiClient } from "@/api/client.ts";
import { API_ENDPOINTS } from "@/constants/api.ts";
import type { ArticleInput } from "@/schemas/article.ts";
import type { Article } from "@/types/article.ts";

export async function getAdminArticles() {
  const { data } = await apiClient.get<Article[]>(API_ENDPOINTS.ARTICLES.ADMIN_LIST);
  return data;
}

export async function getAdminArticle(id: string) {
  const { data } = await apiClient.get<Article>(
    generatePath(API_ENDPOINTS.ARTICLES.ADMIN_DETAIL, { id }),
  );
  return data;
}

export async function createArticle(input: ArticleInput) {
  const { data } = await apiClient.post<{ article: Article }>(API_ENDPOINTS.ARTICLES.LIST, input);
  return data.article;
}

export async function updateArticle(id: string, input: ArticleInput) {
  const { data } = await apiClient.put<{ article: Article }>(
    generatePath(API_ENDPOINTS.ARTICLES.DETAIL, { id }),
    input,
  );
  return data.article;
}

export async function deleteArticle(id: string) {
  await apiClient.delete(generatePath(API_ENDPOINTS.ARTICLES.DETAIL, { id }));
}
