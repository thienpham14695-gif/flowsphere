import { z } from "zod";
export declare const WorkspaceRoleEnum: z.ZodEnum<{
    OWNER: "OWNER";
    ADMIN: "ADMIN";
    MEMBER: "MEMBER";
    VIEWER: "VIEWER";
}>;
export type WorkspaceRole = z.infer<typeof WorkspaceRoleEnum>;
export declare const WORKSPACE_ROLE_ORDER: WorkspaceRole[];
export declare const WorkspaceSummaryResponseSchema: z.ZodObject<{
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
export type WorkspaceSummaryResponseDto = z.infer<typeof WorkspaceSummaryResponseSchema>;
export declare const WorkspaceDetailResponseSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    slug: z.ZodString;
    role: z.ZodEnum<{
        OWNER: "OWNER";
        ADMIN: "ADMIN";
        MEMBER: "MEMBER";
        VIEWER: "VIEWER";
    }>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strip>;
export type WorkspaceDetailResponseDto = z.infer<typeof WorkspaceDetailResponseSchema>;
export declare const CreateWorkspaceSchema: z.ZodObject<{
    name: z.ZodString;
}, z.core.$strip>;
export type CreateWorkspaceDto = z.infer<typeof CreateWorkspaceSchema>;
export declare const UpdateWorkspaceSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type UpdateWorkspaceDto = z.infer<typeof UpdateWorkspaceSchema>;
export declare const InviteMemberSchema: z.ZodObject<{
    email: z.ZodString;
    role: z.ZodDefault<z.ZodEnum<{
        OWNER: "OWNER";
        ADMIN: "ADMIN";
        MEMBER: "MEMBER";
        VIEWER: "VIEWER";
    }>>;
}, z.core.$strip>;
export type InviteMemberDto = z.infer<typeof InviteMemberSchema>;
