import { CheckCircle, FileText, CreditCard } from "lucide-react";

type Activity = {
  id: string;
  type: "invoice" | "payment" | "other";
  title: string;
  description?: string;
  date: string;
};

const iconMap = {
  invoice: FileText,
  payment: CreditCard,
  other: CheckCircle,
};

interface ActivityTimelineProps {
  items: Activity[];
}

export function ActivityTimeline({ items }: ActivityTimelineProps) {
  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const Icon = iconMap[item.type];
        return (
          <div key={item.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-sky-600" />
              </div>
              {i < items.length - 1 && (
                <div className="w-0.5 flex-1 bg-slate-200 my-1 min-h-[20px]" />
              )}
            </div>
            <div className="flex-1 pb-4">
              <p className="text-sm font-medium text-slate-900">{item.title}</p>
              {item.description && (
                <p className="text-sm text-slate-500 mt-0.5">{item.description}</p>
              )}
              <p className="text-xs text-slate-400 mt-1">{item.date}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
