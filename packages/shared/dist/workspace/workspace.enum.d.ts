import { z } from "zod";
export declare const WorkspaceRoleSchema: z.ZodEnum<{
    OWNER: "OWNER";
    ADMIN: "ADMIN";
    MEMBER: "MEMBER";
    VIEWER: "VIEWER";
}>;
export type WorkspaceRole = z.infer<typeof WorkspaceRoleSchema>;
export declare const WORKSPACE_ROLE_ORDER: WorkspaceRole[];
