import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { complianceReminders, entities } from "@/lib/mock-data";
import { ShieldCheck, Calendar } from "lucide-react";

export default function CompliancePage() {
  const byEntity = entities.map((entity) => ({
    entity,
    items: complianceReminders.filter((c) => c.entityId === entity.id),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Compliance</h1>
        <p className="text-slate-500 mt-1">
          Annual reports and regulatory reminders for your LLCs
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {byEntity.map(({ entity, items }) => (
          <Card key={entity.id}>
            <CardHeader
              title={entity.name}
              subtitle={`${entity.state} · ${entity.type}`}
            />
            <CardContent>
              {items.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  No compliance reminders at this time
                </p>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-4 p-4 rounded-lg border border-slate-100 hover:bg-slate-50"
                    >
                      <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                        <Calendar className="w-5 h-5 text-amber-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-medium text-slate-900">
                            {item.title}
                          </h3>
                          <Badge
                            variant={
                              item.status === "overdue" ? "warning" : "default"
                            }
                          >
                            {item.status}
                          </Badge>
                        </div>
                        {item.description && (
                          <p className="text-sm text-slate-500 mt-1">
                            {item.description}
                          </p>
                        )}
                        <p className="text-sm text-slate-500 mt-2">
                          Due: {new Date(item.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <ShieldCheck className="w-5 h-5 text-slate-400 shrink-0" />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
