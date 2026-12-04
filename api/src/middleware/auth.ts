import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

function requireAuth(req: Request, res: Response, next: NextFunction) {
  const accessToken = req.cookies.accessToken;
  if (!accessToken) {
    return res.status(401).json({ error: "Access token is missing" });
  }

  let payload;
  try {
    payload = jwt.verify(accessToken, process.env.JWT_SECRET as string);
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
