import {
  CheckSquare,
  Grid3X3,
  LayoutList,
  Settings,
  Users,
} from "lucide-react";

export const navMainMenu = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Grid3X3,
    isActive: true,
    roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
  },
  {
    title: "Boards",
    url: "/boards",
    icon: LayoutList,
    roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
    items: [
      {
        title: "My Boards",
        url: "/boards",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
      },
      {
        title: "Shared with me",
        url: "/boards/shared",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
      },
      {
        title: "Archived",
        url: "/boards/archived",
        roles: ["OWNER", "ADMIN", "MEMBER"],
      },
    ],
  },
  {
    title: "Tasks",
    url: "/tasks",
    icon: CheckSquare,
    roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
    items: [
      {
        title: "My Tasks",
        url: "/tasks/my-tasks",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
      },
      {
        title: "Assigned to me",
        url: "/tasks/assigned",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
      },
      {
        title: "Overdue",
        url: "/tasks/overdue",
        roles: ["OWNER", "ADMIN", "MEMBER"],
      },
    ],
  },
  {
    title: "Team",
    url: "/team",
    icon: Users,
    roles: ["OWNER", "ADMIN"],
    items: [
      {
        title: "Members",
        url: "/team/members",
        roles: ["OWNER", "ADMIN"],
      },
      {
        title: "Roles & Permissions",
        url: "/team/permissions",
        roles: ["OWNER"],
      },
    ],
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
    roles: ["OWNER", "ADMIN"],
    items: [
      {
        title: "Workspace",
        url: "/settings/workspace",
        roles: ["OWNER"],
      },
      {
        title: "Preferences",
        url: "/settings/preferences",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
      },
      {
        title: "Integrations",
        url: "/settings/integrations",
        roles: ["OWNER", "ADMIN"],
      },
    ],
  },
];
