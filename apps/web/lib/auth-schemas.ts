import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .min(1, "L’adresse email est requise.")
  .email("Adresse email invalide.");

const passwordSchema = z
  .string()
  .min(1, "Le mot de passe est requis.")
  .min(8, "Le mot de passe doit contenir au moins 8 caractères.");

/** Nouveau mot de passe : mêmes limites que l'API (bcrypt, 72 octets). */
const newPasswordSchema = passwordSchema
  .max(72, "Le mot de passe ne doit pas dépasser 72 caractères.")
  .refine(
    (value) => new TextEncoder().encode(value).length <= 72,
    "Le mot de passe est trop long.",
  );

export const loginSchema = z.object({
  email: emailSchema,
  motDePasse: passwordSchema,
});

export const registerSchema = z
  .object({
    nom: z
      .string()
      .trim()
      .min(1, "Le nom complet est requis.")
      .min(2, "Le nom complet doit contenir au moins 2 caractères."),
    email: emailSchema,
    motDePasse: newPasswordSchema,
    confirmation: z.string().min(1, "Confirme ton mot de passe."),
    charte: z
      .boolean()
      .refine((value) => value, "Tu dois accepter la charte de contribution."),
  })
  .refine((values) => values.motDePasse === values.confirmation, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmation"],
  });

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z
  .object({
    motDePasse: newPasswordSchema,
    confirmation: z.string().min(1, "Confirme ton mot de passe."),
  })
  .refine((values) => values.motDePasse === values.confirmation, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmation"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
