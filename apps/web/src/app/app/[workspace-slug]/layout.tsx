import { AppNavBar, AppSideBar } from "@/modules/layout";
import { fetchMe } from "@/lib";
import { redirect } from "next/navigation";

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
    <div className="flex h-screen bg-background">
      <AppSideBar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <AppNavBar me={me} />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};
export default WorkspaceLayout;
