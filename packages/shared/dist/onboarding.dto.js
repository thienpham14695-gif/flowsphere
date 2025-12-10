"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompleteOnboardingSchema = void 0;
const zod_1 = require("zod");
exports.CompleteOnboardingSchema = zod_1.z.object({
    workspaceName: zod_1.z.string().min(1),
    workspaceSlug: zod_1.z.string().min(1).optional(),
    projectName: zod_1.z.string().min(1),
    projectDescription: zod_1.z.string().max(256),
});
