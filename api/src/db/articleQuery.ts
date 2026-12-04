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

async function createArticle({
  title,
  content,
  published,
  authorId,
}: {
  title: string;
  content: string;
  published: boolean;
  authorId: number;
}) {
  const article = await prisma.article.create({
    data: {
      title,
      content,
      published,
      authorId,
      publishedAt: published ? new Date() : null,
    },
    include: { author: { select: { id: true, name: true } } },
  });
  return article;
}

async function updateArticleWithId({
  id,
  title,
  content,
  published,
  publishedAt,
}: {
  id: number;
  title?: string;
  content?: string;
  published?: boolean;
  publishedAt?: Date | null;
}) {
  const article = await prisma.article.update({
    where: { id },
    data: {
      title,
      content,
      published,
      publishedAt,
    },
    include: { author: { select: { id: true, name: true } } },
  });
  return article;
}

async function deleteArticleWithId(id: number) {
  const article = await prisma.article.delete({
    where: { id },
    include: { author: { select: { id: true, name: true } } },
  });
  return article;
}

async function getAnyArticleById(id: number) {
  return await prisma.article.findUnique({
    where: { id },
    include: { author: { select: { id: true, name: true } } },
  });
}

async function getAllArticles() {
  return await prisma.article.findMany({
    orderBy: [
      { publishedAt: { sort: "desc", nulls: "first" } },
      { createdAt: "desc" },
    ],
    include: { author: { select: { id: true, name: true } } },
  });
}

export default {
  getArticles,
  getArticleById,
  createArticle,
  updateArticleWithId,
  deleteArticleWithId,
  getAnyArticleById,
  getAllArticles,
};
