import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "Authorization header is missing" });
  }
  const [scheme, token] = authHeader.split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Invalid authorization header" });
  }
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET as string);
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
  if (typeof payload === "string") {
    return res.status(401).json({ error: "Invalid token" });
  }
  req.user = { sub: Number(payload.sub), role: payload.role };
  next();
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.user || req.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Admin access required" });
  }
  next();
}

export { requireAuth, requireAdmin };
