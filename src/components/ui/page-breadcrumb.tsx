import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type PageBreadcrumbProps = {
  pageName: string;
  pageHref: string; // e.g. "/workflows/conversation-analysis"
  conversationId?: string | null; // when present, shows Session > id
  sessionLabel?: string; // default: "Session"
  className?: string;
  // Optional formatter for how the ID is displayed (default: replace underscores with spaces)
  formatId?: (id: string) => string;
};

export function PageBreadcrumb({
  pageName,
  pageHref,
  conversationId,
  sessionLabel = "Session",
  className,
  formatId,
}: PageBreadcrumbProps) {
  const idDisplay = conversationId
    ? (formatId ? formatId(conversationId) : conversationId.replace(/_/g, " "))
    : undefined;

  return (
    <div className={className}>
      <Breadcrumb>
        <BreadcrumbList className="flex items-center space-x-2">
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbLink href={pageHref}>{pageName}</BreadcrumbLink>
          </BreadcrumbItem>

          {conversationId && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink aria-disabled className="cursor-default text-gray-400">
                  {sessionLabel}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{idDisplay}</BreadcrumbPage>
              </BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}

export default PageBreadcrumb;
