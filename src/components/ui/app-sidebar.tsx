"use client"

import {
  CalendarCheck2,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react"
import * as React from "react"

import { NavMain } from "@/components/ui/nav-main"
import { NavUser } from "@/components/ui/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Hafis K",
    email: "hafis.k@leadrat.com",
    avatar: "",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
      isActive: true,
      items: [],
    },
    {
      title: "Employees",
      url: "#",
      icon: Users,
      items: [],
    },
    {
      title: "Leave",
      url: "#",
      icon: ClipboardList,
      items: [
        { title: "Apply Leave", url: "#" },
        { title: "Leave Requests", url: "#" },
      ],
    },
    {
      title: "Calendar",
      url: "#",
      icon: CalendarDays,
      items: [],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings,
      items: [],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader className="border-b px-3 py-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="cursor-default hover:bg-transparent active:bg-transparent"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <CalendarCheck2 className="size-4" />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Leave Desk</p>
                <p className="text-xs text-muted-foreground">Team Management</p>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>

      <SidebarFooter className="border-t">
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
