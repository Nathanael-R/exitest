import React from "react";
import EmotionalStatesTable from "./EmotionalStatesTable";
import type { InfoTableColumn } from "@/components/ui/info-table";
import { Progress } from "@/components/ui/progress";
// removed ArrowRight; action now uses dialog trigger
import StudentSummaryDialog from "@/components/admin-dashboard/student-summary-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type StudentRow = {
  studentName: string;
  studentEmail: string;
  studentLevel: string;
  levelProgress: number;
  dateJoined: string;
  lastSession: string;
  onView?: () => void;
};

const rows: StudentRow[] = [
  {
    studentName: "Sophia Carter",
    studentEmail: "sophia.carter@email.com",
    studentLevel: "Beginner",
    levelProgress: 75,
    dateJoined: "Jul 7, 2025 - 13:45",
    lastSession: "Jul 7, 2025 - 13:45",
  },
  {
    studentName: "Ethan Bennett",
    studentEmail: "ethan.bennett@email.com",
    studentLevel: "Pro",
    levelProgress: 25,
    dateJoined: "Jul 7, 2025 - 13:45",
    lastSession: "Jul 7, 2025 - 13:45",
  },
  {
    studentName: "Olivia Hayes",
    studentEmail: "olivia.hayes@email.com",
    studentLevel: "Advanced",
    levelProgress: 90,
    dateJoined: "Jul 7, 2025 - 13:45",
    lastSession: "Jul 7, 2025 - 13:45",
  },
  {
    studentName: "Liam Foster",
    studentEmail: "liam.foster@email.com",
    studentLevel: "Beginner",
    levelProgress: 50,
    dateJoined: "Jul 7, 2025 - 13:45",
    lastSession: "Jul 7, 2025 - 13:45",
  },
  {
    studentName: "Ava Morgan",
    studentEmail: "ava.morgan@email.com",
    studentLevel: "Advanced",
    levelProgress: 10,
    dateJoined: "Jul 7, 2025 - 13:45",
    lastSession: "Jul 7, 2025 - 13:45",
  },
];

const columns: InfoTableColumn<StudentRow>[] = [
  {
    header: "Student Name",
    accessor: "studentName",
    cellClassName: "font-medium",
  },
  {
    header: "Student Email",
    accessor: "studentEmail",
    cellClassName: "text-white/80",
  },
  { header: "Student Level", accessor: "studentLevel" },
  {
    header: "Level Progress",
    accessor: "levelProgress",
    cellClassName: "",
    render: (value) => (
      <div className="flex items-center mr-16">
        <div className="flex-1">
          <Progress
            value={Math.max(0, Math.min(100, Number(value) || 0))}
            className="bg-white/10 h-1"
          />
        </div>
        <div className="w-10 text-right">{Math.round(Number(value) || 0)}</div>
      </div>
    ),
  },
  { header: "Date Joined", accessor: "dateJoined" },
  { header: "Last Session", accessor: "lastSession" },
  {
    header: "View Student",
    accessor: "studentName",
    className: "text-right max-w-12",
    cellClassName: "text-right max-w-10",
    render: (_, row) => <StudentSummaryDialog name={row.studentName} />,
  },
];

export default function StudentsByLevelTable() {
  const [level, setLevel] = React.useState("Beginner");
  const toolbar = (
    <div>
      <Select value={level} onValueChange={setLevel}>
        <SelectTrigger className="h-9 w-auto rounded-full text-white border-white px-3">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {["Beginner", "Pro", "Advanced"].map((opt) => (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  const filteredRows = rows.filter((r) =>
    level ? r.studentLevel === level : true
  );

  return (
    <div className="w-full">
      <EmotionalStatesTable<StudentRow>
        title={undefined}
        toolbar={toolbar}
        rows={filteredRows}
        columns={columns}
      />
    </div>
  );
}
