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

export default function EmotionalStatesId() {
  dayjs.extend(customParseFormat);
  const [emotion, setEmotion] = React.useState<string>("All");
  const [level, setLevel] = React.useState<string>("All");
  const [range, setRange] = React.useState<string>("Last 30 days");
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
      label: "Emotion",
      value: emotion,
      options: [
        "All",
        "Confidence",
        "Distraction",
        "Motivated",
        "Overwhelmed",
        "Focused",
      ],
      onChange: (v) => setEmotion(v),
    },
    {
      id: "level",
      label: "Level",
      value: level,
      options: ["All", "High", "Medium", "Low"],
      onChange: (v) => setLevel(v),
    },
    {
      id: "range",
      label: "Date Range",
      value: range,
      options: ["Last 7 days", "Last 30 days", "Last 90 days"],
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
    const emotionOk =
      !emotion || emotion === "All" ? true : r.dominantEmotion === emotion;
    const levelOk = (() => {
      if (level === "All") return true;
      const val = r.frequency ?? 0;
      if (level === "High") return val >= 70;
      if (level === "Medium") return val >= 30 && val < 70;
      if (level === "Low") return val < 30;
      return true;
    })();
    const days =
      range === "Last 7 days" ? 7 : range === "Last 30 days" ? 30 : 90;
    const cutoff = dayjs().subtract(days, "day");
    const d = parseDate(r.lastSession);
    const rangeOk = d ? d.isAfter(cutoff) || d.isSame(cutoff) : false;
    return emotionOk && levelOk && rangeOk;
  });

  const columns: InfoTableColumn<EmotionalStateRow>[] = [
    { header: "Student Name", accessor: "studentName" },
    {
      header: "Student Email",
      accessor: "studentEmail",
      cellClassName: "max-w-24 truncate",
    },
    {
      header: "Dominant Emotion",
      accessor: "dominantEmotion",
      cellClassName: "max-w-24 truncate",
    },
    {
      header: "Frequency",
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
      header: "Last Session",
      accessor: "lastSession",
      cellClassName: "max-w-24 truncate",
    },
    {
      header: "View Student",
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
        title="Most Common Emotional States In Students"
        rows={filteredRows}
        filters={filters}
        columns={columns}
      />
    </div>
  );
}
