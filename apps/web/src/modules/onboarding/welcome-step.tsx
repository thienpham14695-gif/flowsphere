import {
  Building2,
  Briefcase,
  Grid3x3,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface WelcomeStepProps {
  onGetStarted: () => void;
  onSkip: () => void;
}

export const WelcomeStep = ({ onGetStarted, onSkip }: WelcomeStepProps) => {
  return (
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
              onClick={onGetStarted}
              className="flex-1"
              size="lg"
            >
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              onClick={onSkip}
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
  );
};
