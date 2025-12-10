export interface BreadcrumbItem {
  label: string;
  href: string;
}

const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  settings: "Settings",
  workspace: "Workspace",
  members: "Members",
  boards: "Boards",
  tasks: "Tasks",
  projects: "Projects",
};

export function generateBreadcrumbs(
  pathname: string,
  workspaceSlug: string
): BreadcrumbItem[] {
  if (!pathname || pathname === `/app/${workspaceSlug}`) {
    return [];
  }

  const segments = pathname
    .replace(`/app/${workspaceSlug}`, "")
    .split("/")
    .filter(Boolean);

  const breadcrumbs: BreadcrumbItem[] = [];
  let currentPath = `/app/${workspaceSlug}`;

  segments.forEach((segment) => {
    const decodedSegment = decodeURIComponent(segment);
    const label = routeLabels[decodedSegment] || formatSegment(decodedSegment);

    currentPath += `/${segment}`;

    breadcrumbs.push({
      label,
      href: currentPath,
    });
  });

  return breadcrumbs;
}

function formatSegment(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
