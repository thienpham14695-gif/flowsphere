"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WORKSPACE_ROLE_ORDER = exports.WorkspaceRoleSchema = void 0;
const zod_1 = require("zod");
exports.WorkspaceRoleSchema = zod_1.z.enum([
    "OWNER",
    "ADMIN",
    "MEMBER",
    "VIEWER",
]);
exports.WORKSPACE_ROLE_ORDER = [
    "VIEWER",
    "MEMBER",
    "ADMIN",
    "OWNER",
];
