import { Toaster } from "@/components/ui/sonner";
import { Outlet } from "react-router-dom";

export default function RootLayout() {
  return (
    <main className="flex flex-1 bg-black/70 w-full bg-[url(/bg.png)] bg-cover bg-no-repeat bg-blend-overlay p-5 min-h-screen">
      <Outlet />
      <Toaster />
    </main>
  );
}
