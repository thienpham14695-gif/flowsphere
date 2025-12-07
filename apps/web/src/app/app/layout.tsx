import { fetchMe } from "@/lib";
import { redirect } from "next/navigation";

const AppLayout = async ({ children }: { children: React.ReactNode }) => {
  const me = await fetchMe();

  if (!me) {
    redirect("/auth/sign-in");
  }

  if (!me.hasCompletedOnboarding) {
    redirect("/onboarding");
  }
  return <>{children}</>;
};

export default AppLayout;
