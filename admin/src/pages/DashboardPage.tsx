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
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold sm:text-3xl">Articles</h1>
        <Link
          to={ROUTES.ARTICLE_NEW}
          className="inline-flex h-10 items-center rounded-sm bg-mint-300 px-4 text-sm font-semibold whitespace-nowrap text-navy-900 hover:bg-mint-400"
        >
          New article
        </Link>
      </div>

      {isPending && <Spinner className="text-mint-700" label="Loading articles" />}

      {isError && <Alert variant="error">{getErrorMessage(error)}</Alert>}

      {articles?.length === 0 && (
        <p className="text-navy-500">No articles yet. Write your first one.</p>
      )}

      {articles && articles.length > 0 && (
        <table className="w-full text-left">
          <thead className="hidden sm:table-header-group">
            <tr className="border-b border-navy-100 text-xs font-semibold tracking-[0.14em] text-navy-500 uppercase">
              <th className="pb-3">Title</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Updated</th>
              <th className="pb-3 text-right">Actions</th>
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
