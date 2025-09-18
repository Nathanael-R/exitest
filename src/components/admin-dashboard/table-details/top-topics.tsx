import React from "react";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import EmotionalStatesTable from "./EmotionalStatesTable";
import type { InfoTableColumn } from "@/components/ui/info-table";
import { Progress } from "@/components/ui/progress";
import { ArrowRight } from "lucide-react";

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

const columns: InfoTableColumn<TopicRow>[] = [
  { header: "Topic", accessor: "topic" },
  { header: "Frequency", accessor: "frequencyText" },
  {
    header: "% Students",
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
  { header: "Related Emotion", accessor: "relatedEmotion" },
  { header: "Last Detected", accessor: "lastDetected" },
  {
    header: "View Student",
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

export default function TopTopicsTable() {
  dayjs.extend(customParseFormat);
  const [range, setRange] = React.useState<string>("Last 90 days");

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
      label: "Date Range",
      value: range,
      options: ["Last 7 days", "Last 30 days", "Last 90 days"],
      onChange: (v: string) => setRange(v),
    },
  ];

  const filteredRows = React.useMemo(() => {
    const days = range === "Last 7 days" ? 7 : range === "Last 30 days" ? 30 : 90;
    const cutoff = dayjs().subtract(days, "day");
    return rows.filter((r) => {
      const d = parseDate(r.lastDetected);
      if (!d) return false;
      return d.isAfter(cutoff) || d.isSame(cutoff);
    });
  }, [range]);

  return (
    <div className="w-full">
      <EmotionalStatesTable<TopicRow>
        title="Top Topics Discussed"
        rows={filteredRows}
        columns={columns}
        filters={filters}
      />
    </div>
  );
}
