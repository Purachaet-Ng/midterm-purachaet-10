import { z } from "zod";

export const registerSchemas = z
  .object({
    username: z
      .string()
      .min(1, "Please enter username")
      .min(3, "Username need at least 3 charactors"),
    password: z
      .string()
      .min(1, "Please enter your password")
      .min(6, "Password need at least 6 charactors"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.confirmPassword === data.password, {
    message: "Password is not match",
    path: ["confirmPassword"],
  });
