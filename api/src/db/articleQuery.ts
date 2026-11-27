import prisma from "./prisma.ts";

async function getArticles() {
  return await prisma.article.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
    include: { author: { select: { id: true, name: true } } },
  });
}

async function getArticleById(id: number) {
  return await prisma.article.findUnique({
    where: { id, published: true },
    include: { author: { select: { id: true, name: true } } },
  });
}

export default {
  getArticles,
  getArticleById,
};
