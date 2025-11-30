"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  LayoutGrid,
  BarChart3,
  Settings,
  HelpCircle,
  Home,
} from "lucide-react";
import { cn } from "@/utils";

const menuItems = [
  {
    title: "Home",
    icon: Home,
    href: "/dashboard",
  },
  {
    title: "Analytics",
    icon: BarChart3,
    href: "/dashboard/analytics",
  },
  {
    title: "Projects",
    icon: LayoutGrid,
    href: "/dashboard/projects",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/dashboard/settings",
  },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card">
      <div className="flex items-center gap-3 px-6 py-6 border-b border-border">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
          <span className="text-white font-bold text-sm">FS</span>
        </div>
        <h1 className="font-bold text-lg">FlowSphere</h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "primary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 text-base",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent"
                )}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="flex-1 text-left">{item.title}</span>
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-border space-y-2">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-base"
        >
          <HelpCircle className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1 text-left">Help & Support</span>
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
