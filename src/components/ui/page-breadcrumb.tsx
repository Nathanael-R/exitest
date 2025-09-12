import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Home } from "lucide-react";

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
        <Breadcrumb>
            <BreadcrumbList className="flex items-center">
                <BreadcrumbItem>
                    <BreadcrumbLink href="/" className="hover:text-yellow-400"><Home size={17}/></BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />

                <BreadcrumbItem>
                    <BreadcrumbLink href={pageHref} className="hover:text-yellow-400">{pageName}</BreadcrumbLink>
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
                            <BreadcrumbPage className="text-white">{idDisplay}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </>
                )}
            </BreadcrumbList>
        </Breadcrumb>
    );
}

export default PageBreadcrumb;
