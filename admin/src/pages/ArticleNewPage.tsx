import { useNavigate } from "react-router";
import { ArticleForm } from "@/components/ArticleForm.tsx";
import { ROUTES } from "@/constants/routes.ts";
import { useCreateArticle } from "@/hooks/useCreateArticle.ts";
import type { ArticleInput } from "@/schemas/article.ts";

export function ArticleNewPage() {
  const navigate = useNavigate();
  const createArticle = useCreateArticle();

  async function handleSubmit(input: ArticleInput) {
    await createArticle.mutateAsync(input);
    navigate(ROUTES.HOME);
  }

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">New article</h1>
      <ArticleForm submitLabel="Create article" onSubmit={handleSubmit} />
    </section>
  );
}
