"use server";

import { serverApiFetch } from "lib/server-api";
import { MeResponseSchema, type CompleteOnboardingDto, type MeResponseDto } from "@acme/shared";

export async function completeOnboarding(
  data: CompleteOnboardingDto,
): Promise<MeResponseDto | null> {
  try {
    const result = await serverApiFetch("/onboarding/complete", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (!result.ok) {
      if (result.status === 401 || result.status === 403) return null;
      return null;
    }
    const me = MeResponseSchema.parse(result.data);
    return me;
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : "Failed to complete onboarding");
  }
}
