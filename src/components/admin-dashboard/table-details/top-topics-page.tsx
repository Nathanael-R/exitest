import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import TopTopicsTable from "./top-topics";

export default function TopTopicsPage() {
  const navigate = useNavigate();
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat ">
      <div className="mx-auto size-full border border-white/30 rounded-4xl p-5 md:py-10 space-y-5">
        <div className="flex items-center justify-between px-2">
          <p className="font-semibold tracking-wider font-zendot text-center text-xl">
            EXIDEUS
          </p>
          <div className="flex gap-3">
            <Button
              className=" border-white"
              onClick={() => navigate("/extended-avatar")}
            >
              Test Avatar
            </Button>
            <Button
              className="bg-white/10 border-white/20"
              onClick={() => navigate("/admin-dashboard/workflows")}
            >
              View Sessions
            </Button>
            <Button
              className="bg-white/10 border-white/20"
              onClick={() => navigate("/admin-dashboard/all-students")}
            >
              View Students
            </Button>
          </div>
        </div>
        <Breadcrumb className="px-2">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/admin-dashboard">
                <Home size={18} />
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/admin-dashboard/top-topics">
                Dashboard
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-white">
                Top Topics Discussed
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <TopTopicsTable />
      </div>
    </div>
  );
}
