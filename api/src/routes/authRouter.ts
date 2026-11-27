import { Router } from "express";
import authController from "../controllers/authController.ts";

const authRouter = Router();

authRouter.post(
  "/signup",
  authController.signupValidation,
  authController.postSignup,
);
// authRouter.post("/login");

export default authRouter;
