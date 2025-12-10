import { z } from "zod";
export declare const CompleteOnboardingSchema: z.ZodObject<{
    workspaceName: z.ZodString;
    workspaceSlug: z.ZodOptional<z.ZodString>;
    projectName: z.ZodString;
    projectDescription: z.ZodString;
}, z.core.$strip>;
export type CompleteOnboardingDto = z.infer<typeof CompleteOnboardingSchema>;
