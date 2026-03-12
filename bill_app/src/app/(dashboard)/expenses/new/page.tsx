import Link from "next/link";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ArrowLeft } from "lucide-react";

const categories = ["Software", "Office", "Travel", "Compliance", "Marketing", "Other"];

export default function AddExpensePage() {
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
            Add expense
          </h1>
          <p className="text-slate-500">
            Record a new business expense
          </p>
        </div>
      </div>
      <form>
        <Card>
          <CardHeader title="Expense details" />
          <CardContent className="space-y-6">
            <Input label="Description" placeholder="e.g. Software licenses" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Amount" type="number" placeholder="0.00" />
              <Input label="Date" type="date" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Category
              </label>
              <select className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-slate-900">
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <Input label="Vendor (optional)" placeholder="e.g. Adobe" />
            <div className="flex justify-end gap-3 pt-4">
              <Link href="/expenses">
                <Button variant="secondary">Cancel</Button>
              </Link>
              <Button>Add expense</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
