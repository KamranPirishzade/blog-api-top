import { Router } from "express";
import commentController from "../controllers/commentController.ts";
import { requireAuth } from "../middleware/auth.ts";
import { validateRequest, validateRequestId } from "../middleware/validate.ts";

const commentRouter = Router();

commentRouter.put(
  "/:id",
  requireAuth,
  validateRequestId,
  commentController.commentValidation,
  validateRequest,
  commentController.putComment,
);

commentRouter.delete(
  "/:id",
  requireAuth,
  validateRequestId,
  commentController.deleteComment,
);

export default commentRouter;
