"use client";

import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { generateBreadcrumbs } from "@/lib/breadcrumb";
import React from "react";

interface BreadcrumbProviderProps {
  workspaceSlug: string;
}

export function DynamicBreadcrumb({ workspaceSlug }: BreadcrumbProviderProps) {
  const pathname = usePathname();
  const breadcrumbs = generateBreadcrumbs(pathname, workspaceSlug);

  if (breadcrumbs.length === 0) {
    return null;
  }

  const shouldHideRoot = breadcrumbs.length > 1;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          const isFirst = index === 0;

          if (shouldHideRoot && isFirst) return null;

          return (
            <React.Fragment key={crumb.label}>
              {index > (shouldHideRoot ? 1 : 0) && <BreadcrumbSeparator />}
              <BreadcrumbItem key={crumb.href}>
                {isLast ? (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
