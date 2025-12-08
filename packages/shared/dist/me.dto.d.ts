import { z } from "zod";
export declare const UserSummarySchema: z.ZodObject<{
    id: z.ZodString;
    email: z.ZodString;
    name: z.ZodNullable<z.ZodString>;
    avatarUrl: z.ZodNullable<z.ZodString>;
    defaultWorkspaceId: z.ZodNullable<z.ZodString>;
    lastProjectId: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type UserSummaryDto = z.infer<typeof UserSummarySchema>;
export declare const MeResponseSchema: z.ZodObject<{
    user: z.ZodObject<{
        id: z.ZodString;
        email: z.ZodString;
        name: z.ZodNullable<z.ZodString>;
        avatarUrl: z.ZodNullable<z.ZodString>;
        defaultWorkspaceId: z.ZodNullable<z.ZodString>;
        lastProjectId: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    workspaces: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        slug: z.ZodString;
        role: z.ZodEnum<{
            OWNER: "OWNER";
            ADMIN: "ADMIN";
            MEMBER: "MEMBER";
            VIEWER: "VIEWER";
        }>;
        isDefault: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    hasCompletedOnboarding: z.ZodBoolean;
    activeWorkspaceId: z.ZodNullable<z.ZodString>;
    activeWorkspaceSlug: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type MeResponseDto = z.infer<typeof MeResponseSchema>;
