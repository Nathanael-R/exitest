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
  className?: string;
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
              <TableHead key={col.header} className={cn("text-left py-3 px-4 text-gray-300 font-medium", col.className)}>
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
                  return (
                    <TableCell key={col.header} className="py-3 px-4 text-gray-300 font-mono text-sm">
                      {String(row[acc] ?? "")}
                    </TableCell>
                  );
                }
                const titleVal = row[acc.title];
                const descVal = acc.description ? row[acc.description] : undefined;
                return (
                  <TableCell key={col.header} className="py-3 px-4">
                    <div className="text-white font-medium">{String(titleVal ?? "")}</div>
                    {acc.description && (
                      <div className="text-gray-400 text-sm mt-1">{String(descVal ?? "")}</div>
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