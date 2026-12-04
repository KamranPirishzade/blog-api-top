import prisma from "./prisma.ts";

async function createUser({
  email,
  name,
  hashedPassword,
}: {
  email: string;
  name: string;
  hashedPassword: string;
}) {
  const user = await prisma.user.create({
    data: {
      email,
      name,
      hashedPassword,
      role: "USER",
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
    },
  });

  return user;
}

async function getUserByEmail(email: string) {
  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      hashedPassword: true,
      id: true,
      email: true,
      name: true,
      role: true,
    },
  });

  return user;
}

async function getUserById(id: number) {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
    },
  });

  return user;
}

export default {
  createUser,
  getUserByEmail,
  getUserById,
};
