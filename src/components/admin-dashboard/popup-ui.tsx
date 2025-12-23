import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import React from "react";
import { Button } from "../ui/button";

export type StudentRow = {
  displayName: string;
  userType?: string;
  sessionCount?: number;
  lastCall?: string;
  user_id?: string;
  email?: string;
};

type PopupUIProps = {
  rows?: StudentRow[];
  className?: string;
  filename?: string;
};

const fallbackRows: StudentRow[] = [
  {
    displayName: "John Doe",
    userType: "Free",
    sessionCount: 2,
    lastCall: "—",
    user_id: "uid_xxx",
  },
];

export default function PopupUI({ rows = fallbackRows, className, filename = "students.csv" }: PopupUIProps) {
  const [open, setOpen] = React.useState(false);
  const [isExporting, setIsExporting] = React.useState(false);

  const escapeCsv = (val: unknown) => {
    const s = val == null ? "" : String(val);
    if (/[",\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  };

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const header = ["Name", "User Type", "Sessions", "Last Call", "User ID", "Email"];
      const csv = [
        header.join(","),
        ...rows.map((r) =>
          [
            escapeCsv(r.displayName),
            escapeCsv(r.userType ?? ""),
            escapeCsv(r.sessionCount ?? ""),
            escapeCsv(r.lastCall ?? ""),
            escapeCsv(r.user_id ?? ""),
            escapeCsv(r.email ?? ""),
          ].join(",")
        ),
      ].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setOpen(false);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-white text-black hover:bg-white/90 rounded-full font-semibold" disabled={isExporting || rows.length === 0}>
          Export Data
        </Button>
      </DialogTrigger>
      <DialogContent
        className={cn(
          "max-w-2xl bg-black/80 text-white border-white/20 backdrop-blur-lg bg-[url('/dialog-bg.png')] bg-cover bg-center bg-no-repeat",
          "sm:rounded-2xl p-0 overflow-hidden",
          className
        )}
      >
        <div className="relative ">
          <div className="px-6 pt-6 pb-4 border-b border-white/10">
            <DialogHeader>
              <DialogTitle className="text-2xl text-center h-10">
                <p className="tracking-widest uppercase text-sm font-medium font-zendot">
                  Export Data
                </p>
              </DialogTitle>
            </DialogHeader>
          </div>

          <div className="px-6 py-5 grid gap-6">
            <section className="grid gap-1">
              <h3 className="text-sm font-semibold tracking-wide uppercase text-white/80 font-orbitron">
                CSV Preview
              </h3>
            </section>

            <section className="grid gap-3">
              <h3 className="text-sm font-semibold tracking-wide uppercase text-white/80">
                Preview
              </h3>

              <div className="rounded-md overflow-hidden">
                <Table className="border border-blue-500/20">
                  <TableHeader className="">
                    <TableRow className="bg-white/10">
                      <TableHead className="text-white/70 font-orbitron">Name</TableHead>
                      <TableHead className="text-white/70 font-orbitron">User Type</TableHead>
                      <TableHead className="text-white/70 font-orbitron">Sessions</TableHead>
                      <TableHead className="text-white/70 font-orbitron">Last Call</TableHead>
                      <TableHead className="text-white/70 font-orbitron">User ID</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((r, idx) => (
                      <TableRow key={idx} className="border border-blue-500/10">
                        <TableCell className="font-orbitron text-xs">{r.displayName}</TableCell>
                        <TableCell className="text-white/80 font-orbitron text-xs">{r.userType ?? ""}</TableCell>
                        <TableCell className="text-white/80 font-orbitron text-xs">{r.sessionCount ?? ""}</TableCell>
                        <TableCell className="text-white/80 font-orbitron text-xs">{r.lastCall ?? ""}</TableCell>
                        <TableCell className="text-white/80 font-orbitron text-xs">{r.user_id ?? ""}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </section>
          </div>

          <div className="px-10 pb-7 pt-4 flex items-center justify-between gap-3">
            <button type="button" className="btn-chamfer btn-theme-white" onClick={() => setOpen(false)}>
              <span className="btn-chamfer-inner text-white/90">Cancel</span>
            </button>
            <button type="button" className="btn-chamfer" onClick={handleExport} disabled={isExporting}>
              <span className="btn-chamfer-inner text-cyan-300">
                {isExporting ? "Exporting..." : "Export CSV"}
              </span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
