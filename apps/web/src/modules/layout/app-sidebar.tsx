import { NavMain } from "@/modules/layout/nav-main";
import { NavUser } from "@/modules/layout/nav-user";
import { WorkspaceSwitcher } from "@/modules/layout/workspace-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import type { MeResponseDto } from "@acme/shared";
import type { ComponentProps } from "react";

interface AppSidebarProps extends ComponentProps<typeof Sidebar> {
  me: MeResponseDto;
  workspaceSlug: string;
}

export async function AppSidebar({ me, workspaceSlug, ...props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <WorkspaceSwitcher me={me} workspaceSlug={workspaceSlug} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain me={me} workspaceSlug={workspaceSlug} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser me={me} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
