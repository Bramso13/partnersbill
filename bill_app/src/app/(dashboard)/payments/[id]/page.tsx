import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { payments, invoices, clients } from "@/lib/mock-data";
import { ArrowLeft } from "lucide-react";

export default async function PaymentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const payment = payments.find((p) => p.id === id);
  if (!payment) notFound();

  const invoice = invoices.find((i) => i.id === payment.invoiceId);
  const client = invoice
    ? clients.find((c) => c.id === invoice.clientId)
    : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/payments"
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Payment #{payment.id.replace("pay_", "")}
          </h1>
          <p className="text-slate-500">
            {new Date(payment.date).toLocaleDateString()} · $
            {payment.amount.toLocaleString()}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Payment details" />
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Amount</p>
              <p className="text-xl font-semibold text-slate-900">
                ${payment.amount.toLocaleString()} {payment.currency}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Date</p>
              <p className="text-slate-900">
                {new Date(payment.date).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Method</p>
              <p className="text-slate-900">{payment.method}</p>
            </div>
            {payment.reference && (
              <div>
                <p className="text-sm text-slate-500">Reference</p>
                <p className="text-slate-900">{payment.reference}</p>
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Related invoice" />
          <CardContent>
            {invoice ? (
              <Link href={`/invoices/${invoice.id}`}>
                <div className="p-4 rounded-lg border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-colors">
                  <p className="font-medium text-slate-900">{invoice.number}</p>
                  <p className="text-sm text-slate-500">{client?.name}</p>
                  <p className="text-sm text-slate-600 mt-1">
                    ${invoice.amount.toLocaleString()}
                  </p>
                </div>
              </Link>
            ) : (
              <p className="text-sm text-slate-500">—</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
