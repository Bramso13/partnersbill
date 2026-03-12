export type User = {
  id: string;
  email: string;
  name: string;
  avatar?: string;
};

export type Entity = {
  id: string;
  name: string;
  type: "LLC";
  state: string;
  ein?: string;
};

export type Client = {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  address?: string;
  entityId: string;
  createdAt: string;
};

export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "cancelled";

export type Invoice = {
  id: string;
  number: string;
  clientId: string;
  entityId: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  dueDate: string;
  issuedDate: string;
  items: InvoiceItem[];
  createdAt: string;
};

export type InvoiceItem = {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
};

export type Payment = {
  id: string;
  invoiceId: string;
  amount: number;
  currency: string;
  method: string;
  date: string;
  reference?: string;
  createdAt: string;
};

export type Expense = {
  id: string;
  entityId: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  vendor?: string;
  receiptUrl?: string;
  createdAt: string;
};

export type ComplianceReminder = {
  id: string;
  entityId: string;
  type: string;
  title: string;
  dueDate: string;
  status: "pending" | "completed" | "overdue";
  description?: string;
};

export type Document = {
  id: string;
  entityId: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  category: string;
};

export type Report = {
  id: string;
  type: string;
  title: string;
  period: string;
  data: Record<string, number>;
};

export type Plan = {
  id: string;
  name: string;
  price: number;
  interval: "month" | "year";
  features: string[];
};
