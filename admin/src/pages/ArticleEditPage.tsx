import { useNavigate, useParams } from "react-router";
import { ArticleForm } from "@/components/ArticleForm.tsx";
import { CommentModeration } from "@/components/CommentModeration.tsx";
import { Alert, Spinner } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useAdminArticle } from "@/hooks/useAdminArticle.ts";
import { useUpdateArticle } from "@/hooks/useUpdateArticle.ts";
import type { ArticleInput } from "@/schemas/article.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

export function ArticleEditPage() {
  const navigate = useNavigate();
  const { id = "" } = useParams();
  const article = useAdminArticle(id);
  const updateArticle = useUpdateArticle(id);

  async function handleSubmit(input: ArticleInput) {
    await updateArticle.mutateAsync(input);
    navigate(ROUTES.HOME);
  }

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Edit article</h1>

      {article.isPending && <Spinner className="text-gold-700" label="Loading article" />}

      {article.isError && <Alert variant="error">{getErrorMessage(article.error)}</Alert>}

      {article.data && (
        <ArticleForm
          initialValues={{
            title: article.data.title,
            content: article.data.content,
            published: article.data.published,
          }}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
        />
      )}

      {article.data?.published && <CommentModeration articleId={id} />}
    </section>
  );
}
