import { generatePath, Link } from "react-router";
import { Alert, Card, Spinner } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useArticles } from "@/hooks/useArticles.ts";
import { formatDate } from "@/utils/formatDate.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";
import { toPlainText } from "@/utils/toPlainText.ts";

export function HomePage() {
  const { data: articles, isPending, isError, error } = useArticles();

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Articles</h1>

      {isPending && <Spinner className="text-gold-700" label="Loading articles" />}

      {isError && <Alert variant="error">{getErrorMessage(error)}</Alert>}

      {articles?.length === 0 && <p className="text-ink-500">No articles yet.</p>}

      {articles && articles.length > 0 && (
        <ul className="flex flex-col gap-4">
          {articles.map((article) => (
            <li key={article.id}>
              <Card className="flex flex-col gap-2">
                <h2 className="text-xl font-semibold">
                  <Link
                    to={generatePath(ROUTES.ARTICLE, { id: String(article.id) })}
                    className="hover:text-gold-700"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="text-sm text-ink-500">
                  {article.author.name} ·{" "}
                  {formatDate(article.publishedAt ?? article.createdAt)}
                </p>
                <p className="line-clamp-3 text-ink-700">{toPlainText(article.content)}</p>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
