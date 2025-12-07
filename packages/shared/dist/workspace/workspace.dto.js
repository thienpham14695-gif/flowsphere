"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspaceDtoSchema = exports.WorkspaceSummarySchema = void 0;
const zod_1 = require("zod");
const workspace_enum_1 = require("./workspace.enum");
exports.WorkspaceSummarySchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string(),
    slug: zod_1.z.string(),
    role: workspace_enum_1.WorkspaceRoleSchema,
    isDefault: zod_1.z.boolean().default(false),
});
exports.WorkspaceDtoSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string(),
    slug: zod_1.z.string(),
    createdAt: zod_1.z.string(),
    updatedAt: zod_1.z.string(),
    role: workspace_enum_1.WorkspaceRoleSchema,
    lastVisitedAt: zod_1.z.string().nullable(),
});
