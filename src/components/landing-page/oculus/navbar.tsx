import LanguageSwitcher from "@/components/language-switcher";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
//import { useAuthStore } from "@/lib/authStore";
import { useAuth } from "@/lib/useAuth";
import { ChevronRight, Menu, Moon, Sun } from "lucide-react";
import { useState } from "react";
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
  const [isOpen, setIsOpen] = useState(false);

  const AuthButtons = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {showAuthButtons ? (
        <div
          className={mobile ? "flex flex-col gap-4" : "flex items-center gap-3"}
        >
          <Button
            asChild
            variant="ghost"
            className="text-slate-700 transition-colors hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
            onClick={() => mobile && setIsOpen(false)}
          >
            <Link to="/login">{t("app.login")}</Link>
          </Button>
          <Button
            asChild
            className="border border-transparent py-2 bg-black text-sm font-semibold transition-colors hover:text-pink-200 dark:border-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:text-slate-700"
            onClick={() => mobile && setIsOpen(false)}
          >
            <Link to="/signup" className="text-inherit">
              {t("app.signup")}
            </Link>
          </Button>
        </div>
      ) : (
        !initializing && (
          <Button
            variant="ghost"
            className={`bg-white/10 border border-white/20 text-white ${
              mobile ? "w-full justify-start" : ""
            }`}
            onClick={() => {
              navigate("/student-dashboard");
              if (mobile) setIsOpen(false);
            }}
          >
            <ChevronRight className="mr-2 h-4 w-4" />
            {t("app.goToDashboard", "Go to dashboard")}
          </Button>
        )
      )}
    </>
  );

  const ThemeToggle = ({ mobile = false }: { mobile?: boolean }) => (
    <button
      type="button"
      onClick={onToggleTheme}
      className={`inline-flex justify-center items-center size-10 rounded-full border border-slate-200 bg-white text-slate-900 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 ${
        mobile ? "" : "hidden md:inline-flex"
      }`}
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
  );

  return (
    <header className="flex items-center justify-between py-4 transition-colors">
      {/* Left: Brand */}
      <div className="flex items-center gap-1">
        <div className="">
          <img src="/test-logo.png" alt="" className="h-8 md:h-20" />
        </div>
        <span className="text-xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white md:text-4xl">
          {t("app.brand")}
        </span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Desktop: Theme Toggle */}
        <ThemeToggle />

        {/* Always Visible: Language Switcher */}
        <div className="rounded-full bg-black p-1 transition-colors dark:bg-white/10">
          <LanguageSwitcher className="border-none bg-white text-black transition-colors dark:bg-slate-900 dark:text-slate-100" />
        </div>

        {/* Desktop: Auth Buttons */}
        <div className="hidden md:block">
          <AuthButtons />
        </div>

        {/* Mobile: Hamburger Menu */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-900 dark:text-white"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className={`w-[300px] sm:w-[400px] border-l border-slate-200 dark:border-slate-800 transition-colors duration-300 ${
                isDark
                  ? "dark bg-slate-950 text-white"
                  : "bg-white text-slate-900"
              }`}
            >
              <SheetHeader>
                <SheetTitle className="text-left text-slate-900 dark:text-white">
                  Onioko
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 mt-6 px-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    {isDark ? "Dark Mode" : "Light Mode"}
                  </span>
                  <ThemeToggle mobile />
                </div>
                <div className="h-px bg-slate-200 dark:bg-slate-800" />
                <AuthButtons mobile />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
