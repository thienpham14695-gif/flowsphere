import { fetchMe } from "@/lib";
import { redirect } from "next/navigation";

const AppPage = async () => {
  const me = await fetchMe();

  const slug =
    me?.workspaces.find((w) => w.id === me?.activeWorkspaceId)?.slug ||
    me?.workspaces[0]?.slug;

  if (!slug) {
    redirect("/onboarding");
  }

  redirect(`/app/${slug}/dashboard`);
};
export default AppPage;
