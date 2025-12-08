"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InviteMemberSchema = exports.UpdateWorkspaceSchema = exports.CreateWorkspaceSchema = exports.WorkspaceDetailResponseSchema = exports.WorkspaceSummaryResponseSchema = exports.WORKSPACE_ROLE_ORDER = exports.WorkspaceRoleEnum = void 0;
const zod_1 = require("zod");
exports.WorkspaceRoleEnum = zod_1.z.enum(["OWNER", "ADMIN", "MEMBER", "VIEWER"]);
exports.WORKSPACE_ROLE_ORDER = ["VIEWER", "MEMBER", "ADMIN", "OWNER"];
exports.WorkspaceSummaryResponseSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string(),
    slug: zod_1.z.string(),
    role: exports.WorkspaceRoleEnum,
    isDefault: zod_1.z.boolean().default(false),
});
exports.WorkspaceDetailResponseSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string(),
    slug: zod_1.z.string(),
    role: exports.WorkspaceRoleEnum,
    createdAt: zod_1.z.string(),
    updatedAt: zod_1.z.string(),
});
exports.CreateWorkspaceSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(100),
});
exports.UpdateWorkspaceSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(100).optional(),
});
exports.InviteMemberSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    role: exports.WorkspaceRoleEnum.default("MEMBER"),
});
