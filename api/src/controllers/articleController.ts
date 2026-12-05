import type { Request, Response } from "express";
import articleQuery from "../db/articleQuery.ts";
import commentQuery from "../db/commentQuery.ts";
import { matchedData, body } from "express-validator";
import { isPrismaError } from "../utils.ts";

const articleValidation = [
  body("title").trim().isLength({ min: 1 }).withMessage("Title is required"),
  body("content")
    .trim()
    .isLength({ min: 1 })
    .withMessage("Content is required"),
  body("published")
    .isBoolean({ strict: true })
    .toBoolean()
    .withMessage("Published must be a boolean"),
];

async function getArticles(req: Request, res: Response) {
  const articles = await articleQuery.getArticles();
  res.json(articles);
}

async function getArticleById(req: Request, res: Response) {
  const article = await articleQuery.getArticleById(res.locals.id);

  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }

  res.json(article);
}

async function getCommentsByArticleId(req: Request, res: Response) {
  const article = await articleQuery.getArticleById(res.locals.id);
  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }

  const comments = await commentQuery.getCommentsByArticleId(res.locals.id);

  res.json(comments);
}

async function postArticle(req: Request, res: Response) {
  const { title, content, published } = matchedData(req);

  const article = await articleQuery.createArticle({
    title,
    content,
    published,
    authorId: req.user!.sub,
  });

  res.status(201).json({ message: "Article created successfully", article });
}

async function putArticle(req: Request, res: Response) {
  const article = await articleQuery.getAnyArticleById(res.locals.id);
  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }
  const { title, content, published } = matchedData(req);

  let publishedAt = article.publishedAt;

  if (!article.publishedAt && published) {
    publishedAt = new Date();
  }
  try {
    const updatedArticle = await articleQuery.updateArticleWithId({
      id: res.locals.id,
      title,
      content,
      published,
      publishedAt,
    });

    res.json({
      message: "Article updated successfully",
      article: updatedArticle,
    });
  } catch (error) {
    if (isPrismaError(error, "P2025")) {
      return res.status(404).json({ error: "Article not found" });
    }
    throw error;
  }
}

async function deleteArticle(req: Request, res: Response) {
  const article = await articleQuery.getAnyArticleById(res.locals.id);
  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }
  try {
    const deletedArticle = await articleQuery.deleteArticleWithId(
      res.locals.id,
    );
    res.json({ message: "Article deleted successfully", deletedArticle });
  } catch (error) {
    if (isPrismaError(error, "P2025")) {
      return res.status(404).json({ error: "Article not found" });
    }
    throw error;
  }
}

async function getAllArticles(req: Request, res: Response) {
  const articles = await articleQuery.getAllArticles();
  res.json(articles);
}

async function getAnyArticleById(req: Request, res: Response) {
  const article = await articleQuery.getAnyArticleById(res.locals.id);

  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }

  res.json(article);
}

async function getAnyArticleComments(req: Request, res: Response) {
  const article = await articleQuery.getAnyArticleById(res.locals.id);
  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }

  const comments = await commentQuery.getCommentsByArticleId(res.locals.id);

  res.json(comments);
}

export default {
  getArticles,
  getArticleById,
  getCommentsByArticleId,
  postArticle,
  putArticle,
  deleteArticle,
  articleValidation,
  getAllArticles,
  getAnyArticleById,
  getAnyArticleComments,
};
