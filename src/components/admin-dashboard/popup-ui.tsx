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
import { Progress } from "../ui/progress";
import { Switch } from "../ui/switch";
import { Button } from "../ui/button";

export type ExportFormat = "pdf" | "csv";
export type ExportRow = {
  name: string;
  email: string;
  progress: number; // 0..100
};

type PopupUIProps = {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
  rows?: ExportRow[];
  defaultFormat?: ExportFormat;
  onExport?: (format: ExportFormat, rows: ExportRow[]) => void | Promise<void>;
  className?: string;
};

const fallbackRows: ExportRow[] = [
  { name: "Sophia Carter", email: "sophia.carter@email.com", progress: 75 },
  { name: "Ethan Bennett", email: "ethan.bennett@email.com", progress: 25 },
  { name: "Liam Foster", email: "liam.foster@email.com", progress: 50 },
];

export default function PopupUI({
  rows = fallbackRows,
  //defaultFormat = "pdf",
  //onExport,
  className,
}: PopupUIProps) {
  //const [isExporting, setIsExporting] = React.useState(false);

  //   const handleExport = async () => {
  //     try {
  //       setIsExporting(true);
  //       if (onExport) {
  //         await onExport(format, rows);
  //       } else if (format === "csv") {
  //         // Minimal CSV download fallback
  //         const header = ["Member Name", "Member Email", "Member Progress"];
  //         const csv = [
  //           header.join(","),
  //           ...rows.map((r) => [r.name, r.email, r.progress].join(",")),
  //         ].join("\n");
  //         const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  //         const url = URL.createObjectURL(blob);
  //         const a = document.createElement("a");
  //         a.href = url;
  //         a.download = "export.csv";
  //         document.body.appendChild(a);
  //         a.click();
  //         a.remove();
  //         URL.revokeObjectURL(url);
  //       } else {
  //         // Simple print-to-PDF hint: opens print dialog for now
  //         window.print();
  //       }
  //       onOpenChange?.(false);
  //     } finally {
  //       setIsExporting(false);
  //     }
  //   };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-white text-black hover:bg-white/90 rounded-full font-semibold">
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
            <section className="grid gap-3">
              <h3 className="text-sm font-semibold tracking-wide uppercase text-white/80 font-orbitron">
                Export Format
              </h3>

              <div className="flex items-center gap-3">
                <Switch id="export" className="rounded-sm " />
                <label
                  htmlFor="export"
                  className="text-white/80 font-orbitron text-sm"
                >
                  Export as CSV
                </label>
              </div>
            </section>

            <section className="grid gap-3">
              <h3 className="text-sm font-semibold tracking-wide uppercase text-white/80">
                Preview
              </h3>

              <div className="rounded-md overflow-hidden">
                <Table className="border border-blue-500/20">
                  <TableHeader className="">
                    <TableRow className="bg-white/10">
                      <TableHead className="text-white/70 font-orbitron">
                        Member Name
                      </TableHead>
                      <TableHead className="text-white/70 font-orbitron">
                        Member Email
                      </TableHead>
                      <TableHead className="text-white/70 font-orbitron">
                        Member Progress
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((r, idx) => (
                      <TableRow key={idx} className="border border-blue-500/10">
                        <TableCell className="font-orbitron text-xs">
                          {r.name}
                        </TableCell>
                        <TableCell className="text-white/80 font-orbitron text-xs">
                          {r.email}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-4">
                            <div className="flex-1">
                              <Progress
                                value={Math.max(0, Math.min(100, r.progress))}
                                className="h-1"
                              />
                            </div>
                            <p className="w-10 text-right tabular-nums text-white/80 font-orbitron">
                              {Math.round(r.progress)}
                            </p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </section>
          </div>

          <div className="px-10 pb-7 pt-4 flex items-center justify-between gap-3">
            <button type="button" className="btn-chamfer btn-theme-white">
              <span className="btn-chamfer-inner text-white/90">Cancel</span>
            </button>
            <button type="button" className="btn-chamfer">
              <span className="btn-chamfer-inner text-cyan-300">
                Export Data
              </span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
