import { NavLink, Outlet } from "react-router";
import { DEV_NAV_LINKS, NAV_LINKS } from "@/constants/navigation.ts";
import { ROUTES } from "@/constants/routes.ts";
import { useLogout } from "@/hooks/useLogout.ts";
import { useMe } from "@/hooks/useMe.ts";
import { cn } from "@/utils/cn.ts";

const links = import.meta.env.DEV ? [...NAV_LINKS, ...DEV_NAV_LINKS] : NAV_LINKS;

const navItemClasses =
  "px-2 py-2 text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-navy-500 uppercase transition-colors hover:text-navy-900 sm:px-3";

export function RootLayout() {
  const { data: user } = useMe();
  const logout = useLogout();

  return (
    <div className="min-h-screen sm:px-6 sm:py-12">
      <div className="mx-auto min-h-screen max-w-5xl bg-white shadow-[0_12px_40px_-16px_rgb(32_39_52/0.25)] sm:min-h-0 sm:rounded-sm">
        <header className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 px-5 pt-6 sm:px-12 sm:pt-10">
          <NavLink
            to={ROUTES.HOME}
            className="font-serif text-xl font-semibold whitespace-nowrap text-navy-900"
          >
            Blog Admin
          </NavLink>
          <nav className="-ml-2 flex flex-wrap items-center sm:ml-0">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === ROUTES.HOME}
                className={({ isActive }) => cn(navItemClasses, isActive && "text-navy-900")}
              >
                {link.label}
              </NavLink>
            ))}
            <span className="hidden px-3 text-sm whitespace-nowrap text-navy-400 md:inline">
              {user?.name}
            </span>
            <button
              type="button"
              className={cn(navItemClasses, "disabled:opacity-50")}
              disabled={logout.isPending}
              onClick={() => logout.mutate()}
            >
              Log out
            </button>
          </nav>
        </header>
        <main className="px-5 py-10 sm:px-12 sm:pb-14">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
