"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeResponseSchema = exports.UserSummarySchema = void 0;
const zod_1 = require("zod");
const workspace_dto_1 = require("./workspace.dto");
exports.UserSummarySchema = zod_1.z.object({
    id: zod_1.z.string(),
    email: zod_1.z.string().email(),
    name: zod_1.z.string().nullable(),
    avatarUrl: zod_1.z.string().nullable(),
    defaultWorkspaceId: zod_1.z.string().nullable(),
    lastProjectId: zod_1.z.string().nullable(),
});
exports.MeResponseSchema = zod_1.z.object({
    user: exports.UserSummarySchema,
    workspaces: zod_1.z.array(workspace_dto_1.WorkspaceSummaryResponseSchema),
    hasCompletedOnboarding: zod_1.z.boolean(),
    activeWorkspaceId: zod_1.z.string().nullable(),
    activeWorkspaceSlug: zod_1.z.string().nullable(),
});
