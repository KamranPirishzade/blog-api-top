import { NavLink, Outlet } from "react-router";
import { Button } from "@/components/ui";
import { GUEST_NAV_LINKS, NAV_LINKS } from "@/constants/navigation.ts";
import { ROUTES } from "@/constants/routes.ts";
import { useLogout } from "@/hooks/useLogout.ts";
import { useMe } from "@/hooks/useMe.ts";
import { cn } from "@/utils/cn.ts";

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      end={to === ROUTES.HOME}
      className={({ isActive }) =>
        cn(
          "rounded-sm px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-parchment-100",
          isActive && "bg-parchment-100 text-gold-700",
        )
      }
    >
      {label}
    </NavLink>
  );
}

export function RootLayout() {
  const { data: user, isPending } = useMe();
  const logout = useLogout();

  return (
    <div className="min-h-screen">
      <header className="border-b border-parchment-200">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
          <NavLink to={ROUTES.HOME} className="font-serif text-xl font-semibold text-ink-900">
            The Blog
          </NavLink>
          <nav className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavItem key={link.to} {...link} />
            ))}
            {!isPending &&
              !user &&
              GUEST_NAV_LINKS.map((link) => <NavItem key={link.to} {...link} />)}
            {user && (
              <>
                <span className="px-3 text-sm text-ink-500">{user.name}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  isLoading={logout.isPending}
                  onClick={() => logout.mutate()}
                >
                  Log out
                </Button>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}
