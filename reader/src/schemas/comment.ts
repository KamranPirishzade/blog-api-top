import { z } from "zod";

export const COMMENT_MAX_LENGTH = 1000;

export const commentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Content is required")
    .max(COMMENT_MAX_LENGTH, `Content must be at most ${COMMENT_MAX_LENGTH} characters`),
});

export type CommentInput = z.infer<typeof commentSchema>;
