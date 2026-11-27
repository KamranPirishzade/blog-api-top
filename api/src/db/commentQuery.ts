import prisma from "./prisma.ts";

async function getCommentsByArticleId(articleId: number) {
  return await prisma.comment.findMany({
    where: { articleId },
    include: { author: { select: { id: true, name: true } } },
    orderBy: { createdAt: "asc" },
  });
}

export default {
  getCommentsByArticleId,
};
