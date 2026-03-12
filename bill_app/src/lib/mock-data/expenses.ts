import type { Expense } from "@/lib/types";

export const expenses: Expense[] = [
  {
    id: "exp_1",
    entityId: "ent_1",
    description: "Software licenses - Q1",
    amount: 450,
    category: "Software",
    date: "2025-01-05",
    vendor: "Adobe",
    createdAt: "2025-01-05",
  },
  {
    id: "exp_2",
    entityId: "ent_1",
    description: "Office supplies",
    amount: 125,
    category: "Office",
    date: "2025-01-15",
    vendor: "Staples",
    createdAt: "2025-01-15",
  },
  {
    id: "exp_3",
    entityId: "ent_1",
    description: "Registered agent - Annual",
    amount: 299,
    category: "Compliance",
    date: "2025-02-01",
    vendor: "IncFile",
    createdAt: "2025-02-01",
  },
];
