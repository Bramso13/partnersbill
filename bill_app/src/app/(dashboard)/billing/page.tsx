import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { plans } from "@/lib/mock-data";
import { Check } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Billing</h1>
        <p className="text-slate-500 mt-1">
          Manage your subscription plan
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isPro = plan.id === "plan_pro";
          return (
            <Card
              key={plan.id}
              className={isPro ? "ring-2 ring-sky-500 relative" : ""}
            >
              {isPro && (
                <div className="absolute -top-3 left-4 px-2 py-0.5 rounded-full bg-sky-600 text-white text-xs font-medium">
                  Current plan
                </div>
              )}
              <CardHeader
                title={plan.name}
                subtitle={`$${plan.price}/${plan.interval}`}
              />
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={isPro ? "secondary" : "primary"}
                  className="w-full"
                  disabled={isPro}
                >
                  {isPro ? "Current plan" : "Upgrade"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <Card>
        <CardHeader title="Payment method" subtitle="Card on file" />
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200">
            <div>
              <p className="font-medium text-slate-900">•••• •••• •••• 4242</p>
              <p className="text-sm text-slate-500">Expires 12/26</p>
            </div>
            <Button variant="secondary" size="sm">Update</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
