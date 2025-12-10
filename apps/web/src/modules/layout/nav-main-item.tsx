// nav-main-item.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

import {
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import type { ResolvedNavItem } from "@/modules/layout/nav-menu";

interface NavMainItemProps {
  item: ResolvedNavItem;
}

export function NavMainItem({ item }: NavMainItemProps) {
  const pathname = usePathname();
  const hasSubItems = !!item.items && item.items.length > 0;

  const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

  if (!hasSubItems) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton asChild tooltip={item.title} isActive={isActive}>
          <Link href={item.href}>
            {item.icon && <item.icon />}
            <span>{item.title}</span>
            {item.badge && (
              <span className="ml-auto text-[10px] uppercase text-primary">{item.badge}</span>
            )}
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  return (
    <Collapsible asChild defaultOpen={isActive} className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={item.title} isActive={isActive}>
            {item.icon && <item.icon />}
            <span>{item.title}</span>
            <ChevronRight className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.items!.map((subItem) => {
              const subActive =
                pathname === subItem.href || pathname.startsWith(`${subItem.href}/`);

              return (
                <SidebarMenuSubItem key={subItem.id}>
                  <SidebarMenuSubButton asChild isActive={subActive}>
                    <Link href={subItem.href}>
                      <span>{subItem.title}</span>
                      {subItem.badge && (
                        <span className="ml-auto text-[10px] uppercase text-primary">
                          {subItem.badge}
                        </span>
                      )}
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              );
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
