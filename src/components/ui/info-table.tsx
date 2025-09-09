"use client";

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

type AccessorConfig =
  | string
  | {
      title: string; // key for main text
      description?: string; // optional key for subtext
    };

export type InfoTableColumn = {
  header: string;
  accessor: AccessorConfig;
  className?: string; // header cell classes
  cellClassName?: string; // body cell classes
  /** Optional custom renderer. Receives the resolved value and full row */
  render?: (value: unknown, row: { [key: string]: unknown }) => React.ReactNode;
};

export type InfoTableProps<T extends { [key: string]: unknown }> = {
  columns: InfoTableColumn[];
  data: T[];
  className?: string;
  rowKey?: (row: T, index: number) => string | number;
};

export function InfoTable<T extends { [key: string]: unknown }>({
  columns,
  data,
  className,
  rowKey,
}: InfoTableProps<T>) {
  return (
    <div className={cn("overflow-x-auto border border-gray-700/50 rounded-lg", className)}>
      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-b border-gray-700/50">
            {columns.map((col) => (
              <TableHead key={col.header} className={cn("text-left py-3 px-4 text-white font-medium", col.className)}>
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, i) => (
            <TableRow key={rowKey ? rowKey(row, i) : i} className="border-b border-gray-700/50">
              {columns.map((col) => {
                const acc = col.accessor;
                if (typeof acc === "string") {
                  const raw = row[acc];
                  const content = col.render ? col.render(raw, row) : String(raw ?? "");
                  return (
                    <TableCell
                      key={col.header}
                      className={cn("py-3 px-4 text-white text-sm", col.cellClassName)}
                    >
                      {content}
                    </TableCell>
                  );
                }
                const titleVal = row[acc.title];
                const descVal = acc.description ? row[acc.description] : undefined;
                const rendered = col.render ? col.render(titleVal, row) : undefined;
                return (
                  <TableCell key={col.header} className={cn("py-3 px-4", col.cellClassName)}>
                    {rendered ? (
                      rendered
                    ) : (
                      <>
                        <div className="text-white font-medium">{String(titleVal ?? "")}</div>
                        {acc.description && (
                          <div className="text-white text-sm mt-1">{String(descVal ?? "")}</div>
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
  );
}
export default InfoTable;