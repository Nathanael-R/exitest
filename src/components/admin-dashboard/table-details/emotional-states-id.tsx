import EmotionalStatesTable, {
  EmotionalStateRow,
  FilterConfig,
} from "./EmotionalStatesTable";
import React from "react";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import type { InfoTableColumn } from "@/components/ui/info-table";
import { Progress } from "@/components/ui/progress";
import StudentSummaryDialog from "@/components/admin-dashboard/student-summary-dialog";
import { useTranslation } from "react-i18next";

export default function EmotionalStatesId() {
  dayjs.extend(customParseFormat);
  const { t } = useTranslation();
  const [emotion, setEmotion] = React.useState<string>(t("admin.table.filters.all"));
  const [level, setLevel] = React.useState<string>(t("admin.table.filters.all"));
  const [range, setRange] = React.useState<string>(t("admin.filters.last30"));
  const rows: EmotionalStateRow[] = [
    {
      studentName: "Sophia Carter",
      studentEmail: "sophia.carter@email.com",
      dominantEmotion: "Confidence",
      frequency: 75,
      lastSession: "Jul 7, 2025 - 13:45",
    },
    {
      studentName: "Ethan Bennett",
      studentEmail: "ethan.bennett@email.com",
      dominantEmotion: "Distraction",
      frequency: 25,
      lastSession: "Jul 7, 2025 - 13:45",
    },
    {
      studentName: "Olivia Hayes",
      studentEmail: "olivia.hayes@email.com",
      dominantEmotion: "Motivated",
      frequency: 90,
      lastSession: "Jul 7, 2025 - 13:45",
    },
    {
      studentName: "Liam Foster",
      studentEmail: "liam.foster@email.com",
      dominantEmotion: "Overwhelmed",
      frequency: 50,
      lastSession: "Jul 7, 2025 - 13:45",
    },
    {
      studentName: "Ava Morgan",
      studentEmail: "ava.morgan@email.com",
      dominantEmotion: "Focused",
      frequency: 10,
      lastSession: "Jul 7, 2025 - 13:45",
    },
  ];

  const filters: FilterConfig[] = [
    {
      id: "type",
      label: t("admin.table.filters.emotion"),
      value: emotion,
      options: [
        t("admin.table.filters.all"),
        t("admin.metrics.confidence"),
        "Distraction",
        "Motivated",
        "Overwhelmed",
        "Focused",
      ],
      onChange: (v) => setEmotion(v),
    },
    {
      id: "level",
      label: t("admin.table.filters.level"),
      value: level,
      options: [
        t("admin.table.filters.all"),
        t("admin.table.filters.high"),
        t("admin.table.filters.medium"),
        t("admin.table.filters.low"),
      ],
      onChange: (v) => setLevel(v),
    },
    {
      id: "range",
      label: t("admin.table.filters.dateRange"),
      value: range,
  options: [t("admin.filters.last7"), t("admin.filters.last30"), t("admin.filters.last90")],
      onChange: (v) => setRange(v),
    },
  ];

  const parseDate = (s: string): dayjs.Dayjs | null => {
    if (!s) return null;
    const formats = [
      "MMM D, YYYY - HH:mm",
      "MMM D YYYY HH:mm",
      "MMM D, YYYY",
      "YYYY-MM-DDTHH:mm:ssZ",
    ];
    for (const f of formats) {
      const d = dayjs(s, f, true);
      if (d.isValid()) return d;
    }
    const nat = dayjs(s);
    return nat.isValid() ? nat : null;
  };

  const filteredRows = rows.filter((r) => {
    const emotionOk = !emotion || emotion === t("admin.table.filters.all") ? true : r.dominantEmotion === emotion;
    const levelOk = (() => {
  if (level === t("admin.table.filters.all")) return true;
      const val = r.frequency ?? 0;
      if (level === "High") return val >= 70;
      if (level === "Medium") return val >= 30 && val < 70;
      if (level === "Low") return val < 30;
      return true;
    })();
    const days = range === t("admin.filters.last7") ? 7 : range === t("admin.filters.last30") ? 30 : 90;
    const cutoff = dayjs().subtract(days, "day");
    const d = parseDate(r.lastSession);
    const rangeOk = d ? d.isAfter(cutoff) || d.isSame(cutoff) : false;
    return emotionOk && levelOk && rangeOk;
  });

  const columns: InfoTableColumn<EmotionalStateRow>[] = [
    { header: t("admin.table.studentName"), accessor: "studentName" },
    {
      header: t("admin.table.studentEmail"),
      accessor: "studentEmail",
      cellClassName: "max-w-24 truncate",
    },
    {
      header: t("admin.table.dominantEmotion"),
      accessor: "dominantEmotion",
      cellClassName: "max-w-24 truncate",
    },
    {
      header: t("admin.table.frequency"),
      accessor: "frequency",
      cellClassName: "max-w-24 truncate",
      render: (value) => (
        <div className="flex items-center md:mr-16">
          <div className="flex-1">
            <Progress
              value={Math.max(0, Math.min(100, Number(value) || 0))}
              className="bg-white/10 h-1"
            />
          </div>
          <div className="w-10 text-right">
            {Math.round(Number(value) || 0)}
          </div>
        </div>
      ),
    },
    {
      header: t("admin.table.lastSession"),
      accessor: "lastSession",
      cellClassName: "max-w-24 truncate",
    },
    {
      header: t("admin.table.viewStudent"),
      accessor: "studentName",
      className: "text-right max-w-12",
      cellClassName: "text-right max-w-10",
      render: (_, row) => (
        <StudentSummaryDialog name={row.studentName} />
      ),
    },
  ];

  return (
    <div className="p-4">
      <EmotionalStatesTable
        title={t("admin.emotionalStatesTableTitle")}
        rows={filteredRows}
        filters={filters}
        columns={columns}
      />
    </div>
  );
}
