"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center space-y-6 max-w-md mx-auto px-4">
        <div className="flex justify-center">
          <div className="bg-destructive/10 p-4 rounded-full">
            <AlertCircle className="w-12 h-12 text-destructive" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">
            Workspace Not Found
          </h1>
          <p className="text-muted-foreground">
            You don't have access to this workspace. Please verify your
            permissions or contact your administrator.
          </p>
        </div>

        <div className="flex gap-3 justify-center pt-4">
          <Button
            variant="outline"
            onClick={() => router.push("/")}
            className="gap-2"
          >
            <Home className="w-4 h-4" />
            Go Back
          </Button>
          <Button variant="primary" onClick={reset} className="gap-2">
            Try Again
          </Button>
        </div>
      </div>
    </div>
  );
}
