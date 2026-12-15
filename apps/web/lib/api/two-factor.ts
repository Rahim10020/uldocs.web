import type {
  AdminTwoFactorDisablePayload,
  AdminTwoFactorSetup,
  AdminTwoFactorStatus,
  AdminTwoFactorVerifyPayload,
  AdminTwoFactorVerifyResponse,
} from "shared";
import { apiFetch } from "./client";
import { endpoints } from "./endpoints";

export function getAdminTwoFactorStatus(): Promise<AdminTwoFactorStatus> {
  return apiFetch<AdminTwoFactorStatus>(endpoints.auth.twoFactorStatus);
}

export function createAdminTwoFactorSetup(): Promise<AdminTwoFactorSetup> {
  return apiFetch<AdminTwoFactorSetup>(endpoints.auth.twoFactorSetup, {
    method: "POST",
  });
}

export function verifyAdminTwoFactorSetup(
  payload: AdminTwoFactorVerifyPayload,
): Promise<AdminTwoFactorVerifyResponse> {
  return apiFetch<AdminTwoFactorVerifyResponse>(
    endpoints.auth.twoFactorVerify,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

export function cancelAdminTwoFactorSetup(): Promise<void> {
  return apiFetch<void>(endpoints.auth.twoFactorSetup, { method: "DELETE" });
}

export function disableAdminTwoFactor(
  payload: AdminTwoFactorDisablePayload,
): Promise<void> {
  return apiFetch<void>(endpoints.auth.twoFactorDisable, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
