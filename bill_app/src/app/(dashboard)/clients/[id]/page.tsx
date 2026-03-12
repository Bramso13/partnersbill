import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { clients, invoices } from "@/lib/mock-data";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = clients.find((c) => c.id === id);
  if (!client) notFound();

  const clientInvoices = invoices.filter((i) => i.clientId === client.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/clients"
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">{client.name}</h1>
          <p className="text-slate-500">{client.company ?? "—"}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader title="Contact information" />
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="text-slate-900">{client.email}</p>
                </div>
              </div>
              {client.phone && (
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-slate-500">Phone</p>
                    <p className="text-slate-900">{client.phone}</p>
                  </div>
                </div>
              )}
              {client.address && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-slate-500">Address</p>
                    <p className="text-slate-900">{client.address}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader
              title="Invoices"
              action={
                <Link
                  href="/invoices/new"
                  className="text-sm font-medium text-sky-600 hover:text-sky-700"
                >
                  New invoice
                </Link>
              }
            />
            <CardContent>
              {clientInvoices.length === 0 ? (
                <p className="text-sm text-slate-500 py-4 text-center">
                  No invoices yet
                </p>
              ) : (
                <div className="space-y-3">
                  {clientInvoices.map((inv) => (
                    <Link
                      key={inv.id}
                      href={`/invoices/${inv.id}`}
                      className="flex items-center justify-between py-3 px-4 rounded-lg hover:bg-slate-50"
                    >
                      <span className="font-medium text-slate-900">
                        {inv.number}
                      </span>
                      <div className="flex items-center gap-4">
                        <span className="text-slate-600">
                          ${inv.amount.toLocaleString()}
                        </span>
                        <Badge variant={inv.status}>{inv.status}</Badge>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader title="Summary" />
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-slate-500">Total invoiced</p>
                <p className="text-xl font-semibold text-slate-900">
                  $
                  {clientInvoices
                    .filter((i) => i.status === "paid")
                    .reduce((s, i) => s + i.amount, 0)
                    .toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Outstanding</p>
                <p className="text-xl font-semibold text-slate-900">
                  $
                  {clientInvoices
                    .filter((i) => i.status !== "paid" && i.status !== "cancelled")
                    .reduce((s, i) => s + i.amount, 0)
                    .toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
