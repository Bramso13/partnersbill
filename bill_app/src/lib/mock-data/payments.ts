import type { Payment } from "@/lib/types";

export const payments: Payment[] = [
  {
    id: "pay_1",
    invoiceId: "inv_1",
    amount: 4500,
    currency: "USD",
    method: "Wire transfer",
    date: "2025-02-10",
    reference: "WT-2025-001",
    createdAt: "2025-02-10",
  },
];
