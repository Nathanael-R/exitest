import { Outlet } from "react-router-dom";
import { AppSidebar } from "./app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function RootLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-zinc-950 text-white relative">
        <AppSidebar />
        <main className="flex-1 min-h-screen bg-zinc-950 transition-all duration-300 ease-in-out">
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
}