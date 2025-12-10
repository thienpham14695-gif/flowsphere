"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Building2, ArrowRight, LoaderIcon } from "lucide-react";
import { generateSlug } from "@acme/shared";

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
import { Card, CardContent, CardHeader, CardDescription, CardTitle } from "@/components/ui/card";

const workspaceSchema = z.object({
  name: z
    .string()
    .min(1, "Workspace name is required")
    .max(100, "Name must be less than 100 characters"),
  description: z.string().max(500, "Description must be less than 500 characters"),
});

type WorkspaceFormValues = z.infer<typeof workspaceSchema>;

interface WorkspaceFormProps {
  onSubmit: (values: WorkspaceFormValues & { slug: string }) => void;
  onBack: () => void;
}

export const WorkspaceForm = ({ onSubmit, onBack }: WorkspaceFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [slug, setSlug] = useState("");

  const form = useForm<WorkspaceFormValues>({
    resolver: zodResolver(workspaceSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    const subscription = form.watch((values) => {
      if (values.name) {
        setSlug(generateSlug(values.name));
      } else {
        setSlug("");
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const handleSubmit = async (values: WorkspaceFormValues) => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));
      onSubmit({ ...values, slug });
      toast.success("Workspace created! Now set up your first project.");
    } catch {
      toast.error("Failed to create workspace. Please try again.");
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
          A workspace is the top-level container for your teams, projects, and boards. You can
          create multiple workspaces for different organizations or purposes.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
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
                    Choose a name that represents your organization or team
                  </FormDescription>
                  {slug && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Slug: <span className="font-mono text-foreground">{slug}</span>
                    </p>
                  )}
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
              <Button type="submit" disabled={isLoading} className="flex-1" size="lg">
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
  );
};
