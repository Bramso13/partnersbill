import type { Client } from "@/lib/types";

export const clients: Client[] = [
  {
    id: "cli_1",
    name: "Acme Corp",
    email: "billing@acmecorp.com",
    company: "Acme Corporation",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, San Francisco, CA 94102",
    entityId: "ent_1",
    createdAt: "2024-01-15",
  },
  {
    id: "cli_2",
    name: "TechStart Inc",
    email: "finance@techstart.io",
    company: "TechStart Inc",
    phone: "+1 (555) 234-5678",
    address: "456 Innovation Way, Austin, TX 78701",
    entityId: "ent_1",
    createdAt: "2024-02-20",
  },
  {
    id: "cli_3",
    name: "Global Solutions Ltd",
    email: "accounts@globalsolutions.com",
    company: "Global Solutions Ltd",
    entityId: "ent_1",
    createdAt: "2024-03-10",
  },
];
