import { WorkspaceRole, type MeResponseDto } from "@acme/shared";
import { navMainMenu } from "@/modules/layout/nav-menu";

export const filterMenuByRole = (
  menuItems: (typeof navMainMenu)[number][],
  userRole: WorkspaceRole
) => {
  return menuItems
    .filter((item) => item.roles.includes(userRole))
    .map((item) => {
      const { roles: _roles, ...rest } = item;
      return {
        ...rest,
        items: item.items
          ? item.items.filter((subItem) => subItem.roles.includes(userRole))
          : undefined,
      };
    });
};

export const formatWorkspaceData = (me: MeResponseDto) => {
  return me.workspaces.map((workspace) => ({
    name: workspace.name,
    role: workspace.role,
  }));
};

export const formatUserData = (me: MeResponseDto) => {
  return {
    name: me.user.name || "User",
    email: me.user.email,
    avatar: me.user.avatarUrl || "",
  };
};
