import { useMemo } from "react";
import { InfoTable, InfoTableColumn } from "@/components/ui/info-table";
import { useTranslation } from "react-i18next";

export interface ObjectionAnalysisData {
  _id?: string;
  agreementType?: string;
  confidence?: string;
  reason?: string;
  followUpAction?: string;
  conversationId?: string;
  output?: unknown;
}

interface ObjectionAnalysisProps {
  data: ObjectionAnalysisData[];
  loading: boolean;
  etm?: boolean;
  error: string | null;
}

interface Row extends Record<string, unknown> {
  id: string;
  agreementType: string;
  confidencePercent: number; // 0-100
  reason: string;
  followUpAction: string;
}

export function ObjectionAnalysis({
  data,
  loading,
  error,
  etm,
}: ObjectionAnalysisProps) {
  const { t } = useTranslation();

  const rows: Row[] = useMemo(() => {
    if (!data) return [];

    const collect: ObjectionAnalysisData[] = [];
    const tryPush = (item: unknown) => {
      if (item && typeof item === "object") {
        const obj = item as ObjectionAnalysisData;
        if (obj.agreementType || obj.reason || obj.followUpAction) {
          collect.push(obj);
        }
      }
    };

    let treatedAsPlainArray = true;
    for (const entry of data) {
      if (entry && typeof entry === "object" && Array.isArray(entry.output)) {
        treatedAsPlainArray = false;
        (entry.output as unknown[]).forEach(tryPush);
      }
    }
    if (treatedAsPlainArray) {
      data.forEach(tryPush);
    }

    return collect.map((item, idx) => {
      const rawConf = item.confidence ?? "";
      let num = parseFloat(String(rawConf).replace(/%/g, ""));
      if (!isFinite(num)) num = 0;
      if (num <= 1) {
        num = Math.round(num * 100);
      } else {
        num = Math.round(num);
      }
      return {
        id: item._id || String(idx),
        agreementType: item.agreementType || "",
        confidencePercent: num,
        reason: item.reason || "",
        followUpAction: item.followUpAction || "",
      } as Row;
    });
  }, [data]);

  const columns: InfoTableColumn<Row>[] = useMemo(
    () => [
      {
        header: t("workflows.sales.sections.4.3.table.headers.agreementType"),
        accessor: "agreementType",
      },
      {
        header: t(
          "workflows.sales.sections.4.3.table.headers.confidencePercent"
        ),
        accessor: "confidencePercent",
        render: (v) => <span className="text-gray-300">{String(v)}%</span>,
      },
      {
        header: t("workflows.sales.sections.4.3.table.headers.reason"),
        accessor: "reason",
        cellClassName: "max-w-xs",
      },
      {
        header: t("workflows.sales.sections.4.3.table.headers.followUpAction"),
        accessor: "followUpAction",
      },
    ],
    [t]
  );

  if (loading) {
    return (
      <div className="rounded-lg p-6">
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg p-6">
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
          {error}
        </div>
      </div>
    );
  }

  if (!rows.length) {
    return (
      <div className="rounded-lg p-6">
        <div className="text-gray-400">
          No objection analysis data available
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg w-full">
      {!etm ? (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-white mb-2">
            4.3 - {t("workflows.sales.sections.4.3.title")}
          </h2>
          <p className="text-gray-400 text-sm">
            {t("workflows.sales.sections.4.3.desc")}
          </p>
        </div>
      ) : null}
      <InfoTable<Row>
        columns={columns}
        data={rows}
        rowKey={(r) => r.id}
        className="bg-white/5 border-white/10"
      />
    </div>
  );
}
