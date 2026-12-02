import { z } from "zod";

export const leadFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30, "Phone number is too long.")
    .regex(/^[+\d\s().-]+$/, "Phone number contains invalid characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150)
    .optional()
    .or(z.literal("")),
  service_type: z.string().trim().min(2, "Please select a service.").max(100),
  budget_range: z.string().trim().min(2, "Please select a budget range.").max(100),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters."),
  honeypot: z.string().max(200).optional(),
  turnstileToken: z.string().optional(),
  source_page: z.string().max(200).optional(),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;

export function sanitizePlainText(input: string): string {
  return input.replace(/[<>]/g, "").trim();
}
