import type { WorkspaceRole } from "@acme/shared";
import type { LucideIcon } from "lucide-react";
import { Grid3X3, LayoutList, CheckSquare, Users, Settings } from "lucide-react";

export type FeatureKey =
  | "multiTenant"
  | "advancedPermissions"
  | "billing"
  | "integrations"
  | "aiAssistant";

export type NavContext = {
  workspaceSlug: string;
};

type NavItemBase = {
  id: string;
  title: string;
  icon?: LucideIcon;
  href?: (ctx: NavContext) => string;
  roles: WorkspaceRole[];
  featureKey?: FeatureKey;
  badge?: "new" | "beta";
  external?: boolean;
  disabled?: boolean;
  exact?: boolean;
};

export type NavLeafItem = NavItemBase & {
  items?: never;
};

export type NavParentItem = NavItemBase & {
  items: NavLeafItem[];
};

export type NavItem = NavLeafItem | NavParentItem;

export type ResolvedNavItem = Omit<NavLeafItem, "href" | "items"> & {
  href: string;
  items?: ResolvedNavItem[];
};

export const navMainMenu: NavItem[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: Grid3X3,
    roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
    href: ({ workspaceSlug }) => `/app/${workspaceSlug}/dashboard`,
    exact: true,
  },
  {
    id: "boards",
    title: "Boards",
    icon: LayoutList,
    roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
    href: ({ workspaceSlug }) => `/app/${workspaceSlug}/boards`,
    items: [
      {
        id: "boards-my",
        title: "My Boards",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/boards/my-board`,
      },
      {
        id: "boards-shared",
        title: "Shared with me",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/boards/shared`,
      },
      {
        id: "boards-archived",
        title: "Archived",
        roles: ["OWNER", "ADMIN", "MEMBER"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/boards/archived`,
      },
    ],
  },
  {
    id: "tasks",
    title: "Tasks",
    icon: CheckSquare,
    roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
    href: ({ workspaceSlug }) => `/app/${workspaceSlug}/tasks`,
    items: [
      {
        id: "tasks-my",
        title: "My Tasks",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/tasks/my-tasks`,
      },
      {
        id: "tasks-assigned",
        title: "Assigned to me",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/tasks/assigned`,
      },
      {
        id: "tasks-overdue",
        title: "Overdue",
        roles: ["OWNER", "ADMIN", "MEMBER"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/tasks/overdue`,
      },
    ],
  },
  {
    id: "team",
    title: "Team",
    icon: Users,
    roles: ["OWNER", "ADMIN"],
    href: ({ workspaceSlug }) => `/app/${workspaceSlug}/team/members`,
    featureKey: "advancedPermissions",
    items: [
      {
        id: "team-members",
        title: "Members",
        roles: ["OWNER", "ADMIN"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/team/members`,
      },
      {
        id: "team-permissions",
        title: "Roles & Permissions",
        roles: ["OWNER"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/team/permissions`,
      },
    ],
  },
  {
    id: "settings",
    title: "Settings",
    icon: Settings,
    roles: ["OWNER", "ADMIN"],
    href: ({ workspaceSlug }) => `/app/${workspaceSlug}/settings/workspace`,
    items: [
      {
        id: "settings-workspace",
        title: "Workspace",
        roles: ["OWNER"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/settings/workspace`,
      },
      {
        id: "settings-preferences",
        title: "Preferences",
        roles: ["OWNER", "ADMIN", "MEMBER", "VIEWER"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/settings/preferences`,
      },
      {
        id: "settings-integrations",
        title: "Integrations",
        roles: ["OWNER", "ADMIN"],
        href: ({ workspaceSlug }) => `/app/${workspaceSlug}/settings/integrations`,
        featureKey: "integrations",
        badge: "beta",
      },
    ],
  },
];
