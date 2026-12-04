import { Link } from "react-router";
import { ROUTES } from "@/constants/routes.ts";

export function DashboardPage() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Articles</h1>
        <Link
          to={ROUTES.ARTICLE_NEW}
          className="font-semibold text-gold-700 underline-offset-4 hover:underline"
        >
          New article
        </Link>
      </div>
      <p className="text-ink-500">All articles, including drafts, will be listed here.</p>
    </section>
  );
}
