import Link from "next/link";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { ActivityTimeline } from "@/components/features/ActivityTimeline";
import { invoices, clients, payments } from "@/lib/mock-data";
import { DollarSign, FileText, Users, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const kpis = [
  {
    label: "Revenue (MTD)",
    value: "$10,500",
    change: "+12%",
    icon: DollarSign,
    href: "/invoices",
  },
  {
    label: "Outstanding",
    value: "$6,000",
    change: "2 invoices",
    icon: FileText,
    href: "/invoices",
  },
  {
    label: "Clients",
    value: clients.length.toString(),
    change: "+1 this month",
    icon: Users,
    href: "/clients",
  },
  {
    label: "Payments received",
    value: payments.length.toString(),
    change: "This month",
    icon: TrendingUp,
    href: "/payments",
  },
];

const recentActivity = [
  {
    id: "1",
    type: "payment" as const,
    title: "Payment received for INV-001",
    description: "$4,500 from Acme Corp",
    date: "Feb 10, 2025",
  },
  {
    id: "2",
    type: "invoice" as const,
    title: "Invoice INV-002 sent",
    description: "TechStart Inc - $3,200",
    date: "Feb 15, 2025",
  },
  {
    id: "3",
    type: "invoice" as const,
    title: "Invoice INV-003 overdue",
    description: "Acme Corp - $2,800",
    date: "Feb 28, 2025",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">
          Overview of your LLC finances
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(({ label, value, change, icon: Icon, href }) => (
          <Link key={label} href={href}>
            <Card className="hover:border-slate-300 transition-colors h-full">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="text-2xl font-semibold text-slate-900 mt-1">
                      {value}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">{change}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-slate-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Revenue" subtitle="Last 3 months" />
          <CardContent>
            <RevenueChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader
            title="Recent activity"
            action={
              <Link
                href="/invoices"
                className="text-sm font-medium text-sky-600 hover:text-sky-700"
              >
                View all
              </Link>
            }
          />
          <CardContent>
            <ActivityTimeline items={recentActivity} />
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader
          title="Invoices overview"
          action={
            <Link
              href="/invoices"
              className="text-sm font-medium text-sky-600 hover:text-sky-700"
            >
              View all invoices
            </Link>
          }
        />
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                    Invoice
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                    Client
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoices.slice(0, 4).map((inv) => {
                  const client = clients.find((c) => c.id === inv.clientId);
                  return (
                    <tr
                      key={inv.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="py-3 px-4">
                        <Link
                          href={`/invoices/${inv.id}`}
                          className="text-sm font-medium text-sky-600 hover:text-sky-700"
                        >
                          {inv.number}
                        </Link>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {client?.name ?? "—"}
                      </td>
                      <td className="py-3 px-4 text-sm font-medium text-slate-900">
                        ${inv.amount.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant={inv.status}>{inv.status}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
