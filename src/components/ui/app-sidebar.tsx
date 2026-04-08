"use client"

import {
    CalendarDays,
    ClipboardList,
    Command,
    FileText,
    LayoutDashboard,
    Settings,
    Users
} from "lucide-react"
import * as React from "react"

import { NavMain } from "@/components/ui/nav-main"
// import { NavProjects } from "@/components/ui/nav-projects"
// import { NavSecondary } from "@/components/ui/nav-secondary"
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
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: LayoutDashboard,
      isActive: true,
      items: [],
    },
    {
      title: "Employee",
      url: "#",
      icon: Users,
      items: [],
    },
    {
      title: "Leave",
      url: "#",
      icon: ClipboardList,
      items: [
        {
          title: "Apply Leave",
          url: "#",
          icon: FileText,
        },
        {
          title: "Leave Requests",
          url: "#",
          icon: ClipboardList,
        },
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
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Acme Inc</span>
                  <span className="truncate text-xs">Enterprise</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavProjects projects={data.projects} /> */}
        {/* <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
