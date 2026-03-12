import type { Plan } from "@/lib/types";

export const plans: Plan[] = [
  {
    id: "plan_starter",
    name: "Starter",
    price: 29,
    interval: "month",
    features: ["1 LLC", "10 clients", "50 invoices/year", "Basic reports"],
  },
  {
    id: "plan_pro",
    name: "Pro",
    price: 79,
    interval: "month",
    features: ["3 LLCs", "Unlimited clients", "Unlimited invoices", "Advanced reports", "Compliance reminders"],
  },
  {
    id: "plan_enterprise",
    name: "Enterprise",
    price: 199,
    interval: "month",
    features: ["Unlimited LLCs", "Unlimited clients", "API access", "Priority support", "Custom integrations"],
  },
];
