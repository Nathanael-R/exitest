import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";
import { AppSidebar } from "../components/app-sidebar";

export default function RootLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarTrigger />
      <SidebarInset>
        <main className="flex flex-1 bg-black/80 w-full bg-[url(/bg.png)] bg-cover bg-no-repeat bg-blend-overlay p-5">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}