import React from "react";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type AccessorConfig<Key extends string = string> =
  | Key
  | {
      title: Key; // key for main text
      description?: Key; // optional key for subtext
    };

export type InfoTableColumn<Row extends Record<string, unknown> = Record<string, unknown>, K extends keyof Row = keyof Row> = {
  header: string;
  accessor: AccessorConfig<Extract<K, string>>;
  className?: string; // header cell classes
  cellClassName?: string; // body cell classes
  /** Optional custom renderer. Receives the resolved value and full row */
  render?: (value: Row[K] | undefined, row: Row) => React.ReactNode;
};

export type InfoTableProps<Row extends Record<string, unknown>> = {
  columns: InfoTableColumn<Row>[];
  data: Row[];
  className?: string;
  rowKey?: (row: Row, index: number) => string | number;
};

export function InfoTable<Row extends Record<string, unknown>>({
  columns,
  data,
  className,
  rowKey,
}: InfoTableProps<Row>) {
  return (
    <div className={cn("border border-gray-700/50 rounded-lg", className)}>
     
      <div className="hidden overflow-x-auto md:block">
        <Table className="w-full">
          <TableHeader>
            <TableRow className="border-b border-gray-700/50">
              {columns.map((col) => (
                <TableHead
                  key={col.header}
                  className={cn(
                    "text-left py-3 px-4 text-white font-medium",
                    col.className
                  )}
                >
                  {col.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, i) => (
              <TableRow
                key={rowKey ? rowKey(row, i) : i}
                className="border-b border-gray-700/50"
              >
                {columns.map((col) => {
                  const acc = col.accessor as AccessorConfig<keyof Row & string>;
                  if (typeof acc === "string") {
                    const raw = row[acc];
                    const content = col.render ? col.render(raw, row) : String(raw ?? "");
                    return (
                      <TableCell
                        key={col.header}
                        className={cn(
                          "py-3 px-4 text-white text-sm align-top break-words whitespace-normal",
                          col.cellClassName
                        )}
                      >
                        {content}
                      </TableCell>
                    );
                  }
                  const titleVal = row[acc.title as keyof Row];
                  const descVal = acc.description
                    ? row[acc.description as keyof Row]
                    : undefined;
                  const rendered = col.render ? col.render(titleVal, row) : undefined;
                  return (
                    <TableCell
                      key={col.header}
                      className={cn(
                        "py-3 px-4 align-top break-words whitespace-normal",
                        col.cellClassName
                      )}
                    >
                      {rendered ? (
                        rendered
                      ) : (
                        <>
                          <div className="text-white font-medium break-words">
                            {String(titleVal ?? "")}
                          </div>
                          {acc.description && (
                            <div className="text-white/80 text-sm mt-1 break-words">
                              {String(descVal ?? "")}
                            </div>
                          )}
                        </>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="md:hidden divide-y divide-gray-700/50">
        {data.map((row, i) => (
          <div
            key={rowKey ? rowKey(row, i) : i}
            className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {columns.map((col) => {
              const acc = col.accessor as AccessorConfig<keyof Row & string>;
              const header = col.header;
              if (typeof acc === "string") {
                const raw = row[acc];
                const content = col.render ? col.render(raw, row) : String(raw ?? "");
                return (
                  <div key={header} className="flex min-w-0 flex-col gap-1">
                    <div className="text-xs uppercase tracking-wide text-white/60 break-words">
                      {header}
                    </div>
                    <div className={cn("text-white text-sm break-words", col.cellClassName)}>
                      {content}
                    </div>
                  </div>
                );
              }
              const titleVal = row[acc.title as keyof Row];
              const descVal = acc.description ? row[acc.description as keyof Row] : undefined;
              const rendered = col.render ? col.render(titleVal, row) : undefined;
              return (
                <div key={header} className="flex min-w-0 flex-col gap-1">
                  <div className="text-xs uppercase tracking-wide text-white/60 break-words">
                    {header}
                  </div>
                  {rendered ? (
                    <div className={cn("text-white text-sm break-words", col.cellClassName)}>
                      {rendered}
                    </div>
                  ) : (
                    <>
                      <div className="text-white font-medium break-words">
                        {String(titleVal ?? "")}
                      </div>
                      {acc.description && (
                        <div className="text-white/80 text-xs break-words">
                          {String(descVal ?? "")}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
export default InfoTable;