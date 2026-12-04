import { Router } from "express";
import authController from "../controllers/authController.ts";
import { validateRequest } from "../middleware/validate.ts";
import { rateLimit } from "express-rate-limit";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { error: "Too many login attemts, please try again later." },
});

const authRouter = Router();

authRouter.post(
  "/signup",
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

export default authRouter;
