import type { Request, Response } from "express";
import { validationResult, matchedData, body } from "express-validator";
import userQuery from "../db/userQuery.ts";
import { isUniqueValidationError } from "../utils.ts";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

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

const loginValidation = [
  body("email")
    .toLowerCase()
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Invalid email address"),
  body("password").notEmpty().withMessage("Password is required"),
];

async function postSignup(req: Request, res: Response) {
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

async function postLogin(req: Request, res: Response) {
  const { email, password } = matchedData(req);
  const user = await userQuery.getUserByEmail(email);
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const { hashedPassword } = user;
  const isMatched = await bcrypt.compare(password, hashedPassword);

  if (!isMatched) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = jwt.sign(
    { sub: String(user.id), role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: "1d" },
  );
  res.json({ message: "Login successful", token });
}

export default {
  postLogin,
  postSignup,
  signupValidation,
  loginValidation,
};
