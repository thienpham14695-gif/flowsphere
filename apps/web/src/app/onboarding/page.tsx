"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Building2,
  Briefcase,
  Grid3x3,
  ArrowRight,
  ArrowLeft,
  LoaderIcon,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const workspaceSchema = z.object({
  name: z
    .string()
    .min(1, "Workspace name is required")
    .max(100, "Name must be less than 100 characters"),
  description: z
    .string()
    .max(500, "Description must be less than 500 characters"),
});

const projectSchema = z.object({
  name: z
    .string()
    .min(1, "Project name is required")
    .max(100, "Name must be less than 100 characters"),
  description: z
    .string()
    .max(500, "Description must be less than 500 characters"),
  type: z.enum(["kanban", "agile", "scrum"]),
  visibility: z.enum(["private", "public"]),
});

type WorkspaceFormValues = z.infer<typeof workspaceSchema>;
type ProjectFormValues = z.infer<typeof projectSchema>;

type OnboardingStep = "welcome" | "workspace" | "project" | "complete";

const OnboardingPage = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("welcome");
  const [isLoading, setIsLoading] = useState(false);
  const [workspaceData, setWorkspaceData] =
    useState<WorkspaceFormValues | null>(null);

  const workspaceForm = useForm<WorkspaceFormValues>({
    resolver: zodResolver(workspaceSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const projectForm = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      description: "",
      type: "kanban",
      visibility: "private",
    },
  });

  const handleWorkspaceSubmit = async (values: WorkspaceFormValues) => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));

      setWorkspaceData(values);
      setCurrentStep("project");
      toast.success("Workspace created! Now set up your first project.");
    } catch {
      toast.error("Failed to create workspace. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleProjectSubmit = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));

      setCurrentStep("complete");
      toast.success("Project created successfully!");

      await new Promise((resolve) => setTimeout(resolve, 1500));
      router.push("/dashboard");
    } catch {
      toast.error("Failed to create project. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = () => {
    setCurrentStep("complete");
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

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

        {currentStep === "welcome" && (
          <Card className="border border-border/50 shadow-2xl dark:border-border/30 backdrop-blur-sm overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

            <CardContent className="pt-12 pb-8 px-8">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">
                    Ready to organize your work?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    FlowSphere helps you manage projects with Kanban boards,
                    track progress, and collaborate with your team. Let&apos;s
                    get started by creating your workspace and first project.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/50 dark:bg-muted/20">
                    <Building2 className="w-8 h-8 text-primary mb-2" />
                    <p className="text-sm font-medium text-foreground">
                      Workspaces
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Organize your teams
                    </p>
                  </div>
                  <div className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/50 dark:bg-muted/20">
                    <Briefcase className="w-8 h-8 text-primary mb-2" />
                    <p className="text-sm font-medium text-foreground">
                      Projects
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Group related work
                    </p>
                  </div>
                  <div className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/50 dark:bg-muted/20">
                    <Grid3x3 className="w-8 h-8 text-primary mb-2" />
                    <p className="text-sm font-medium text-foreground">
                      Boards
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Track your tasks
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => setCurrentStep("workspace")}
                    className="flex-1"
                    size="lg"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button
                    onClick={handleSkip}
                    variant="outline"
                    className="flex-1"
                    size="lg"
                  >
                    Skip for now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === "workspace" && (
          <Card className="border border-border/50 shadow-2xl dark:border-border/30 backdrop-blur-sm overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 dark:bg-primary/5 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle>Create Your Workspace</CardTitle>
                  <CardDescription>Step 1 of 2</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <p className="text-sm text-muted-foreground">
                A workspace is the top-level container for your teams, projects,
                and boards. You can create multiple workspaces for different
                organizations or purposes.
              </p>

              <Form {...workspaceForm}>
                <form
                  onSubmit={workspaceForm.handleSubmit(handleWorkspaceSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={workspaceForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Workspace name</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="e.g., Acme Corp, Product Team, Personal"
                            disabled={isLoading}
                            className="focus-visible:border-foreground"
                          />
                        </FormControl>
                        <FormDescription>
                          Choose a name that represents your organization or
                          team
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={workspaceForm.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description (optional)</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <textarea
                              {...field}
                              placeholder="What is this workspace for?"
                              disabled={isLoading}
                              className="flex min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-foreground disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 resize-none"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1"
                      size="lg"
                    >
                      {isLoading ? (
                        <>
                          <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        <>
                          Next
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {currentStep === "project" && (
          <Card className="border border-border/50 shadow-2xl dark:border-border/30 backdrop-blur-sm overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 dark:bg-primary/5 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle>Create Your First Project</CardTitle>
                  <CardDescription>Step 2 of 2</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Workspace:{" "}
                  <span className="font-semibold text-foreground">
                    {workspaceData?.name}
                  </span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Projects help you organize and manage work within your
                  workspace. You can have multiple projects and customize each
                  one with different boards and workflows.
                </p>
              </div>

              <Form {...projectForm}>
                <form
                  onSubmit={projectForm.handleSubmit(handleProjectSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={projectForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project name</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="e.g., Website Redesign, Mobile App, Documentation"
                            disabled={isLoading}
                            className="focus-visible:border-foreground"
                          />
                        </FormControl>
                        <FormDescription>
                          A clear, descriptive name for your project
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={projectForm.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description (optional)</FormLabel>
                        <FormControl>
                          <textarea
                            {...field}
                            placeholder="Describe the purpose and goals of this project"
                            disabled={isLoading}
                            className="flex min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-foreground disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 resize-none"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={projectForm.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Project type</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            disabled={isLoading}
                          >
                            <FormControl>
                              <SelectTrigger className="focus-visible:border-foreground">
                                <SelectValue placeholder="Select a type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="kanban">
                                <span className="flex items-center gap-2">
                                  <Grid3x3 className="w-4 h-4" />
                                  Kanban
                                </span>
                              </SelectItem>
                              <SelectItem value="agile">
                                <span className="flex items-center gap-2">
                                  <Briefcase className="w-4 h-4" />
                                  Agile
                                </span>
                              </SelectItem>
                              <SelectItem value="scrum">
                                <span className="flex items-center gap-2">
                                  <Grid3x3 className="w-4 h-4" />
                                  Scrum
                                </span>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Choose your project management methodology
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={projectForm.control}
                      name="visibility"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Visibility</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            disabled={isLoading}
                          >
                            <FormControl>
                              <SelectTrigger className="focus-visible:border-foreground">
                                <SelectValue placeholder="Select visibility" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="private">
                                <span>Private</span>
                              </SelectItem>
                              <SelectItem value="public">
                                <span>Public</span>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Who can access this project
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="bg-muted/50 dark:bg-muted/20 rounded-lg p-4">
                    <p className="text-xs font-semibold text-foreground/70 uppercase tracking-wider mb-3">
                      Default board columns
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">To Do</Badge>
                      <Badge variant="outline">In Progress</Badge>
                      <Badge variant="outline">In Review</Badge>
                      <Badge variant="outline">Done</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      These columns will be created automatically for your first
                      board
                    </p>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      onClick={() => setCurrentStep("workspace")}
                      disabled={isLoading}
                      variant="outline"
                      className="flex-1"
                      size="lg"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1"
                      size="lg"
                    >
                      {isLoading ? (
                        <>
                          <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        <>
                          Create Project
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {currentStep === "complete" && (
          <Card className="border border-border/50 shadow-2xl dark:border-border/30 backdrop-blur-sm overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

            <CardContent className="pt-12 pb-8 px-8">
              <div className="flex flex-col items-center space-y-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/25 dark:bg-primary/15 rounded-3xl blur-2xl"></div>
                  <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/10 dark:from-primary/15 dark:to-primary/5 flex items-center justify-center border border-primary/30 dark:border-primary/20">
                    <CheckCircle2
                      className="w-10 h-10 text-primary dark:text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                <div className="space-y-3 text-center max-w-sm">
                  <h2 className="text-2xl font-bold text-foreground">
                    You&apos;re all set!
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Your workspace and project have been created successfully.
                    You&apos;re ready to start managing your tasks with
                    FlowSphere.
                  </p>
                </div>

                <div className="text-xs text-muted-foreground">
                  Redirecting to dashboard...
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default OnboardingPage;
