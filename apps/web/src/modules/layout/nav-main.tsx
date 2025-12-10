"use client";

import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from "@/components/ui/sidebar";
import type { MeResponseDto } from "@acme/shared";
import { filterMenuByRole } from "@/modules/layout/helpers/menu.helper";
import { navMainMenu } from "@/modules/layout/nav-menu";
import { NavMainItem } from "@/modules/layout/nav-main-item";

interface NavMainProps {
  me: MeResponseDto;
  workspaceSlug: string;
}

export function NavMain({ me, workspaceSlug }: NavMainProps) {
  const activeWorkspace = me.workspaces.find((w) => w.slug === workspaceSlug);
  const userRole = activeWorkspace?.role || "VIEWER";
  const filteredItems = filterMenuByRole(navMainMenu, userRole);

  return (
    <SidebarGroup>
      <SidebarGroupLabel>App</SidebarGroupLabel>
      <SidebarMenu>
        {filteredItems.map((item) => (
          <NavMainItem key={item.title} item={item} workspaceSlug={activeWorkspace?.slug || ""} />
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
