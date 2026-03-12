import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ActivityTimeline } from "@/components/features/ActivityTimeline";
import { Button } from "@/components/ui/Button";
import { invoices, clients, payments } from "@/lib/mock-data";
import { ArrowLeft } from "lucide-react";

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const invoice = invoices.find((i) => i.id === id);
  if (!invoice) notFound();

  const client = clients.find((c) => c.id === invoice.clientId);
  const invoicePayments = payments.filter((p) => p.invoiceId === invoice.id);

  const activity = [
    ...invoicePayments.map((p) => ({
      id: p.id,
      type: "payment" as const,
      title: `Payment received`,
      description: `$${p.amount.toLocaleString()} via ${p.method}`,
      date: new Date(p.date).toLocaleDateString(),
    })),
    {
      id: "sent",
      type: "invoice" as const,
      title: "Invoice sent",
      description: `Sent to ${client?.email}`,
      date: new Date(invoice.issuedDate).toLocaleDateString(),
    },
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/invoices"
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-slate-900">
              {invoice.number}
            </h1>
            <Badge variant={invoice.status}>{invoice.status}</Badge>
          </div>
          <p className="text-slate-500">{client?.name ?? "—"}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader title="Invoice details" />
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-2 text-sm font-medium text-slate-500">
                        Description
                      </th>
                      <th className="text-right py-2 text-sm font-medium text-slate-500">
                        Qty
                      </th>
                      <th className="text-right py-2 text-sm font-medium text-slate-500">
                        Unit price
                      </th>
                      <th className="text-right py-2 text-sm font-medium text-slate-500">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.items.map((item) => (
                      <tr key={item.id} className="border-b border-slate-100">
                        <td className="py-3 text-slate-900">{item.description}</td>
                        <td className="py-3 text-right text-slate-600">
                          {item.quantity}
                        </td>
                        <td className="py-3 text-right text-slate-600">
                          ${item.unitPrice.toLocaleString()}
                        </td>
                        <td className="py-3 text-right font-medium text-slate-900">
                          ${item.amount.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex justify-end">
                <p className="text-lg font-semibold text-slate-900">
                  Total: ${invoice.amount.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader title="Activity" />
            <CardContent>
              {activity.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  No activity yet
                </p>
              ) : (
                <ActivityTimeline items={activity} />
              )}
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader title="Summary" />
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-slate-500">Client</p>
                <p className="font-medium text-slate-900">{client?.name ?? "—"}</p>
                <p className="text-sm text-slate-600">{client?.email}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Issued</p>
                <p className="text-slate-900">
                  {new Date(invoice.issuedDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Due date</p>
                <p className="text-slate-900">
                  {new Date(invoice.dueDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Amount</p>
                <p className="text-xl font-semibold text-slate-900">
                  ${invoice.amount.toLocaleString()}
                </p>
              </div>
              {invoice.status !== "paid" && invoice.status !== "cancelled" && (
                <Button className="w-full">Record payment</Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
