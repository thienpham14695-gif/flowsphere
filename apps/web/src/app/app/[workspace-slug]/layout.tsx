import { fetchMe } from "@/lib";
import { AppSidebar } from "@/modules/layout/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { redirect } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { DynamicBreadcrumb } from "@/components/breadcrumb-provider";

const WorkspaceLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ "workspace-slug": string }>;
}) => {
  const { "workspace-slug": workspaceSlug } = await params;
  const me = await fetchMe();

  if (!me) {
    redirect("/auth/sign-in");
  }

  if (!me.hasCompletedOnboarding) {
    redirect("/onboarding");
  }

  const workspace = me.workspaces.find((w) => w.slug === workspaceSlug);
  if (!workspace) {
    throw new Error("Workspace not found");
  }

  return (
    <SidebarProvider>
      <AppSidebar me={me} workspaceSlug={workspaceSlug} />

      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
            <DynamicBreadcrumb workspaceSlug={workspaceSlug} />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 pt-0 md:gap-8 md:p-8 md:pt-6">
          <div className="w-full">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};
export default WorkspaceLayout;
