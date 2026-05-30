import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ClipboardClock } from "lucide-react";

const balances = [
  {
    type: "Casual Leave",
    used: 4,
    total: 12,
    bar: "bg-amber-400",
    track: "bg-amber-100",
    dot: "bg-amber-400",
    text: "text-amber-700",
  },
  {
    type: "Sick Leave",
    used: 2,
    total: 12,
    bar: "bg-red-400",
    track: "bg-red-100",
    dot: "bg-red-400",
    text: "text-red-700",
  },
  {
    type: "Paid Leave",
    used: 6,
    total: 21,
    bar: "bg-blue-400",
    track: "bg-blue-100",
    dot: "bg-blue-400",
    text: "text-blue-700",
  },
];

const LeaveBalanceSection = () => {
  return (
    <Card>
      <CardHeader className="font-semibold border-b pb-3 flex ">
          <ClipboardClock className="size-4 text-muted-foreground" />
          <span>On Leave Today</span>
      </CardHeader>
      <CardContent className="grid grid-cols-3 gap-3">
        {balances.map((b, idx) => {
          const remaining = b.total - b.used;
          const pct = Math.round((b.used / b.total) * 100);
          return (
            <Card key={idx}>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn("size-2 rounded-full inline-block", b.dot)}
                    />
                    <p className="text-sm font-medium">{b.type}</p>
                  </div>
                  <p className={cn("text-xs font-medium", b.text)}>
                    {remaining} left
                  </p>
                </div>

                <div className="flex items-end justify-between">
                  <p className="text-3xl font-semibold leading-none">
                    {remaining}
                  </p>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {b.used} used / {b.total} total
                  </p>
                </div>

                <div
                  className={cn(
                    "h-1.5 rounded-full w-full overflow-hidden",
                    b.track,
                  )}
                >
                  <div
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-500",
                      b.bar,
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{pct}% used</span>
                  <span>Resets Jan 1</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default LeaveBalanceSection;
