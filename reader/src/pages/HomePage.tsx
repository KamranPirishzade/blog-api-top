import { generatePath, Link } from "react-router";
import { ArticleMeta } from "@/components/ArticleMeta.tsx";
import { Alert, Spinner } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useArticles } from "@/hooks/useArticles.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";
import { toPlainText } from "@/utils/toPlainText.ts";

export function HomePage() {
  const { data: articles, isPending, isError, error } = useArticles();

  return (
    <section className="flex flex-col gap-6">
      <h1 className="sr-only">Articles</h1>

      {isPending && <Spinner className="text-mint-700" label="Loading articles" />}

      {isError && <Alert variant="error">{getErrorMessage(error)}</Alert>}

      {articles?.length === 0 && <p className="text-navy-500">No articles yet.</p>}

      {articles && articles.length > 0 && (
        <ul className="divide-y divide-navy-100">
          {articles.map((article) => {
            const articlePath = generatePath(ROUTES.ARTICLE, {
              id: String(article.id),
            });

            return (
              <li key={article.id} className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0">
                <ArticleMeta article={article} />
                <h2 className="text-2xl leading-snug font-semibold text-navy-900 sm:text-3xl">
                  <Link to={articlePath} className="transition-colors hover:text-mint-700">
                    {article.title}
                  </Link>
                </h2>
                <p className="line-clamp-3 leading-relaxed text-navy-500">
                  {toPlainText(article.content)}
                </p>
                <Link
                  to={articlePath}
                  className="mt-2 inline-flex h-10 w-fit items-center border border-navy-200 px-5 text-xs font-semibold tracking-[0.14em] text-navy-900 uppercase transition-colors hover:border-mint-400 hover:bg-mint-50"
                >
                  Continue reading
                  <span className="sr-only">: {article.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
