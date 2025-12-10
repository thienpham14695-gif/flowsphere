"use client";

import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from "@/components/ui/sidebar";
import type { MeResponseDto } from "@acme/shared";
import { buildNavMenu } from "@/modules/layout/helpers/menu.helper";
import { FeatureKey, navMainMenu } from "@/modules/layout/nav-menu";
import { NavMainItem } from "@/modules/layout/nav-main-item";

interface NavMainProps {
  me: MeResponseDto;
  workspaceSlug: string;
  enabledFeatures?: FeatureKey[];
}

export function NavMain({ me, workspaceSlug, enabledFeatures = [] }: NavMainProps) {
  const activeWorkspace = me.workspaces.find((w) => w.slug === workspaceSlug);
  const userRole = activeWorkspace?.role || "VIEWER";

  const items = buildNavMenu({
    menu: navMainMenu,
    userRole,
    workspaceSlug,
    enabledFeatures,
  });

  return (
    <SidebarGroup>
      <SidebarGroupLabel>App</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <NavMainItem key={item.id} item={item} />
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
