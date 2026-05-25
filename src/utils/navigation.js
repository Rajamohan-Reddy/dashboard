import {
  LayoutDashboard,
  CheckSquare,
  StickyNote,
  Sparkles,
  BarChart3,
  Settings,
  CalendarDays,
} from "lucide-react";

export const navigationLinks = [
  {
    id: 1,
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },

  {
    id: 2,
    title: "Tasks",
    icon: CheckSquare,
    path: "/dashboard/tasks",
  },

  {
    id: 3,
    title: "Notes",
    icon: StickyNote,
    path: "/dashboard/notes",
  },

  {
    id: 4,
    title: "AI Helper",
    icon: Sparkles,
    path: "/dashboard/ai-helper",
  },

  {
    id: 5,
    title: "Analytics",
    icon: BarChart3,
    path: "/dashboard/analytics",
  },

  {
    id: 6,
    title: "Calendar",
    icon: CalendarDays,
    path: "/dashboard/calendar",
  },

  {
    id: 7,
    title: "Settings",
    icon: Settings,
    path: "/dashboard/settings",
  },
];