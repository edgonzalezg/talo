import type { ComponentProps } from "react";
import type { Components } from "streamdown";

/** Table of an answer, with the same lines as the tables of the app. */
function AnswerTable({ children }: ComponentProps<"table">) {
  return (
    <div className="my-4 overflow-x-auto rounded-md border border-line">
      <table className="w-full border-collapse text-start">{children}</table>
    </div>
  );
}

/** Title of a column. */
function AnswerHeading({ children }: ComponentProps<"th">) {
  return (
    <th className="h-9 px-3 text-start text-xs font-medium whitespace-nowrap text-ink-subtle">
      {children}
    </th>
  );
}

/** Cell of a row. */
function AnswerCell({ children }: ComponentProps<"td">) {
  return <td className="border-t border-line-faint px-3 py-2">{children}</td>;
}

/** Markdown elements that follow the design of the app. */
export const answerComponents = {
  table: AnswerTable,
  th: AnswerHeading,
  td: AnswerCell,
} as Components;
