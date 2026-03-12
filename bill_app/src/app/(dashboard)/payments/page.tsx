import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { payments, invoices, clients } from "@/lib/mock-data";
import { Search } from "lucide-react";

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Payments</h1>
        <p className="text-slate-500 mt-1">
          Track all received payments
        </p>
      </div>
      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-slate-100">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="search"
                placeholder="Search payments..."
                className="w-full h-9 pl-9 pr-4 rounded-lg border border-slate-200 text-sm placeholder:text-slate-400"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Date
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Invoice
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Amount
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Method
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Reference
                  </th>
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody>
                {payments.map((pay) => {
                  const inv = invoices.find((i) => i.id === pay.invoiceId);
                  const client = inv ? clients.find((c) => c.id === inv.clientId) : null;
                  return (
                    <tr
                      key={pay.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="py-3 px-6 text-sm text-slate-600">
                        {new Date(pay.date).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-6">
                        <Link
                          href={`/invoices/${pay.invoiceId}`}
                          className="text-sm font-medium text-sky-600 hover:text-sky-700"
                        >
                          {inv?.number ?? "—"}
                        </Link>
                      </td>
                      <td className="py-3 px-6 text-sm font-medium text-slate-900">
                        ${pay.amount.toLocaleString()}
                      </td>
                      <td className="py-3 px-6 text-sm text-slate-600">
                        {pay.method}
                      </td>
                      <td className="py-3 px-6 text-sm text-slate-600">
                        {pay.reference ?? "—"}
                      </td>
                      <td className="py-3 px-6">
                        <Link
                          href={`/payments/${pay.id}`}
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
