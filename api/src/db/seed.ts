import prisma from "./prisma.ts";
import bcrypt from "bcryptjs";

const HOST = process.env.DATABASE_URL
  ? new URL(process.env.DATABASE_URL).hostname
  : null;

if (HOST === "localhost" || HOST === "127.0.0.1") {
  console.log("Seeding database...");
} else {
  throw new Error(
    "Seeding is only allowed on local development databases. Please set DATABASE_URL to a local database.",
  );
}

async function seed() {
  const password = "password123";
  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.$transaction(async (tx) => {
    const admin = await tx.user.upsert({
      where: { email: "admin@example.com" },
      update: {},
      create: {
        email: "admin@example.com",
        name: "Jane Doe",
        hashedPassword: hashedPassword,
        role: "ADMIN",
      },
    });

    const user = await tx.user.upsert({
      where: { email: "user@example.com" },
      update: {},
      create: {
        email: "user@example.com",
        name: "John Doe",
        hashedPassword: hashedPassword,
        role: "USER",
      },
    });

    await tx.article.deleteMany({
      where: { authorId: { in: [admin.id, user.id] } },
    });

    const articles = await tx.article.createManyAndReturn({
      data: [
        {
          title: "First Post",
          content: "This is the content of the first post.",
          published: true,
          authorId: admin.id,
          publishedAt: new Date("2026-01-01T00:00:00Z"),
        },
        {
          title: "Second Post",
          content: "This is the content of the second post.",
          published: true,
          authorId: admin.id,
          publishedAt: new Date("2026-06-02T00:00:00Z"),
        },
        {
          title: "Third Post",
          content: "This is the content of the third post.",
          published: true,
          authorId: user.id,
          publishedAt: new Date("2026-05-03T00:00:00Z"),
        },
        {
          title: "Fourth Post",
          content: "This is the content of the fourth post.",
          published: false,
          authorId: admin.id,
        },
      ],
    });

    await tx.comment.createMany({
      data: [
        {
          content: "This is a comment on the first post.",
          authorId: user.id,
          articleId: articles[0].id,
        },
        {
          content: "This is another comment on the first post.",
          authorId: user.id,
          articleId: articles[0].id,
        },
        {
          content: "This is a comment on the second post.",
          authorId: user.id,
          articleId: articles[1].id,
        },
        {
          content: "This is a comment on the third post.",
          authorId: admin.id,
          articleId: articles[2].id,
        },
      ],
    });
  });

  console.log("Database seeded successfully.");
}

seed()
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
