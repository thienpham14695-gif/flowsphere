"use client";

import { useState } from "react";
import { ChevronsUpDown, GalleryVerticalEnd } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import type { MeResponseDto } from "@acme/shared";
import { Button } from "components/ui/button";

interface Workspace {
  name: string;
  icon: React.ElementType;
  role: string;
}

interface WorkspaceSwitcherProps {
  me: MeResponseDto;
  workspaceSlug: string;
}

export function WorkspaceSwitcher({ me, workspaceSlug }: WorkspaceSwitcherProps) {
  const workspaces: Workspace[] = me.workspaces.map((workspace) => ({
    name: workspace.name,
    icon: GalleryVerticalEnd,
    role: workspace.role,
  }));

  const activeWorkspaceData = me.workspaces.find((w) => w.slug === workspaceSlug);
  const initialActiveWorkspace =
    workspaces.find((w) => w.name === activeWorkspaceData?.name) || workspaces[0];

  const [activeWorkspace, setActiveWorkspace] = useState(initialActiveWorkspace);
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                <activeWorkspace.icon className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{activeWorkspace.name}</span>
                <span className="truncate text-xs">{activeWorkspace.role}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Workspaces
            </DropdownMenuLabel>
            {workspaces.map((workspace) => (
              <DropdownMenuItem
                key={workspace.name}
                onClick={() => setActiveWorkspace(workspace)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center rounded-md border">
                  <workspace.icon className="size-3.5 shrink-0" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{workspace.name}</div>
                  <div className="text-xs text-muted-foreground">{workspace.role}</div>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
