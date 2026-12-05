import { z } from "zod";

export const articleSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  content: z.string().trim().min(1, "Content is required"),
  published: z.boolean(),
});

export type ArticleInput = z.infer<typeof articleSchema>;
