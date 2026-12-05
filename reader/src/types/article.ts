export type Author = {
  id: number;
  name: string;
};

export type Article = {
  id: number;
  title: string;
  content: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  authorId: number;
  author: Author;
};

export type Comment = {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
  articleId: number;
  authorId: number;
  author: Author;
};
