import { CheckCircle2 } from "lucide-react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

export const CompleteStep = () => {
  return (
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
  );
};
