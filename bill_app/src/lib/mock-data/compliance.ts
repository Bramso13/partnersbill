import type { ComplianceReminder } from "@/lib/types";

export const complianceReminders: ComplianceReminder[] = [
  {
    id: "comp_1",
    entityId: "ent_1",
    type: "annual_report",
    title: "Delaware Annual Report",
    dueDate: "2025-03-01",
    status: "pending",
    description: "Annual report and franchise tax payment due to Delaware Division of Corporations.",
  },
  {
    id: "comp_2",
    entityId: "ent_1",
    type: "tax_extension",
    title: "Federal Tax Extension",
    dueDate: "2025-04-15",
    status: "pending",
    description: "File Form 7004 for partnership/LLC tax extension if needed.",
  },
  {
    id: "comp_3",
    entityId: "ent_2",
    type: "annual_report",
    title: "Wyoming Annual Report",
    dueDate: "2025-04-01",
    status: "pending",
    description: "Wyoming LLC annual report due to Wyoming Secretary of State.",
  },
];
