import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Home } from "lucide-react";
import { Button } from "./button";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/authStore";

type PageBreadcrumbProps = {
  pageName: string;
  pageHref: string;
  conversationId?: string | null;
  sessionLabel?: string;
  className?: string;
  formatId?: (id: string) => string;
};

export function PageBreadcrumb({
  pageName,
  pageHref,
  conversationId,
  sessionLabel = "Session",
  formatId,
}: PageBreadcrumbProps) {
  const idDisplay = conversationId
    ? formatId
      ? formatId(conversationId)
      : conversationId.replace(/_/g, " ")
    : undefined;
  const navigate = useNavigate();
  const role = useAuthStore((s) => s.role);
  const dashboardPath = role === "admin" ? "/admin-dashboard" : "/student-dashboard";
  return (
    <div className="">
      <Breadcrumb>
        <BreadcrumbList className="flex items-center">
          <BreadcrumbItem>
            <BreadcrumbLink href={dashboardPath} className="hover:text-yellow-400">
              <Home size={17} />
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbLink href={pageHref} className="hover:text-yellow-400">
              {pageName}
            </BreadcrumbLink>
          </BreadcrumbItem>

          {conversationId && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink className="hover:text-yellow-400" aria-disabled>
                  {sessionLabel}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-white">
                  {idDisplay}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>
      <Button className="mt-2 bg-white text-black" onClick={() => navigate(dashboardPath)}>
        Back to Dashboard
      </Button>
    </div>
  );
}

export default PageBreadcrumb;
