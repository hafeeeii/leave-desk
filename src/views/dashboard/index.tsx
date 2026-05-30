import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { PlusCircle } from "lucide-react";
import FilterSection from "./filter-section";
import KpiSection from "./kpi-section";
import LeaveBalanceSection from "./leave-balance-section";
import LeaveSection from "./leave-section";
import UpcomingActivitySection from "./upcoming-activity-section";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-5">
      {/* Hero banner */}
      <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary/15 via-primary/8 to-transparent px-6 py-5">
        {/* decorative circles */}
        <div className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-primary/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 right-24 size-32 rounded-full bg-primary/8 blur-2xl" />

        <div className="relative flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Leave Desk
            </p>
            <h1 className="mt-1 text-2xl font-semibold">
              {getGreeting()}, Hafis 👋
            </h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {format(new Date(), "EEEE, MMMM d, yyyy")}
            </p>

            {/* live status pills */}
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                <span className="size-1.5 animate-pulse rounded-full bg-green-500" />
                18 present today
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                <span className="size-1.5 rounded-full bg-orange-400" />
                4 on leave
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                <span className="size-1.5 rounded-full bg-violet-400" />
                3 pending approvals
              </span>
            </div>
          </div>

          <Button className="shrink-0 shadow-sm">
            <PlusCircle className="size-4" />
            Apply Leave
          </Button>
        </div>
      </div>

      <FilterSection />
      <KpiSection />
      <LeaveBalanceSection />
      <LeaveSection />
      <UpcomingActivitySection />
    </div>
  );
};

export default Dashboard;
