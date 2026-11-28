import type { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { parseId } from "../utils.ts";

function validateRequest(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array().map((error) => ({
        msg: error.msg,
        fieldName: error.type === "field" ? error.path : undefined,
      })),
    });
  }
  next();
}

function validateRequestId(req: Request, res: Response, next: NextFunction) {
  const id = parseId(req.params.id);
  if (id == null) {
    return res.status(400).json({ error: "Invalid ID" });
  }
  res.locals.id = id;
  next();
}

export { validateRequest, validateRequestId };
