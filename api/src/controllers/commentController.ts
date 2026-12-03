import type { Request, Response } from "express";
import commentQuery from "../db/commentQuery.ts";
import { body, matchedData } from "express-validator";
import { isPrismaError } from "../utils.ts";
import articleQuery from "../db/articleQuery.ts";

const commentValidation = [
  body("content")
    .trim()
    .isLength({ min: 1 })
    .withMessage("Content is required")
    .isLength({ max: 1000 })
    .withMessage("Content must be at most 1000 characters"),
];

async function putComment(req: Request, res: Response) {
  const { content } = matchedData(req);

  const comment = await commentQuery.getCommentById(res.locals.id);
  if (!comment) {
    return res.status(404).json({ error: "Comment not found" });
  }

  const isOwner = comment.authorId === req.user!.sub;
  const isAdmin = req.user!.role === "ADMIN";

  if (!isOwner && !isAdmin) {
    return res
      .status(403)
      .json({ error: "You are not authorized to update this comment" });
  }

  try {
    const updatedComment = await commentQuery.updateCommentWithId({
      id: res.locals.id,
      content,
    });
    res.json({
      message: "Comment updated successfully",
      comment: updatedComment,
    });
  } catch (error) {
    if (isPrismaError(error, "P2025")) {
      return res.status(404).json({ error: "Comment not found" });
    }
    throw error;
  }
}

async function deleteComment(req: Request, res: Response) {
  const comment = await commentQuery.getCommentById(res.locals.id);

  if (!comment) {
    return res.status(404).json({ error: "Comment not found" });
  }

  const isOwner = comment.authorId === req.user!.sub;
  const isAdmin = req.user!.role === "ADMIN";

  if (!isOwner && !isAdmin) {
    return res
      .status(403)
      .json({ error: "You are not authorized to delete this comment" });
  }

  try {
    const deletedComment = await commentQuery.deleteCommentWithId(
      res.locals.id,
    );
    res.json({
      message: "Comment deleted successfully",
      comment: deletedComment,
    });
  } catch (error) {
    if (isPrismaError(error, "P2025")) {
      return res.status(404).json({ error: "Comment not found" });
    }
    throw error;
  }
}

async function postComment(req: Request, res: Response) {
  const article = await articleQuery.getArticleById(res.locals.id);
  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }

  const { content } = matchedData(req);
  const comment = await commentQuery.createComment({
    content,
    authorId: req.user!.sub,
    articleId: res.locals.id,
  });

  res.status(201).json({ message: "Comment created successfully", comment });
}

export default {
  putComment,
  deleteComment,
  postComment,
  commentValidation,
};
