import { Router } from "express";
import authController from "../controllers/authController.ts";
import { validateRequest } from "../middleware/validate.ts";

const authRouter = Router();

authRouter.post(
  "/signup",
  authController.signupValidation,
  validateRequest,
  authController.postSignup,
);
authRouter.post(
  "/login",
  authController.loginValidation,
  validateRequest,
  authController.postLogin,
);

export default authRouter;
