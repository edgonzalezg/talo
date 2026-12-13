import { z } from "zod";

const email = z.email("Enter an email address, such as name@company.com.");
const newPassword = z.string().min(10, "Use at least 10 characters.");

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
  remember: z.boolean(),
});

export const signUpSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email,
  password: newPassword,
});

export const forgotSchema = z.object({ email });

export const resetSchema = z
  .object({ password: newPassword, repeat: z.string() })
  .refine(({ password, repeat }) => password === repeat, {
    path: ["repeat"],
    message: "The two passwords are different.",
  });

export const workspaceSchema = z.object({
  name: z.string().trim().min(2, "Give the workspace a name."),
  address: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use small letters, numbers and dashes."),
});

/** Suggests the address of a workspace from its name. */
export function toAddress(name: string) {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
