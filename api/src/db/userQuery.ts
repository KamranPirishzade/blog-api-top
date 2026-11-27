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

export default {
  createUser,
};

