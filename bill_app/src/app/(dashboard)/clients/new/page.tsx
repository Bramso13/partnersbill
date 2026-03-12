import Link from "next/link";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ArrowLeft } from "lucide-react";

export default function NewClientPage() {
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
          <h1 className="text-2xl font-semibold text-slate-900">
            Add client
          </h1>
          <p className="text-slate-500">
            Add a new client contact
          </p>
        </div>
      </div>
      <form>
        <Card>
          <CardHeader title="Client details" />
          <CardContent className="space-y-6">
            <Input label="Name" placeholder="John Smith" />
            <Input label="Company (optional)" placeholder="Acme Corp" />
            <Input label="Email" type="email" placeholder="john@company.com" />
            <Input label="Phone (optional)" placeholder="+1 (555) 000-0000" />
            <Input label="Address (optional)" placeholder="123 Main St, City, State" />
            <div className="flex justify-end gap-3 pt-4">
              <Link href="/clients">
                <Button variant="secondary">Cancel</Button>
              </Link>
              <Button>Add client</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
