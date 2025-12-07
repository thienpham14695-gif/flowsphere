import { OnboardingHub } from "modules/onboarding/onboarding-hub";
import { fetchMe } from "lib";
import { redirect } from "next/navigation";

const OnboardingPage = async () => {
  const me = await fetchMe();

  if (!me) {
    redirect("/auth/sign-in");
  }

  if (me.hasCompletedOnboarding) {
    redirect(`/${me.activeWorkspaceSlug ?? ""}/dashboard`);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 dark:from-background dark:to-background/95 flex items-center justify-center p-4 overflow-y-auto">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/5 dark:bg-accent/10 rounded-full blur-3xl opacity-40"></div>
      </div>
      <div className="relative z-10 w-full max-w-2xl my-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold text-foreground">
              Welcome to FlowSphere
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Let&apos;s get you set up with your workspace and projects
          </p>
        </div>
        <OnboardingHub />
      </div>
    </div>
  );
};

export default OnboardingPage;
