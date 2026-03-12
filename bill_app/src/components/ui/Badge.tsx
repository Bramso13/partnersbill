import type { InvoiceStatus } from "@/lib/types";

type BadgeVariant = InvoiceStatus | "default" | "success" | "warning";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<string, string> = {
  draft: "badge-draft",
  sent: "badge-sent",
  paid: "badge-paid",
  overdue: "badge-overdue",
  cancelled: "badge-cancelled",
  default: "bg-slate-100 text-slate-700 border border-slate-200",
  success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  warning: "bg-amber-50 text-amber-700 border border-amber-200",
};

export function Badge({ variant, children, className = "" }: BadgeProps) {
  const style = variantStyles[variant] || variantStyles.default;
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize ${style} ${className}`}
    >
      {children}
    </span>
  );
}
