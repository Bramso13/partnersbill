import Link from "next/link";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { clients } from "@/lib/mock-data";
import { ArrowLeft } from "lucide-react";

export default function CreateInvoicePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/invoices"
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Create invoice
          </h1>
          <p className="text-slate-500">
            Add a new invoice for your client
          </p>
        </div>
      </div>
      <form>
        <Card>
          <CardHeader title="Invoice details" />
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Client
              </label>
              <select className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-slate-900">
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Issue date" type="date" />
              <Input label="Due date" type="date" />
            </div>
            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-sm font-medium text-slate-900 mb-4">
                Line items
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-6">
                    <Input label="Description" placeholder="Consulting services" />
                  </div>
                  <div className="col-span-2">
                    <Input label="Qty" type="number" defaultValue="1" />
                  </div>
                  <div className="col-span-2">
                    <Input label="Unit price" type="number" placeholder="0.00" />
                  </div>
                  <div className="col-span-2 flex items-end">
                    <p className="text-sm text-slate-500 pb-2">$0.00</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Link href="/invoices">
                <Button variant="secondary">Cancel</Button>
              </Link>
              <Button variant="secondary">Save as draft</Button>
              <Button>Create invoice</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
