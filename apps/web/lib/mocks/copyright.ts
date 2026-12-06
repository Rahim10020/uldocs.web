import type { CopyrightReportPayload } from "shared";
import { ApiError } from "../api/errors";
import { copyrightReportSchema, validateCopyrightProof } from "../copyright";

export type MockCopyrightReport = CopyrightReportPayload & {
  preuveNom: string | null;
};

let copyrightReports: MockCopyrightReport[] = [];

/** Remet à zéro les demandes de retrait (tests). */
export function resetMockCopyrightReports(): void {
  copyrightReports = [];
}

/** Demandes de retrait enregistrées depuis le dernier reset (tests). */
export function getMockCopyrightReports(): MockCopyrightReport[] {
  return [...copyrightReports];
}

export function submitMockCopyrightReport(
  payload: CopyrightReportPayload,
  proof: File | null = null,
): void {
  const result = copyrightReportSchema.safeParse(payload);

  if (!result.success) {
    throw new ApiError(
      result.error.issues[0]?.message ?? "Demande invalide.",
      400,
      "VALIDATION_ERROR",
    );
  }

  if (proof) {
    const proofError = validateCopyrightProof(proof);

    if (proofError) {
      throw new ApiError(proofError, 400, "VALIDATION_ERROR");
    }
  }

  copyrightReports = [
    ...copyrightReports,
    {
      ...result.data,
      certification: true,
      preuveNom: proof?.name ?? null,
    },
  ];
}
