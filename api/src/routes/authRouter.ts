import { Router } from "express";
import authController from "../controllers/authController.ts";
import { validateRequest } from "../middleware/validate.ts";
import { rateLimit } from "express-rate-limit";
import { requireAuth } from "../middleware/auth.ts";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { error: "Too many login attempts, please try again later." },
  standardHeaders: true,
});

const authRouter = Router();

authRouter.post(
  "/signup",
  authLimiter,
  authController.signupValidation,
  validateRequest,
  authController.postSignup,
);
authRouter.post(
  "/login",
  authLimiter,
  authController.loginValidation,
  validateRequest,
  authController.postLogin,
);

authRouter.post("/logout", authController.postLogout);
authRouter.get("/me", requireAuth, authController.authMe);

export default authRouter;
