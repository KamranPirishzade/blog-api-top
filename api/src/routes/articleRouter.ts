import { Router } from "express";
import articleController from "../controllers/articleController.ts";
import { requireAdmin, requireAuth } from "../middleware/auth.ts";
import { validateRequest, validateRequestId } from "../middleware/validate.ts";
import commentController from "../controllers/commentController.ts";

const articleRouter = Router();

articleRouter.get("/", articleController.getArticles);
articleRouter.get(
  "/admin",
  requireAuth,
  requireAdmin,
  articleController.getAllArticles,
);
articleRouter.get(
  "/admin/:id",
  requireAuth,
  requireAdmin,
  validateRequestId,
  articleController.getAnyArticleById,
);
articleRouter.get(
  "/admin/:id/comments",
  requireAuth,
  requireAdmin,
  validateRequestId,
  articleController.getAnyArticleComments,
);
articleRouter.get("/:id", validateRequestId, articleController.getArticleById);
articleRouter.get(
  "/:id/comments",
  validateRequestId,
  articleController.getCommentsByArticleId,
);

articleRouter.post(
  "/",
  requireAuth,
  requireAdmin,
  articleController.articleValidation,
  validateRequest,
  articleController.postArticle,
);
articleRouter.put(
  "/:id",
  requireAuth,
  requireAdmin,
  validateRequestId,
  articleController.articleValidation,
  validateRequest,
  articleController.putArticle,
);
articleRouter.delete(
  "/:id",
  requireAuth,
  requireAdmin,
  validateRequestId,
  articleController.deleteArticle,
);
articleRouter.post(
  "/:id/comments",
  requireAuth,
  validateRequestId,
  commentController.commentValidation,
  validateRequest,
  commentController.postComment,
);

export default articleRouter;
