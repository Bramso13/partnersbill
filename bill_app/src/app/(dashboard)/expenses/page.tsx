import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { expenses } from "@/lib/mock-data";
import { Plus, Search } from "lucide-react";

const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);

export default function ExpensesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Expenses</h1>
          <p className="text-slate-500 mt-1">
            Track business expenses for your LLC
          </p>
        </div>
        <Link href="/expenses/new">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add expense
          </Button>
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-slate-500">Total expenses (YTD)</p>
            <p className="text-2xl font-semibold text-slate-900">
              ${totalExpenses.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-slate-100">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="search"
                placeholder="Search expenses..."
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
                    Description
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Category
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-slate-500">
                    Vendor
                  </th>
                  <th className="text-right py-3 px-6 text-sm font-medium text-slate-500">
                    Amount
                  </th>
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp) => (
                  <tr
                    key={exp.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="py-3 px-6 text-sm text-slate-600">
                      {new Date(exp.date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-6">
                      <Link
                        href={`/expenses/${exp.id}`}
                        className="text-sm font-medium text-sky-600 hover:text-sky-700"
                      >
                        {exp.description}
                      </Link>
                    </td>
                    <td className="py-3 px-6 text-sm text-slate-600">
                      {exp.category}
                    </td>
                    <td className="py-3 px-6 text-sm text-slate-600">
                      {exp.vendor ?? "—"}
                    </td>
                    <td className="py-3 px-6 text-sm font-medium text-slate-900 text-right">
                      -${exp.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-6">
                      <Link
                        href={`/expenses/${exp.id}`}
                        className="text-sm text-slate-400 hover:text-slate-600"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
