import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { InfoTableColumn } from "@/components/ui/info-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { ArrowRight } from "lucide-react";
import React from "react";
import i18n from "@/lib/i18n";
import { useTranslation } from "react-i18next";

export type EmotionalStateRow = {
  studentName: string;
  studentEmail: string;
  dominantEmotion: string;
  frequency: number;
  lastSession: string;
  onView?: () => void;
};

export type FilterConfig = {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange?: (value: string) => void;
};

export type EmotionalStatesTableProps<
  Row extends Record<string, unknown> = EmotionalStateRow
> = {
  title?: string;
  rows: Row[];
  className?: string;
  toolbar?: React.ReactNode;
  filters?: FilterConfig[];
  columns?: InfoTableColumn<Row>[];
};

export function EmotionalStatesTable<
  Row extends Record<string, unknown> = EmotionalStateRow
>({
  title,
  rows,
  className,
  toolbar,
  filters,
  columns,
}: EmotionalStatesTableProps<Row>) {
  const { t } = useTranslation();
  const [filterValues, setFilterValues] = React.useState<
    Record<string, string>
  >(() => Object.fromEntries((filters ?? []).map((f) => [f.id, f.value])));

  React.useEffect(() => {
    if (!filters) return;
    setFilterValues((prev) => {
      const next = { ...prev };
      for (const f of filters) {
        if (next[f.id] === undefined) next[f.id] = f.value;
      }
      return next;
    });
  }, [filters]);

  return (
    <Card
      className={cn(
        "backdrop-blur-xl bg-transparent border-white/10 text-white",
        className
      )}
    >
      <CardHeader className="pb-2 space-y-4">
        {title ? (
          <div className="text-2xl md:text-3xl font-semibold">{title}</div>
        ) : null}
        {toolbar ? (
          <div>{toolbar}</div>
        ) : filters && filters.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <Select
                key={f.id}
                value={filterValues[f.id] ?? f.value}
                onValueChange={(v) => {
                  setFilterValues((prev) => ({ ...prev, [f.id]: v }));
                  f.onChange?.(v);
                }}
              >
                <SelectTrigger className="h-8 w-auto rounded-full bg-white/10 text-white border-white/10 px-3 justify-start gap-2">
                  <span className="text-white/80">{f.label}</span>
                  <SelectValue placeholder={f.label} />
                </SelectTrigger>
                <SelectContent>
                  {f.options.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ))}
          </div>
        ) : null}
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-white/90 border border-white/10 rounded-lg overflow-hidden p-2">
          <Table>
            {(() => {
              const inferred = columns && columns.length > 0 ? columns : inferColumns<Row>(rows);
              const finalColumns = inferred ?? [];
              return (
                <>
                  <TableHeader className="border-b border-white/10">
                    <TableRow className="border-white/10 border-b">
                      {finalColumns.map((col) => (
                        <TableHead
                          key={col.header}
                          className={cn("text-white/70", col.className)}
                        >
                          {col.header}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={Math.max(1, finalColumns.length)}
                          className="py-10 text-center text-white/70"
                        >
                          {t("admin.table.noResults")}
                        </TableCell>
                      </TableRow>
                    ) : (
                      rows.map((row, idx) => (
                      <TableRow
                        key={idx}
                        className="border-white/10 border-b hover:bg-white/5"
                      >
                        {finalColumns.map((col) => {
                          const acc = col.accessor as
                            | string
                            | { title: string; description?: string };
                          const render = col.render as
                            | ((
                                value: Row[keyof Row] | undefined,
                                row: Row
                              ) => React.ReactNode)
                            | undefined;
                          if (typeof acc === "string") {
                            const key = acc as keyof Row & string;
                            const raw = row[key];
                            const content = render
                              ? render(raw, row)
                              : String(raw ?? "");
                            return (
                              <TableCell
                                key={col.header}
                                className={cn(col.cellClassName, "py-4")}
                              >
                                {content}
                              </TableCell>
                            );
                          } else {
                            const titleKey = acc.title as keyof Row & string;
                            const descKey = acc.description as
                              | (keyof Row & string)
                              | undefined;
                            const titleVal = row[titleKey];
                            const descVal = descKey ? row[descKey] : undefined;
                            const custom = render ? render(titleVal, row) : undefined;
                            return (
                              <TableCell
                                key={col.header}
                                className={cn(col.cellClassName)}
                              >
                                {custom ? (
                                  custom
                                ) : (
                                  <>
                                    <div className="text-white font-medium">
                                      {String(titleVal ?? "")}
                                    </div>
                                    {descKey && (
                                      <div className="text-white/80 text-sm mt-1">
                                        {String(descVal ?? "")}
                                      </div>
                                    )}
                                  </>
                                )}
                              </TableCell>
                            );
                          }
                        })}
                      </TableRow>
                    )))
                    }
                  </TableBody>
                </>
              );
            })()}
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export default EmotionalStatesTable;

function startCase(input: string): string {
  const spaced = input
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ");
  return spaced
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function inferColumns<Row extends Record<string, unknown>>(
  rows: Row[]
): InfoTableColumn<Row>[] {
  if (!rows || rows.length === 0) return [];
  const first = rows[0];
  const keys = Object.keys(first) as (keyof Row & string)[];
  const cols: InfoTableColumn<Row>[] = [];
  for (const key of keys) {
    if (key === "onView") {
      cols.push({
  header: i18n.t("admin.table.actions"),
        accessor: key as unknown as InfoTableColumn<Row>["accessor"],
        cellClassName: "text-right",
        render: (_, row) => (
          <button
            type="button"
            aria-label={i18n.t("admin.table.viewRow")}
            onClick={(row as unknown as { onView?: () => void }).onView}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        ),
      });
      continue;
    }
    if (key.toLowerCase() === "frequency") {
      cols.push({
        header: i18n.t("admin.table.frequency"),
        accessor: key as unknown as InfoTableColumn<Row>["accessor"],
        render: (value) => (
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Progress
                value={Math.max(0, Math.min(100, Number(value) || 0))}
                className="bg-white/10"
              />
            </div>
            <div className="w-10 text-right">{Math.round(Number(value) || 0)}</div>
          </div>
        ),
      });
      continue;
    }
    cols.push({
      header: i18n.t(`admin.table.${key}`, { defaultValue: startCase(key) }),
      accessor: key as unknown as InfoTableColumn<Row>["accessor"],
    });
  }
  return cols;
}
