import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { invoices, clients } from "@/lib/mock-data";
import { Plus, Search } from "lucide-react";

export default function InvoicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Invoices</h1>
          <p className="text-slate-500 mt-1">
            Create and manage your client invoices
          </p>
        </div>
        <Link href="/invoices/new">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            New invoice
          </Button>
        </Link>
      </div>
      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-slate-100 flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="search"
                placeholder="Search invoices..."
                className="w-full h-9 pl-9 pr-4 rounded-lg border border-slate-200 text-sm placeholder:text-slate-400"
              />
            </div>
            <select className="h-9 px-4 rounded-lg border border-slate-200 text-sm text-slate-700">
              <option value="">All statuses</option>
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Invoice
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Client
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Amount
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Due date
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Status
                  </th>
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => {
                  const client = clients.find((c) => c.id === inv.clientId);
                  return (
                    <tr
                      key={inv.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="py-3 px-6">
                        <Link
                          href={`/invoices/${inv.id}`}
                          className="text-sm font-medium text-sky-600 hover:text-sky-700"
                        >
                          {inv.number}
                        </Link>
                      </td>
                      <td className="py-3 px-6 text-sm text-slate-600">
                        {client?.name ?? "—"}
                      </td>
                      <td className="py-3 px-6 text-sm font-medium text-slate-900">
                        ${inv.amount.toLocaleString()}
                      </td>
                      <td className="py-3 px-6 text-sm text-slate-600">
                        {new Date(inv.dueDate).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-6">
                        <Badge variant={inv.status}>{inv.status}</Badge>
                      </td>
                      <td className="py-3 px-6">
                        <Link
                          href={`/invoices/${inv.id}`}
                          className="text-sm text-slate-400 hover:text-slate-600"
                        >
                          View
                        </Link>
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
