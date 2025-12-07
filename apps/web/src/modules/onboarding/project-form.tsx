"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Briefcase,
  ArrowRight,
  ArrowLeft,
  LoaderIcon,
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
  Card,
  CardContent,
  CardHeader,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

const projectSchema = z.object({
  name: z
    .string()
    .min(1, "Project name is required")
    .max(100, "Name must be less than 100 characters"),
  description: z
    .string()
    .max(500, "Description must be less than 500 characters"),
});

type ProjectFormValues = z.infer<typeof projectSchema>;

interface ProjectFormProps {
  workspaceName?: string;
  workspaceSlug?: string;
  onSubmit: (values: ProjectFormValues) => Promise<void>;
  onBack: () => void;
}

export const ProjectForm = ({
  workspaceName,
  workspaceSlug,
  onSubmit,
  onBack,
}: ProjectFormProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const handleSubmit = async (values: ProjectFormValues) => {
    try {
      setIsLoading(true);
      await onSubmit(values);
      toast.success("Project created successfully!");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to create project";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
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
          {workspaceName && (
            <p className="text-sm text-muted-foreground mb-2">
              Workspace:{" "}
              <span className="font-semibold text-foreground">
                {workspaceName}
              </span>
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            Projects help you organize and manage work within your
            workspace. You can have multiple projects and customize each
            one with different boards and workflows.
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <FormField
              control={form.control}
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
              control={form.control}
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



            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                onClick={onBack}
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
  );
};
