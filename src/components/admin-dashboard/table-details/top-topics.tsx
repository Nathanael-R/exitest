import React from "react";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import EmotionalStatesTable from "./EmotionalStatesTable";
import type { InfoTableColumn } from "@/components/ui/info-table";
import { Progress } from "@/components/ui/progress";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

type TopicRow = {
  topic: string;
  frequencyText: string; // e.g., "102 conversations"
  percentStudents: number; // 0-100
  relatedEmotion: string;
  lastDetected: string; // formatted
  onView?: () => void;
};

const rows: TopicRow[] = [
  {
    topic: "Sales Closings",
    frequencyText: "102 conversations",
    percentStudents: 75,
    relatedEmotion: "Confidence",
    lastDetected: "Jul 7, 2025 - 13:45",
  },
  {
    topic: "Finance Marketing",
    frequencyText: "10 conversations",
    percentStudents: 25,
    relatedEmotion: "Distraction",
    lastDetected: "Jul 7, 2025 - 13:45",
  },
  {
    topic: "Focus Habits",
    frequencyText: "2 conversations",
    percentStudents: 90,
    relatedEmotion: "Motivated",
    lastDetected: "Jul 7, 2025 - 13:45",
  },
  {
    topic: "Negotiation Lecture",
    frequencyText: "213 conversations",
    percentStudents: 50,
    relatedEmotion: "Overwhelmed",
    lastDetected: "Jul 7, 2025 - 13:45",
  },
  {
    topic: "Focus Habits",
    frequencyText: "32 conversations",
    percentStudents: 10,
    relatedEmotion: "Focused",
    lastDetected: "Jul 7, 2025 - 13:45",
  },
];

export default function TopTopicsTable() {
  dayjs.extend(customParseFormat);
  const { t } = useTranslation();
  const [range, setRange] = React.useState<string>(t("admin.filters.last90"));
  const columns: InfoTableColumn<TopicRow>[] = [
    { header: t("admin.table.topic"), accessor: "topic" },
    { header: t("admin.table.frequency"), accessor: "frequencyText" },
    {
      header: t("admin.table.percentStudents"),
      accessor: "percentStudents",
      render: (value) => (
        <div className="flex items-center md:mr-16">
          <div className="flex-1">
            <Progress value={Math.max(0, Math.min(100, Number(value) || 0))} className="bg-white/10 h-1" />
          </div>
          <div className="w-10 text-right">{Math.round(Number(value) || 0)}</div>
        </div>
      ),
    },
    { header: t("admin.table.relatedEmotion"), accessor: "relatedEmotion" },
    { header: t("admin.table.lastDetected"), accessor: "lastDetected" },
    {
      header: t("admin.table.viewStudent"),
      accessor: "topic",
      className: "text-right max-w-10",
      cellClassName: "text-right max-w-10",
      render: (_, row) => (
        <button
          type="button"
          aria-label={`View ${row.topic}`}
          onClick={row.onView}
          className=""
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      ),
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

  const filters = [
    {
      id: "range",
      label: t("admin.table.filters.dateRange"),
      value: range,
      options: [t("admin.filters.last7"), t("admin.filters.last30"), t("admin.filters.last90")],
      onChange: (v: string) => setRange(v),
    },
  ];

  const filteredRows = React.useMemo(() => {
    const days = range === t("admin.filters.last7") ? 7 : range === t("admin.filters.last30") ? 30 : 90;
    const cutoff = dayjs().subtract(days, "day");
    return rows.filter((r) => {
      const d = parseDate(r.lastDetected);
      if (!d) return false;
      return d.isAfter(cutoff) || d.isSame(cutoff);
    });
  }, [range, t]);

  return (
    <div className="w-full">
      <EmotionalStatesTable<TopicRow>
        title={t("admin.topicsDiscussed")}
        rows={filteredRows}
        columns={columns}
        filters={filters}
      />
    </div>
  );
}
