import type { Document } from "@/lib/types";

export const documents: Document[] = [
  {
    id: "doc_1",
    entityId: "ent_1",
    name: "Operating_Agreement_2024.pdf",
    type: "application/pdf",
    size: 245000,
    uploadedAt: "2025-01-10",
    category: "Legal",
  },
  {
    id: "doc_2",
    entityId: "ent_1",
    name: "Certificate_of_Formation.pdf",
    type: "application/pdf",
    size: 120000,
    uploadedAt: "2024-06-15",
    category: "Legal",
  },
  {
    id: "doc_3",
    entityId: "ent_1",
    name: "Q1_2025_Expense_Report.xlsx",
    type: "application/vnd.openxmlformats",
    size: 45000,
    uploadedAt: "2025-03-01",
    category: "Finance",
  },
];
