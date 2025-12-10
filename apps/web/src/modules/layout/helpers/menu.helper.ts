import { WorkspaceRole, type MeResponseDto } from "@acme/shared";
import { FeatureKey, NavContext, NavItem, ResolvedNavItem } from "@/modules/layout/nav-menu";

type BuildNavMenuParams = {
  menu: NavItem[];
  userRole: WorkspaceRole;
  workspaceSlug: string;
  enabledFeatures?: FeatureKey[];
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

export function buildNavMenu({
  menu,
  userRole,
  workspaceSlug,
  enabledFeatures,
}: BuildNavMenuParams): ResolvedNavItem[] {
  const hasFeature = (item: NavItem): boolean => {
    if (!item.featureKey) return true;
    if (!enabledFeatures) return true;
    return enabledFeatures.includes(item.featureKey);
  };

  const ctx: NavContext = { workspaceSlug };

  const mapItem = (item: NavItem): ResolvedNavItem | null => {
    if (!item.roles.includes(userRole)) return null;
    if (!hasFeature(item)) return null;

    const { items, href, ...rest } = item;

    if (items && items.length > 0) {
      const children = items
        .map(mapItem)
        .filter((child): child is ResolvedNavItem => child !== null);

      if (children.length === 0) return null;

      const resolvedHref = href?.(ctx) ?? children[0]?.href ?? `/${workspaceSlug}`;

      return {
        ...rest,
        href: resolvedHref,
        items: children,
      };
    }

    if (!href) return null;

    return {
      ...rest,
      href: href(ctx),
    };
  };

  return menu.map(mapItem).filter((item): item is ResolvedNavItem => item !== null);
}
