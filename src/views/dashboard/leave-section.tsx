import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  CalendarRange,
  Check,
  ClipboardClock,
  Users,
  X,
} from "lucide-react";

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

const onLeaveToday = [
  { name: "Priya S.", leaveType: "Sick" as LeaveType, dateRange: "Apr 18–20" },
  { name: "Arjun M.", leaveType: "Paid" as LeaveType, dateRange: "Apr 18" },
  { name: "John K.", leaveType: "Casual" as LeaveType, dateRange: "Apr 18" },
  { name: "Samay R.", leaveType: "Sick" as LeaveType, dateRange: "Apr 16–18" },
];

const pendingApprovals = [
  { name: "Meera D.", leaveType: "Paid" as LeaveType, dateRange: "Apr 22–25", reason: "Family trip" },
  { name: "Ravi T.", leaveType: "Sick" as LeaveType, dateRange: "Apr 19", reason: "Medical checkup" },
  { name: "Aisha K.", leaveType: "Casual" as LeaveType, dateRange: "Apr 21", reason: "Personal work" },
];

const LeaveSection = () => {
  return (
    <div className="flex w-full gap-4">
      {/* Who's on leave */}
      <Card className="w-[38%]">
        <CardHeader className="font-semibold border-b pb-3">
          <div className="flex items-center justify-between">
            <div className="flex gap-2 items-center">
              <Users className="size-4 text-muted-foreground" />
              <span>On Leave Today</span>
            </div>
            <span className="text-xs font-normal bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
              {onLeaveToday.length} people
            </span>
          </div>
        </CardHeader>
        <CardContent className="pt-3 space-y-3">
          {onLeaveToday.map((item, idx) => (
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
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded border font-medium",
                  leaveTypeCls[item.leaveType]
                )}
              >
                {item.leaveType}
              </span>
            </div>
          ))}
          <div className="pt-1 flex justify-end border-t">
            <Button variant="ghost" size="sm" className="text-xs h-7 gap-1">
              View Calendar <ArrowRight className="size-3" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pending approvals */}
      <Card className="flex-1">
        <CardHeader className="font-semibold border-b pb-3">
          <div className="flex items-center justify-between">
            <div className="flex gap-2 items-center">
              <ClipboardClock className="size-4 text-muted-foreground" />
              <span>Pending Approvals</span>
            </div>
            <span className="text-xs font-normal bg-amber-50 border border-amber-200 text-amber-700 px-2 py-0.5 rounded-full">
              {pendingApprovals.length} pending
            </span>
          </div>
        </CardHeader>
        <CardContent className="pt-3 space-y-3">
          {pendingApprovals.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between gap-4">
              <div className="flex gap-2.5 items-center min-w-0">
                <Avatar className="size-8 shrink-0">
                  <AvatarFallback className="text-xs font-medium">
                    {initials(item.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-sm font-medium leading-none">{item.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{item.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1">
                  <CalendarRange className="size-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{item.dateRange}</span>
                </div>
                <span
                  className={cn(
                    "text-xs px-2 py-0.5 rounded border font-medium",
                    leaveTypeCls[item.leaveType]
                  )}
                >
                  {item.leaveType}
                </span>
                <div className="flex gap-1">
                  <Button size="icon" className="size-7 rounded-md">
                    <Check className="size-3.5" />
                  </Button>
                  <Button size="icon" variant="destructive" className="size-7 rounded-md">
                    <X className="size-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
          <div className="pt-1 flex justify-end border-t">
            <Button variant="ghost" size="sm" className="text-xs h-7 gap-1">
              View All <ArrowRight className="size-3" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LeaveSection;
