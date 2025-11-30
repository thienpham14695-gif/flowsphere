"use client";

import { useClerk } from "@clerk/nextjs";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AlertCircle, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const AuthCallbackPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loaded, handleRedirectCallback } = useClerk();

  const [error, setError] = useState<null | string>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try {
        const redirectUrl = searchParams.get("redirect_url") ?? "/onboarding";
        await handleRedirectCallback({
          redirectUrl,
        });

        router.push(redirectUrl);
        setDone(true);
      } catch (err) {
        console.error(err);
        setError("OAUTH_CALLBACK_FAILED");
      }
    })();
  }, [loaded, handleRedirectCallback, router, searchParams]);

  if (!loaded || (!error && !done)) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-background via-background to-background/95 dark:from-background dark:to-background/95">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-accent/5 dark:bg-accent/10 rounded-full blur-3xl opacity-40"></div>
        </div>

        <Card className="w-full max-w-md mx-4 border border-border/50 shadow-2xl dark:border-border/30 backdrop-blur-sm relative z-10 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

          <CardContent className="pt-12 pb-8 px-8">
            <div className="flex flex-col items-center space-y-8">
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 border-4 border-primary/15 dark:border-primary/10 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-transparent border-t-primary dark:border-t-primary rounded-full animate-spin"></div>
                <div
                  className="absolute inset-3 border-2 border-transparent border-r-primary/40 dark:border-r-primary/30 rounded-full animate-spin"
                  style={{
                    animationDirection: "reverse",
                    animationDuration: "2s",
                  }}
                ></div>
              </div>

              <div className="text-center space-y-2.5">
                <p className="text-base font-semibold text-foreground">
                  Verifying your account
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                  Setting up your profile and connecting to FlowSphere
                </p>
              </div>

              <div className="text-xs text-muted-foreground/50">
                This may take a few seconds
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-background via-background to-background/95 dark:from-background dark:to-background/95 p-4 overflow-y-auto">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-destructive/5 dark:bg-destructive/8 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-secondary/5 dark:bg-secondary/8 rounded-full blur-3xl opacity-30"></div>
        </div>

        <Card className="w-full max-w-md border border-border/50 shadow-2xl dark:border-border/30 backdrop-blur-sm relative z-10 overflow-hidden my-8">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-destructive/20 to-transparent"></div>

          <CardContent className="pt-12 pb-8 px-8">
            <div className="flex flex-col items-center space-y-8">
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-destructive/25 dark:bg-destructive/15 rounded-3xl blur-2xl"></div>
                  <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-destructive/20 to-destructive/10 dark:from-destructive/15 dark:to-destructive/5 flex items-center justify-center border border-destructive/30 dark:border-destructive/20">
                    <AlertCircle
                      className="w-10 h-10 text-destructive dark:text-destructive"
                      strokeWidth={1.3}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-center max-w-sm">
                <h2 className="text-2xl font-bold text-foreground">
                  Login Unsuccessful
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  We were unable to verify your account with the social login
                  provider.
                </p>
              </div>

              <div className="w-full bg-muted/50 dark:bg-muted/20 rounded-lg p-4 space-y-2.5">
                <p className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">
                  Common issues:
                </p>
                <ul className="text-xs text-muted-foreground space-y-1.5">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block w-1 h-1 rounded-full bg-muted-foreground/40 flex-shrink-0"></span>
                    <span>Account was denied by the provider</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block w-1 h-1 rounded-full bg-muted-foreground/40 flex-shrink-0"></span>
                    <span>Connection was interrupted or timed out</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block w-1 h-1 rounded-full bg-muted-foreground/40 flex-shrink-0"></span>
                    <span>Email verification failed</span>
                  </li>
                </ul>
              </div>

              <div className="w-full space-y-3 pt-4">
                <Button
                  onClick={() => router.push("/auth/sign-in")}
                  className="w-full group"
                  size="lg"
                >
                  <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                  Back to Sign In
                </Button>
                <Button
                  onClick={() => router.push("/")}
                  variant="outline"
                  className="w-full group"
                  size="lg"
                >
                  <Home className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Go to Home
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
};

export default AuthCallbackPage;
