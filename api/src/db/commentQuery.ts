import prisma from "./prisma.ts";

async function getCommentsByArticleId(articleId: number) {
  return await prisma.comment.findMany({
    where: { articleId },
    include: { author: { select: { id: true, name: true } } },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });
}

async function getCommentById(id: number) {
  return await prisma.comment.findUnique({
    where: { id },
    include: { author: { select: { id: true, name: true } } },
  });
}

async function createComment({
  content,
  authorId,
  articleId,
}: {
  content: string;
  authorId: number;
  articleId: number;
}) {
  const comment = await prisma.comment.create({
    data: {
      content,
      authorId,
      articleId,
    },
    include: { author: { select: { id: true, name: true } } },
  });
  return comment;
}

async function updateCommentWithId({
  id,
  content,
}: {
  id: number;
  content?: string;
}) {
  const comment = await prisma.comment.update({
    where: { id },
    data: {
      content,
    },
    include: { author: { select: { id: true, name: true } } },
  });
  return comment;
}

async function deleteCommentWithId(id: number) {
  const comment = await prisma.comment.delete({
    where: { id },
    include: { author: { select: { id: true, name: true } } },
  });
  return comment;
}

export default {
  getCommentsByArticleId,
  getCommentById,
  createComment,
  updateCommentWithId,
  deleteCommentWithId,
};
