import type { ReactNode } from "react";
import { SectionHead } from "@/components/ui/SectionHead";
import type { IconName } from "@/types";

export type ToolColumn = {
  heading: string;
  /** `data-label` shown on mobile for cells in this column. Omit for the first (row header) column. */
  label?: string;
};

export type ToolRow = {
  /** Text of the row header cell. */
  name: string;
  /** Cells for every column after the first, in column order. */
  cells: ReactNode[];
};

type ToolsTableProps = {
  eyebrow: string;
  eyebrowIcon?: IconName;
  title: string;
  lead?: string;
  /** Uses the alternate section background. */
  alt?: boolean;
  columns: readonly ToolColumn[];
  rows: readonly ToolRow[];
  /** Small note under the table. */
  note?: string;
};

/** Responsive comparison table of tools, with a section heading. */
export function ToolsTable({ eyebrow, eyebrowIcon, title, lead, alt = false, columns, rows, note }: ToolsTableProps) {
  return (
    <section className={alt ? "section section--alt" : "section"}>
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} eyebrowIcon={eyebrowIcon} title={title} lead={lead} />
        <div className="table-wrap">
          <table className="rtable">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.heading} scope="col">{column.heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  {row.cells.map((cell, index) => (
                    <td key={index} data-label={columns[index + 1].label}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note && <p className="note" style={{ marginTop: "12px" }}>{note}</p>}
      </div>
    </section>
  );
}
