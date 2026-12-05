import express from "express";
import type { Request, Response, NextFunction } from "express";
import articleRouter from "./routes/articleRouter.ts";
import authRouter from "./routes/authRouter.ts";
import commentRouter from "./routes/commentRouter.ts";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import cookieParser from "cookie-parser";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined in the environment variables.");
}

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in the environment variables.");
}

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: { error: "Too many requests from this IP, please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

const app = express();

app.set("trust proxy", Number(process.env.TRUST_PROXY_HOPS ?? 1));

app.use(cookieParser());

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGINS?.split(",") || [],
    credentials: true,
  }),
);
app.use(limiter);
app.use(express.json());

app.use("/auth", authRouter);
app.use("/articles", articleRouter);
app.use("/comments", commentRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(
  (
    err: Error & { status?: number; expose?: boolean },
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    const status = err.status ?? 500;
    if (status < 500) {
      res
        .status(status)
        .json({ error: err.expose ? err.message : "Bad request" });
      return;
    }
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  },
);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
