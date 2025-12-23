import GenericSectionsModal, {
  SectionItem,
} from "@/components/ui/generic-sections-modal";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/authStore";
import { getUserRoleCached } from "@/lib/authRole";
import { useTranslation } from "react-i18next";

interface SaleObjectionSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  saleId: string | null; // Now accepts the session ID
}

export function SaleObjectionSelectionModal({
  isOpen,
  onClose,
  saleId,
}: SaleObjectionSelectionModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "4.1",
    "4.3",
    "4.4",
  ]); // Default selected as per screenshot
  const navigate = useNavigate();
  const { t } = useTranslation();
  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    );
  };
  const sectionsData: SectionItem[] = [
    {
      id: "4.1",
      title: t("admin.xtm.selection.sections.4.1.title"),
      description: t("admin.xtm.selection.sections.4.1.description"),
    },
    {
      id: "4.3",
      title: t("admin.xtm.selection.sections.4.3.title"),
      description: t("admin.xtm.selection.sections.4.3.description"),
    },
    {
      id: "4.4",
      title: t("admin.xtm.selection.sections.4.4.title"),
      description: t("admin.xtm.selection.sections.4.4.description"),
    },
  ];

  const role = useAuthStore((s) => s.role);

  const handleViewSelected = async () => {
    if (!saleId) {
      console.warn("No session ID provided to the modal for navigation.");
      return;
    }
    const r = role ?? (await getUserRoleCached());
    const sectionsQuery = selectedSections.join(",");
    if (r === "admin") {
      navigate(
        `/admin-dashboard/workflows/sales-objections/session/${saleId}?sections=${sectionsQuery}`
      );
    } else {
      navigate(
        `/student-dashboard/workflows/sales-objections/session/${saleId}?sections=${sectionsQuery}`
      );
    }
    onClose();
  };

  return (
    <GenericSectionsModal
      open={isOpen}
      onOpenChange={onClose}
      sections={sectionsData}
      selected={selectedSections}
      onToggle={handleCheckboxChange}
      onCancel={onClose}
      onConfirm={handleViewSelected}
      confirmDisabled={selectedSections.length === 0}
      confirmLabel={t(
        "admin.xtm.selection.confirmLabel",
        `View Selected Sections(${selectedSections.length})`,
        { count: selectedSections.length }
      )}
      title={t("admin.xtm.sales.title", "Ventas y Manejo de Objeciones")}
      subtitle={t("admin.xtm.sales.subtitle", "Seleccione secciones para mostrar. Puede agregar más después")}
      dialogClassName="sm:max-w-[900px]"
    />
  );
}
