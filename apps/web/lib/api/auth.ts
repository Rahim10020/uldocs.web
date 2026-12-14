import type {
  AvatarUploadResponse,
  ChangePasswordPayload,
  LoginPayload,
  RegisterPayload,
  UpdateProfilePayload,
  Utilisateur,
} from "shared";
import { ApiError, apiFetch } from "./client";
import { endpoints } from "./endpoints";

/** POST /auth/login */
export function login(payload: LoginPayload): Promise<Utilisateur> {
  return apiFetch<Utilisateur>(endpoints.auth.login, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** POST /auth/register */
export function register(payload: RegisterPayload): Promise<Utilisateur> {
  return apiFetch<Utilisateur>(endpoints.auth.register, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** POST /auth/logout */
export function logout(): Promise<void> {
  return apiFetch<void>(endpoints.auth.logout, { method: "POST" });
}

export function changePassword(payload: ChangePasswordPayload): Promise<void> {
  return apiFetch<void>(endpoints.auth.changePassword, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function deleteMyAccount(): Promise<void> {
  return apiFetch<void>(endpoints.users.me, { method: "DELETE" });
}

/** GET /users/me */
export function getMe(): Promise<Utilisateur> {
  return apiFetch<Utilisateur>(endpoints.users.me);
}

/** GET /users/me, avec `null` quand la session est absente. */
export async function getSession(): Promise<Utilisateur | null> {
  try {
    return await getMe();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }

    throw error;
  }
}

/** PATCH /users/me */
export function updateProfile(
  payload: UpdateProfilePayload,
): Promise<Utilisateur> {
  return apiFetch<Utilisateur>(endpoints.users.me, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

/** POST /users/me/avatar (multipart/form-data) */
export function uploadAvatar(file: File): Promise<AvatarUploadResponse> {
  const formData = new FormData();
  formData.append("avatar", file);

  return apiFetch<AvatarUploadResponse>(endpoints.users.avatar, {
    method: "POST",
    body: formData,
  });
}

/** POST /auth/forgot-password */
export function forgotPassword(email: string): Promise<void> {
  return apiFetch<void>(endpoints.auth.forgotPassword, {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

/** POST /auth/reset-password */
export function resetPassword(payload: {
  token: string;
  motDePasse: string;
}): Promise<void> {
  return apiFetch<void>(endpoints.auth.resetPassword, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
