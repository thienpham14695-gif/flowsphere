import { z } from "zod";
export declare const WorkspaceSummarySchema: z.ZodObject<{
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
}, z.core.$strip>;
export declare const WorkspaceDtoSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    slug: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    role: z.ZodEnum<{
        OWNER: "OWNER";
        ADMIN: "ADMIN";
        MEMBER: "MEMBER";
        VIEWER: "VIEWER";
    }>;
    lastVisitedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type WorkspaceDto = z.infer<typeof WorkspaceDtoSchema>;
export type WorkspaceSummaryDto = z.infer<typeof WorkspaceSummarySchema>;
