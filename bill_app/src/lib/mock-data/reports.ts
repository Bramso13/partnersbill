import type { Report } from "@/lib/types";

export const reports: Report[] = [
  {
    id: "rpt_1",
    type: "revenue",
    title: "Revenue by Month",
    period: "Q1 2025",
    data: { Jan: 4500, Feb: 3200, Mar: 2800 },
  },
  {
    id: "rpt_2",
    type: "expenses",
    title: "Expenses by Category",
    period: "Q1 2025",
    data: { Software: 450, Office: 125, Compliance: 299 },
  },
];
