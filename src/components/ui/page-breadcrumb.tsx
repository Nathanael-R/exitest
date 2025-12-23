import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ChevronLeft, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LanguageSwitcher from "../language-switcher";
import { Button } from "./button";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();
  const idDisplay = conversationId
    ? formatId
      ? formatId(conversationId)
      : conversationId.replace(/_/g, " ")
    : undefined;

  const navigate = useNavigate();
  return (
    <div className="">
      <Breadcrumb>
        <BreadcrumbList className="flex items-center">
          <BreadcrumbItem>
            <BreadcrumbLink href="/" className="hover:text-yellow-400">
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
      <div className="flex items-center justify-between mt-5">
        <Button
          variant="outline"
          className="bg-transparent border-white/20  text-white"
          onClick={() => navigate("/student-dashboard")}
        >
          <ChevronLeft />
          {t("breadcrumb.backToDashboard", "Back to dashboard")}
        </Button>
        <LanguageSwitcher />
      </div>
    </div>
  );
}

export default PageBreadcrumb;
