import type { Request, Response } from "express";
import articleQuery from "../db/articleQuery.ts";
import { parseId } from "../utils.ts";
import commentQuery from "../db/commentQuery.ts";

async function getArticles(req: Request, res: Response) {
  const articles = await articleQuery.getArticles();
  res.json(articles);
}

async function getArticleById(req: Request, res: Response) {
  const id = parseId(req.params.id);
  if (id == null) {
    res.status(400).json({ error: "Invalid article ID" });
    return;
  }

  const article = await articleQuery.getArticleById(id);

  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }

  res.json(article);
}

async function getCommentsByArticleId(req: Request, res: Response) {
  const id = parseId(req.params.id);
  if (id == null) {
    res.status(400).json({ error: "Invalid article ID" });
    return;
  }

  const article = await articleQuery.getArticleById(id);
  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }

  const comments = await commentQuery.getCommentsByArticleId(id);

  res.json(comments);
}

export default {
  getArticles,
  getArticleById,
  getCommentsByArticleId,
};
