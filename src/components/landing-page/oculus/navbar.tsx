import LanguageSwitcher from "@/components/language-switcher";
import { Button } from "@/components/ui/button";
//import { useAuthStore } from "@/lib/authStore";
import { useAuth } from "@/lib/useAuth";
import { ChevronRight, Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";

type NavbarProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

const Navbar = ({ theme, onToggleTheme }: NavbarProps) => {
  const { t } = useTranslation();
  const { user, initializing } = useAuth();
  //const role = useAuthStore((s) => s.role);
  const isDark = theme === "dark";
  // const dashboardHref =
  //   role === "admin" ? "/admin-dashboard" : "/student-dashboard";
  const showAuthButtons = !initializing && !user;
  const navigate = useNavigate();
  return (
    <header className="flex flex-col gap-6 border-b border-slate-100/70 py-8 transition-colors dark:border-slate-800/60 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <div className="">
            <img src="/test-logo.png" alt="" className="h-8 md:h-20" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white md:text-4xl">
            {t("app.brand")}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleTheme}
          className="md:hidden inline-flex justify-center items-center size-10 rounded-full border border-slate-200 bg-white text-slate-900 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          aria-label={
            isDark
              ? t("landing.themeToggle.lightLabel")
              : t("landing.themeToggle.darkLabel")
          }
          aria-pressed={isDark}
        >
          {isDark ? (
            <Sun className="h-4 w-4" aria-hidden />
          ) : (
            <Moon className="h-4 w-4" aria-hidden />
          )}
        </button>
      </div>
      {/* <nav className="order-last flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 sm:order-none">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleSmoothScroll(e, link.href)}
            className="transition hover:text-slate-900"
          >
            {link.label}
          </a>
        ))}
      </nav> */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleTheme}
          className="hidden size-10 md:inline-flex justify-center items-center rounded-full border border-slate-200 bg-white text-slate-900 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          aria-label={
            isDark
              ? t("landing.themeToggle.lightLabel")
              : t("landing.themeToggle.darkLabel")
          }
          aria-pressed={isDark}
        >
          {isDark ? (
            <Sun className="h-4 w-4" aria-hidden />
          ) : (
            <Moon className="h-4 w-4" aria-hidden />
          )}
        </button>
        <div className="rounded-full bg-black p-1 transition-colors dark:bg-white/10">
          <LanguageSwitcher className="border-none bg-white text-black transition-colors dark:bg-slate-900 dark:text-slate-100" />
        </div>
        {showAuthButtons ? (
          <>
            <Button
              asChild
              variant="ghost"
              className="text-slate-700 transition-colors hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
            >
              <Link to="/login">{t("app.login")}</Link>
            </Button>
            <Button
              asChild
              className="border border-transparent py-2 bg-black text-sm font-semibold transition-colors hover:text-pink-200 dark:border-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:text-slate-700"
            >
              <Link to="/signup" className="text-inherit">
                {t("app.signup")}
              </Link>
            </Button>
          </>
        ) : (
          !initializing && (
            // <Button
            //   asChild
            //   className="border border-transparent py-2 bg-black text-sm font-semibold transition-colors hover:text-pink-200 dark:border-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:text-slate-700"
            // >
            //   <Link to={dashboardHref} className="text-inherit">
            //     {t("app.goToDashboard", "Go to Dashboard")}
            //   </Link>
            // </Button>
            <Button
              variant="ghost"
              className="bg-white/10 border border-white/20  text-white"
              onClick={() => navigate("/student-dashboard")}
            >
              <ChevronRight />
              {t("app.goToDashboard", "Go to dashboard")}
            </Button>
          )
        )}
      </div>
    </header>
  );
};

export default Navbar;
