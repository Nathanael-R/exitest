import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { sidebarData } from "@/components/app-sidebar-data";
import { Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function MobileWorkflowsNav() {
  const { t } = useTranslation();
  const location = useLocation();

  const items = sidebarData.navMain.map((it) => ({
    ...it,
    title: t(it.title),
    isActive:
      it.url === "/"
        ? location.pathname === "/"
        : location.pathname === it.url || location.pathname.startsWith(it.url + "/"),
  }));

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="size-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20"
          aria-label="Open navigation"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="bg-black/90 text-white border-white/20 backdrop-blur-md">
        <SheetHeader>
          <SheetTitle className="font-orbitron tracking-wider">{t("app.brand")}</SheetTitle>
        </SheetHeader>
        <nav className="mt-4 grid gap-2 p-2">
          {items.map((item) => (
            <SheetClose asChild key={item.url}>
              <Link
                to={item.url}
                aria-current={item.isActive ? "page" : undefined}
                className={`flex items-center gap-2 rounded-md py-3 px-3 w-full hover:bg-white/10 border border-transparent ${item.isActive ? "bg-white/15 border-white/20" : ""}`}
              >
                {item.icon && <item.icon className="h-4 w-4" />}
                <span className="font-medium">{item.title}</span>
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
