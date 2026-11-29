import { z } from "zod";

export const PROJECT_TYPES = [
  "Business / Educational Website",
  "Full-Stack Web Application",
  "Backend & API Development",
  "AI Integration & Automation",
  "Other Custom Software",
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹15,000 / $200",
  "₹15,000 – ₹40,000 / $200 – $500",
  "₹40,000 – ₹1,00,000 / $500 – $1,200",
  "₹1,00,000+ / $1,200+",
  "Not sure yet — help me scope it",
] as const;

export const TIMELINE_OPTIONS = [
  "Urgent (1–2 weeks)",
  "Standard (1 month)",
  "2–3 months",
  "Flexible",
] as const;

export const MAX_INQUIRY_BODY_BYTES = 16 * 1024; // 16 KB

function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

const emailCheck = z
  .string()
  .email("Please enter a valid email address.")
  .max(160, "Email must be 160 characters or fewer.");

function isValidPhone(value: string): boolean {
  if (!/^[+\d][\d\s().-]{6,19}$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export const inquirySchema = z
  .object({
    name: z
      .string()
      .transform(sanitizeSingleLine)
      .pipe(
        z
          .string()
          .min(2, "Please enter your full name (at least 2 characters).")
          .max(100, "Name must be 100 characters or fewer.")
      ),
    email: z
      .string()
      .optional()
      .default("")
      .transform((v) => sanitizeSingleLine(v).toLowerCase()),
    phone: z
      .string()
      .optional()
      .default("")
      .transform(sanitizeSingleLine),
    company: z
      .string()
      .optional()
      .default("")
      .transform(sanitizeSingleLine)
      .pipe(
        z.string().max(120, "Company name must be 120 characters or fewer.")
      ),
    projectType: z.enum(PROJECT_TYPES, {
      error: "Please select a valid project type.",
    }),
    budget: z
      .union([z.literal(""), z.enum(BUDGET_OPTIONS)])
      .optional()
      .default(""),
    timeline: z
      .union([z.literal(""), z.enum(TIMELINE_OPTIONS)])
      .optional()
      .default(""),
    description: z
      .string()
      .transform(sanitizeMultiline)
      .pipe(
        z
          .string()
          .min(15, "Please describe your project (at least 15 characters).")
          .max(3000, "Project description must be 3,000 characters or fewer.")
      ),
    // Honeypot field: must remain empty for legitimate submissions
    website: z.string().optional().default(""),
  })
  .superRefine((data, ctx) => {
    const hasEmail = data.email.length > 0;
    const hasPhone = data.phone.length > 0;

    if (hasEmail) {
      const parsedEmail = emailCheck.safeParse(data.email);
      if (!parsedEmail.success) {
        ctx.addIssue({
          code: "custom",
          path: ["email"],
          message: parsedEmail.error.issues[0]?.message ?? "Invalid email.",
        });
      }
    }

    if (hasPhone && !isValidPhone(data.phone)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Please enter a valid phone number (7–15 digits).",
      });
    }

    if (!hasEmail && !hasPhone) {
      const msg = "Please provide either an email address or a phone number.";
      ctx.addIssue({ code: "custom", path: ["email"], message: msg });
      ctx.addIssue({ code: "custom", path: ["phone"], message: msg });
    }
  });

export type InquiryInput = z.input<typeof inquirySchema>;
export type ValidatedInquiry = z.output<typeof inquirySchema>;
