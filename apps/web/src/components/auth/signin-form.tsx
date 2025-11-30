"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useSignIn } from "@clerk/nextjs";
import {
  Eye,
  EyeOff,
  Github,
  GitlabIcon,
  LoaderIcon,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const signInSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(255, "Password must be less than 255 characters"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

const SignInForm = () => {
  const router = useRouter();
  const { signIn, isLoaded, setActive } = useSignIn();
  const [showPassword, setShowPassword] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [oauthLoading, setOAuthLoading] = useState<string | null>(null);

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: SignInFormValues) => {
    if (!isLoaded) return;

    setEmailLoading(true);

    try {
      const result = await signIn.create({
        identifier: values.email,
        password: values.password,
      });
      if (result.status === "complete") {
        await setActive({
          session: result.createdSessionId,
        });
        router.push("/auth/auth-callback");
        toast.success("Signed in successfully!");
      } else {
        console.log("Sign in result:", result);
        toast.error("Sign in process incomplete. Please try again.");
      }
    } catch (error) {
      console.error("Sign in error:", error);

      const err = error as {
        errors?: Array<{ code?: string; message?: string }>;
      };
      const errorCode = err.errors?.[0]?.code;
      const errorMessage = err.errors?.[0]?.message;

      if (errorCode === "form_identifier_not_found") {
        toast.error("Email not found. Please sign up first.");
      } else if (errorCode === "form_password_incorrect") {
        toast.error("Incorrect password. Please try again.");
      } else if (errorCode === "account_not_active") {
        toast.error("Account not active. Please verify your email.");
      } else {
        toast.error(errorMessage || "Failed to sign in. Please try again.");
      }
    } finally {
      setEmailLoading(false);
    }
  };

  const handleOAuthSignIn = async (
    strategy: "oauth_google" | "oauth_github" | "oauth_gitlab"
  ) => {
    if (!isLoaded) return;

    setOAuthLoading(strategy);

    try {
      await signIn.authenticateWithRedirect({
        strategy,
        redirectUrl: "/auth/auth-callback",
        redirectUrlComplete: "/auth/auth-callback",
      });
    } catch (error) {
      console.error("OAuth error:", error);
      toast.error("Failed to sign in with provider. Please try again.");
      setOAuthLoading(null);
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center w-full py-8">
        <LoaderIcon className="w-5 h-5 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-y-6 py-8 w-full px-0.5">
      <div>
        <h2 className="text-2xl font-semibold">Sign in to FlowSphere</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back! Please sign in to your account.
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-4"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="name@example.com"
                    disabled={emailLoading || oauthLoading !== null}
                    className="focus-visible:border-foreground"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel>Password</FormLabel>
                  <Link
                    href="/auth/forgot-password"
                    className="text-xs text-primary hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <FormControl>
                  <div className="relative">
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      disabled={emailLoading || oauthLoading !== null}
                      className="pr-10 focus-visible:border-foreground"
                    />
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      disabled={emailLoading || oauthLoading !== null}
                      className="absolute top-1 right-1 h-8 w-8"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={emailLoading || oauthLoading !== null || !isLoaded}
            className="w-full mt-6"
          >
            {emailLoading ? (
              <>
                <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign in with email"
            )}
          </Button>
        </form>
      </Form>

      <div className="relative w-full">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>

      <div className="w-full space-y-2">
        <Button
          type="button"
          variant="outline"
          disabled={emailLoading || oauthLoading !== null}
          onClick={() => handleOAuthSignIn("oauth_google")}
          className="w-full"
        >
          {oauthLoading === "oauth_google" ? (
            <>
              <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <Mail className="w-4 h-4 mr-2" />
              Gmail
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={emailLoading || oauthLoading !== null}
          onClick={() => handleOAuthSignIn("oauth_github")}
          className="w-full"
        >
          {oauthLoading === "oauth_github" ? (
            <>
              <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={emailLoading || oauthLoading !== null}
          onClick={() => handleOAuthSignIn("oauth_gitlab")}
          className="w-full"
        >
          {oauthLoading === "oauth_gitlab" ? (
            <>
              <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <GitlabIcon className="w-4 h-4 mr-2" />
              GitLab
            </>
          )}
        </Button>
      </div>

      <div className="flex items-start w-full">
        <p className="text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/auth/sign-up" className="text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignInForm;
