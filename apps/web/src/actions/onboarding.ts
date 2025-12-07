"use server";

import { serverApiFetch } from "@/lib/serverApi";
import {
  MeResponseSchema,
  type CompleteOnboardingDto,
  type MeResponseDto,
} from "@acme/shared";

export async function completeOnboarding(
  data: CompleteOnboardingDto
): Promise<MeResponseDto | null> {
  try {
    const res = await serverApiFetch("/onboarding/complete", {
      method: "POST",
      body: JSON.stringify(data),
    });
    const json = await res.json();
    const me = MeResponseSchema.parse(json);
    return me;
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to complete onboarding"
    );
  }
}
