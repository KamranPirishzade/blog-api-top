import type { Request, Response } from "express";
import { validationResult, matchedData, body } from "express-validator";
import userQuery from "../db/userQuery.ts";
import { isUniqueValidationError } from "../utils.ts";
import bcrypt from "bcryptjs";

const signupValidation = [
  body("name")
    .trim()
    .isLength({ min: 4 })
    .withMessage("Name must be at least 4 characters long"),
  body("email")
    .toLowerCase()
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Invalid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
];

async function postSignup(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array().map((error) => ({
        msg: error.msg,
        fieldName: error.type === "field" ? error.path : undefined,
      })),
    });
  }

  const { name, email, password } = matchedData(req);
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const user = await userQuery.createUser({
      name,
      email,
      hashedPassword,
    });
    res.status(201).json(user);
  } catch (error) {
    if (isUniqueValidationError(error)) {
      return res.status(409).json({ error: "Email already exists" });
    }
    throw error;
  }
}

export default {
  postSignup,
  signupValidation,
};
