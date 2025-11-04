
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from "@/components/ui/sidebar";
import { type LucideIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

type NavMainProps = {
  items: Array<{
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: Array<{
      title: string;
      url: string;
    }>;
  }>;
};

export function NavMain({ items }: NavMainProps) {
  const location = useLocation();
  const { isMobile, setOpenMobile } = useSidebar();
  const pathname = location.pathname;
  const matchPath = (itemUrl: string, path: string) => {
    if (!itemUrl) return false;
    if (itemUrl === "/") return path === "/";
    if (path === itemUrl) return true;
    // match prefix only if followed by a slash to avoid '/workflows' matching '/workflows-other'
    return path.startsWith(itemUrl + "/");
  };

  const navItems = items.map((item) => ({
    ...item,
    isActive: matchPath(item.url, pathname),
  }));
  return (
    <SidebarGroup>
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              asChild
              tooltip={item.title}
              onClick={() => {
                if (isMobile) {
                  setOpenMobile(false);
                }
              }}
            >
              <Link
                to={item.url}
                aria-current={item.isActive ? "page" : undefined}
                className={`flex w-full items-center space-x-2 rounded-md py-6 px-3 hover:bg-brand-primary hover:text-accent-foreground ${item.isActive ? "bg-brand-primary text-white border border-brand-border" : ""
                  }`}
              >
                {item.icon && <item.icon className="h-4 w-4" />}
                <span className="font-bold">{item.title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}