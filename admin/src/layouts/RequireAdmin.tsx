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
      <div className="flex min-h-screen items-center justify-center text-mint-700">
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
      <div className="flex min-h-screen sm:px-6">
        <section className="mx-auto my-auto flex w-full max-w-md flex-col gap-4 bg-white px-6 py-10 shadow-[0_12px_40px_-16px_rgb(32_39_52/0.25)] sm:rounded-sm sm:px-10">
          <h1 className="text-3xl font-bold">Admins only</h1>
          <p className="text-navy-500">
            You are logged in as {user.email}, which is not an admin account.
          </p>
          <Button variant="secondary" isLoading={logout.isPending} onClick={() => logout.mutate()}>
            Log out
          </Button>
        </section>
      </div>
    );
  }

  return <Outlet />;
}
