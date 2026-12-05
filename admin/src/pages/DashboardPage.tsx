import { Link } from "react-router";
import { ArticleRow } from "@/components/ArticleRow.tsx";
import { Alert, Spinner } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useAdminArticles } from "@/hooks/useAdminArticles.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

export function DashboardPage() {
  const { data: articles, isPending, isError, error } = useAdminArticles();

  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Articles</h1>
        <Link
          to={ROUTES.ARTICLE_NEW}
          className="inline-flex h-10 items-center rounded-sm bg-gold-700 px-4 text-sm font-semibold text-parchment-50 hover:bg-gold-800"
        >
          New article
        </Link>
      </div>

      {isPending && <Spinner className="text-gold-700" label="Loading articles" />}

      {isError && <Alert variant="error">{getErrorMessage(error)}</Alert>}

      {articles?.length === 0 && (
        <p className="text-ink-500">No articles yet. Write your first one.</p>
      )}

      {articles && articles.length > 0 && (
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-parchment-300 text-sm text-ink-500">
              <th className="pb-2 font-medium">Title</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Updated</th>
              <th className="pb-2 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <ArticleRow key={article.id} article={article} />
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
