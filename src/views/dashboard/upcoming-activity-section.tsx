import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CalendarClock, CheckCircle2, Clock, XCircle } from "lucide-react";

type LeaveType = "Sick" | "Paid" | "Casual";

const leaveTypeCls: Record<LeaveType, string> = {
  Sick: "bg-red-50 text-red-700 border-red-200",
  Paid: "bg-blue-50 text-blue-700 border-blue-200",
  Casual: "bg-amber-50 text-amber-700 border-amber-200",
};

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const upcomingLeaves = [
  { name: "Rahul B.", leaveType: "Paid" as LeaveType, dateRange: "Apr 21–23", daysAway: 3 },
  { name: "Nisha P.", leaveType: "Sick" as LeaveType, dateRange: "Apr 22", daysAway: 4 },
  { name: "Dev S.", leaveType: "Casual" as LeaveType, dateRange: "Apr 23–24", daysAway: 5 },
  { name: "Kiran L.", leaveType: "Paid" as LeaveType, dateRange: "Apr 25", daysAway: 7 },
  { name: "Zara M.", leaveType: "Casual" as LeaveType, dateRange: "Apr 25", daysAway: 7 },
];

type ActivityAction = "approved" | "rejected" | "pending";

const recentActivity: {
  name: string;
  action: ActivityAction;
  leaveType: LeaveType;
  time: string;
}[] = [
  { name: "Priya S.", action: "approved", leaveType: "Sick", time: "2h ago" },
  { name: "Arjun M.", action: "approved", leaveType: "Paid", time: "3h ago" },
  { name: "Ravi T.", action: "rejected", leaveType: "Casual", time: "5h ago" },
  { name: "Meera D.", action: "pending", leaveType: "Paid", time: "6h ago" },
  { name: "Samay R.", action: "approved", leaveType: "Sick", time: "1d ago" },
];

const actionIcon: Record<ActivityAction, React.ReactNode> = {
  approved: <CheckCircle2 className="size-4 text-green-500 shrink-0" />,
  rejected: <XCircle className="size-4 text-red-500 shrink-0" />,
  pending: <Clock className="size-4 text-amber-500 shrink-0" />,
};

const actionLabel: Record<ActivityAction, string> = {
  approved: "Leave approved",
  rejected: "Leave rejected",
  pending: "Awaiting approval",
};

const UpcomingActivitySection = () => {
  return (
    <div className="flex gap-4">
      {/* Upcoming Leaves */}
      <Card className="flex-1">
        <CardHeader className="border-b pb-3 font-semibold">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarClock className="size-4 text-muted-foreground" />
              <span>Upcoming Leaves</span>
            </div>
            <span className="text-xs font-normal text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              Next 7 days
            </span>
          </div>
        </CardHeader>
        <CardContent className="pt-3 space-y-3">
          {upcomingLeaves.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex gap-2.5 items-center">
                <Avatar className="size-8">
                  <AvatarFallback className="text-xs font-medium">
                    {initials(item.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium leading-none">{item.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.dateRange}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground tabular-nums">
                  in {item.daysAway}d
                </span>
                <span
                  className={cn(
                    "text-xs px-2 py-0.5 rounded border font-medium",
                    leaveTypeCls[item.leaveType]
                  )}
                >
                  {item.leaveType}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="flex-1">
        <CardHeader className="border-b pb-3 font-semibold">
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-muted-foreground" />
            <span>Recent Activity</span>
          </div>
        </CardHeader>
        <CardContent className="pt-3 space-y-3">
          {recentActivity.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between gap-3">
              <div className="flex gap-2.5 items-center min-w-0">
                {actionIcon[item.action]}
                <div className="min-w-0">
                  <p className="text-sm font-medium leading-none">{item.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {actionLabel[item.action]}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={cn(
                    "text-xs px-2 py-0.5 rounded border font-medium",
                    leaveTypeCls[item.leaveType]
                  )}
                >
                  {item.leaveType}
                </span>
                <span className="text-xs text-muted-foreground w-10 text-right tabular-nums">
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default UpcomingActivitySection;
