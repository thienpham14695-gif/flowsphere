"use client";

import { Suspense, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { LoaderIcon } from "lucide-react";
import { toast } from "sonner";
import { completeOnboarding } from "@/actions/onboarding";

const WelcomeStep = dynamic(
  () => import("./welcome-step").then((mod) => ({ default: mod.WelcomeStep })),
  { ssr: false }
);
const WorkspaceForm = dynamic(
  () =>
    import("./workspace-form").then((mod) => ({ default: mod.WorkspaceForm })),
  { ssr: false }
);
const ProjectForm = dynamic(
  () => import("./project-form").then((mod) => ({ default: mod.ProjectForm })),
  { ssr: false }
);
const CompleteStep = dynamic(
  () =>
    import("./complete-step").then((mod) => ({ default: mod.CompleteStep })),
  { ssr: false }
);

type OnboardingStep = "welcome" | "workspace" | "project" | "complete";

interface WorkspaceFormValues {
  name: string;
  description: string;
}

interface ProjectFormValues {
  name: string;
  description: string;
}

const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

export const OnboardingHub = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("welcome");
  const [workspaceData, setWorkspaceData] =
    useState<WorkspaceFormValues | null>(null);

  const handleWorkspaceSubmit = (values: WorkspaceFormValues) => {
    setWorkspaceData(values);
    setCurrentStep("project");
  };

  const handleProjectSubmit = async (values: ProjectFormValues) => {
    if (!workspaceData) {
      toast.error("Workspace data not found");
      return;
    }

    try {
      const workspaceSlug = generateSlug(workspaceData.name);
      const res = await completeOnboarding({
        workspaceName: workspaceData.name,
        workspaceSlug,
        projectName: values.name,
        projectDescription: values.description,
      });
      setCurrentStep("complete");
      router.push(`/${res?.activeWorkspaceSlug || ""}/dashboard`);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to complete onboarding";
      toast.error(message);
      throw error;
    }
  };

  const handleSkip = () => {
    setCurrentStep("complete");
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <>
      {currentStep === "welcome" && (
        <Suspense
          fallback={<LoaderIcon className="w-4 h-4 mr-2 animate-spin" />}
        >
          <WelcomeStep
            onGetStarted={() => setCurrentStep("workspace")}
            onSkip={handleSkip}
          />
        </Suspense>
      )}

      {currentStep === "workspace" && (
        <Suspense
          fallback={<LoaderIcon className="w-4 h-4 mr-2 animate-spin" />}
        >
          <WorkspaceForm
            onSubmit={handleWorkspaceSubmit}
            onBack={() => setCurrentStep("welcome")}
          />
        </Suspense>
      )}

      {currentStep === "project" && (
        <Suspense
          fallback={<LoaderIcon className="w-4 h-4 mr-2 animate-spin" />}
        >
          <ProjectForm
            workspaceName={workspaceData?.name}
            workspaceSlug={
              workspaceData?.name ? generateSlug(workspaceData.name) : undefined
            }
            onSubmit={handleProjectSubmit}
            onBack={() => setCurrentStep("workspace")}
          />
        </Suspense>
      )}

      {currentStep === "complete" && <CompleteStep />}
    </>
  );
};
