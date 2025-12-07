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
import { useSignUp } from "@clerk/nextjs";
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
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "../../components/ui/input-otp";

const signUpSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(255, "Password must be less than 255 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

export const SignUpForm = () => {
  const router = useRouter();
  const { signUp, isLoaded, setActive } = useSignUp();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [oauthLoading, setOAuthLoading] = useState<string | null>(null);
  const [pendingEmail, setPendingEmail] = useState("");

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: SignUpFormValues) => {
    if (!isLoaded) return;

    setEmailLoading(true);

    try {
      await signUp.create({
        firstName: values.firstName,
        lastName: values.lastName,
        emailAddress: values.email,
        password: values.password,
      });

      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });

      setPendingEmail(values.email);
      setIsVerifying(true);
      toast.success("Verification code sent to your email!");
    } catch (error) {
      console.error("Sign up error:", error);

      const err = error as {
        errors?: Array<{ code?: string; message?: string }>;
      };
      const errorCode = err.errors?.[0]?.code;
      const errorMessage = err.errors?.[0]?.message;

      if (errorCode === "form_identifier_exists") {
        toast.error("Email already exists. Please sign in instead.");
      } else if (errorCode === "form_password_pwned") {
        toast.error("This password is too weak. Please choose another.");
      } else {
        toast.error(
          errorMessage || "Failed to create account. Please try again."
        );
      }
    } finally {
      setEmailLoading(false);
    }
  };

  const handleVerifyEmail = async () => {
    if (!isLoaded || !verificationCode) {
      toast.error("Verification code is required!");
      return;
    }

    setEmailLoading(true);

    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code: verificationCode,
      });

      if (completeSignUp.status === "complete") {
        await setActive({
          session: completeSignUp.createdSessionId,
        });
        router.push("/auth/auth-callback");
        toast.success("Account created successfully!");
      } else {
        toast.error("Invalid verification code. Please try again.");
      }
    } catch (error) {
      console.error("Verification error:", error);
      toast.error("Failed to verify email. Please try again.");
    } finally {
      setEmailLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!signUp) return;

    try {
      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });
      toast.success("Verification code resent!");
    } catch (error) {
      console.error("Resend error:", error);
      toast.error("Failed to resend code. Please try again.");
    }
  };

  const handleOAuthSignUp = async (
    strategy: "oauth_google" | "oauth_github" | "oauth_gitlab"
  ) => {
    if (!isLoaded) return;

    setOAuthLoading(strategy);

    try {
      await signUp.authenticateWithRedirect({
        strategy,
        redirectUrl: "/auth/auth-callback",
        redirectUrlComplete: "/auth/auth-callback",
      });
    } catch (error) {
      console.error("OAuth error:", error);
      toast.error("Failed to sign up with provider. Please try again.");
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

  if (isVerifying) {
    return (
      <div className="flex flex-col items-start w-full text-start gap-y-6 py-8 px-0.5">
        <div>
          <h2 className="text-2xl font-semibold">Verify your email</h2>
          <p className="text-sm text-muted-foreground mt-1">
            We sent a verification code to{" "}
            <span className="font-medium">{pendingEmail}</span>
          </p>
        </div>

        <div className="space-y-4 w-full">
          <div>
            <label className="text-sm font-medium">Verification code</label>
            <div className="pt-2">
              <InputOTP
                value={verificationCode}
                onChange={setVerificationCode}
                maxLength={6}
                disabled={emailLoading}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
          </div>

          <Button
            type="button"
            disabled={emailLoading || verificationCode.length !== 6}
            onClick={handleVerifyEmail}
            className="w-full mt-6"
          >
            {emailLoading ? (
              <>
                <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify email"
            )}
          </Button>

          <p className="text-sm text-muted-foreground">
            Didn&apos;t receive the code?{" "}
            <button
              onClick={handleResendCode}
              className="text-primary hover:underline font-medium"
            >
              Resend code
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-y-6 py-8 w-full px-0.5">
      <div>
        <h2 className="text-2xl font-semibold">Create account</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Join FlowSphere and start managing your workflow today.
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First name</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="John"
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
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last name</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Doe"
                      disabled={emailLoading || oauthLoading !== null}
                      className="focus-visible:border-foreground"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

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
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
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

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      {...field}
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      disabled={emailLoading || oauthLoading !== null}
                      className="pr-10 focus-visible:border-foreground"
                    />
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      disabled={emailLoading || oauthLoading !== null}
                      className="absolute top-1 right-1 h-8 w-8"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? (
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
                Creating account...
              </>
            ) : (
              "Create account"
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
            Or sign up with
          </span>
        </div>
      </div>

      <div className="w-full space-y-2">
        <Button
          type="button"
          variant="outline"
          disabled={emailLoading || oauthLoading !== null}
          onClick={() => handleOAuthSignUp("oauth_google")}
          className="w-full"
        >
          {oauthLoading === "oauth_google" ? (
            <>
              <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
              Signing up...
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
          onClick={() => handleOAuthSignUp("oauth_github")}
          className="w-full"
        >
          {oauthLoading === "oauth_github" ? (
            <>
              <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
              Signing up...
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
          onClick={() => handleOAuthSignUp("oauth_gitlab")}
          className="w-full"
        >
          {oauthLoading === "oauth_gitlab" ? (
            <>
              <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
              Signing up...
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
          Already have an account?{" "}
          <Link href="/auth/sign-in" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};
