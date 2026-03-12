import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { expenses } from "@/lib/mock-data";
import { ArrowLeft } from "lucide-react";

export default async function ExpenseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const expense = expenses.find((e) => e.id === id);
  if (!expense) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/expenses"
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            {expense.description}
          </h1>
          <p className="text-slate-500">
            {new Date(expense.date).toLocaleDateString()} · $
            {expense.amount.toLocaleString()}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Expense details" />
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Amount</p>
              <p className="text-xl font-semibold text-slate-900">
                -${expense.amount.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Date</p>
              <p className="text-slate-900">
                {new Date(expense.date).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Category</p>
              <p className="text-slate-900">{expense.category}</p>
            </div>
            {expense.vendor && (
              <div>
                <p className="text-sm text-slate-500">Vendor</p>
                <p className="text-slate-900">{expense.vendor}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-slate-500">Recorded</p>
              <p className="text-slate-900">
                {new Date(expense.createdAt).toLocaleDateString()}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
