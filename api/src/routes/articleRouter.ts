import { Router } from "express";
import articleController from "../controllers/articleController.ts";

const articleRouter = Router();

articleRouter.get("/", articleController.getArticles);
articleRouter.get("/:id", articleController.getArticleById);
articleRouter.get("/:id/comments", articleController.getCommentsByArticleId);

export default articleRouter;
