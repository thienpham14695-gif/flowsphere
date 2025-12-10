"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { serverApiFetch } from "@/lib/server-api";
import type { CreateWorkspaceDto, WorkspaceDetailResponseDto } from "@acme/shared";

export async function createWorkspaceAction(formData: FormData) {
  const name = formData.get("name");
  if (typeof name !== "string" || !name.trim()) {
    throw new Error("Workspace name is required");
  }

  const payload: CreateWorkspaceDto = { name: name.trim() };

  const result = await serverApiFetch<WorkspaceDetailResponseDto>("/workspaces", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (!result.ok) {
    if (result.status === 401 || result.status === 403) return null;
    return null;
  }

  revalidatePath("/app", "layout");

  redirect(`/app/${result.data.slug}/dashboard`);
}

export async function switchWorkspaceAction(slug: string) {
  await serverApiFetch(`/workspaces/${slug}/switch`, {
    method: "POST",
  });

  // invalidate me (activeWorkspaceId change)
  revalidatePath("/app", "layout");

  // Redirect to the workspace dashboard page
  redirect(`/app/${slug}/dashboard`);
}
