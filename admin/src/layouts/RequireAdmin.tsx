import { Navigate, Outlet } from "react-router";
import { Button, Spinner } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useLogout } from "@/hooks/useLogout.ts";
import { useMe } from "@/hooks/useMe.ts";

export function RequireAdmin() {
  const { data: user, isPending, isError, error } = useMe();
  const logout = useLogout();

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center text-gold-700">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError) {
    throw error;
  }

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (user.role !== "ADMIN") {
    return (
      <section className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 px-6">
        <h1 className="text-3xl font-bold">Admins only</h1>
        <p className="text-ink-500">
          You are logged in as {user.email}, which is not an admin account.
        </p>
        <Button variant="secondary" isLoading={logout.isPending} onClick={() => logout.mutate()}>
          Log out
        </Button>
      </section>
    );
  }

  return <Outlet />;
}
