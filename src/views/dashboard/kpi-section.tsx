import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CalendarX2, ClipboardList, UserCheck, Users } from "lucide-react";

const stats = [
  {
    title: "Total Employees",
    value: 24,
    sub: "Active team members",
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
    badge: null,
  },
  {
    title: "Present Today",
    value: 18,
    sub: "75% attendance rate",
    icon: UserCheck,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    badge: { label: "+2.1%", type: "positive" as const },
  },
  {
    title: "On Leave Today",
    value: 4,
    sub: "Across all leave types",
    icon: CalendarX2,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
    badge: { label: "+1 today", type: "neutral" as const },
  },
  {
    title: "Pending Requests",
    value: 3,
    sub: "Awaiting your approval",
    icon: ClipboardList,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-500",
    badge: { label: "Action needed", type: "warning" as const },
  },
];

const badgeClass = {
  positive: "bg-green-50 border-green-200 text-green-700",
  neutral: "bg-orange-50 border-orange-200 text-orange-700",
  warning: "bg-violet-50 border-violet-200 text-violet-700",
};

const KpiSection = () => {
  return (
    <div className="grid grid-cols-4 w-full gap-3">
      {stats.map((stat, idx) => (
        <Card key={idx}>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className={cn("p-2 rounded-lg", stat.iconBg)}>
                <stat.icon className={cn("size-4", stat.iconColor)} />
              </div>
              {stat.badge && (
                <span
                  className={cn(
                    "text-xs px-1.5 py-0.5 rounded border font-medium",
                    badgeClass[stat.badge.type]
                  )}
                >
                  {stat.badge.label}
                </span>
              )}
            </div>
            <div>
              <p className="text-2xl font-semibold">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.title}</p>
            </div>
            <p className="text-xs text-muted-foreground border-t pt-2">{stat.sub}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default KpiSection;
