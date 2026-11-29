import {
  inquirySchema,
  MAX_INQUIRY_BODY_BYTES,
  type ValidatedInquiry,
} from "./inquiry-schema.ts";
import { checkRateLimit } from "./rate-limit.ts";
import {
  buildInquiryEmailHtml,
  buildInquiryEmailText,
} from "./inquiry-email.ts";

export interface EmailPayload {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}

export type SendEmailFn = (
  payload: EmailPayload
) => Promise<{ id?: string; error?: string }>;

export interface InquiryEnv {
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
}

export interface ProcessInquiryResult {
  status: number;
  headers?: Record<string, string>;
  body: {
    ok: boolean;
    message: string;
    messageId?: string;
    fieldErrors?: Record<string, string[]>;
  };
}

export async function processInquirySubmission({
  rawBody,
  contentType,
  clientIp,
  env,
  sendEmail,
  now = Date.now(),
}: {
  rawBody: string;
  contentType: string | null;
  clientIp: string;
  env: InquiryEnv;
  sendEmail: SendEmailFn;
  now?: number;
}): Promise<ProcessInquiryResult> {
  if (!contentType || !contentType.toLowerCase().includes("application/json")) {
    return {
      status: 415,
      body: {
        ok: false,
        message: "Content-Type must be application/json.",
      },
    };
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_INQUIRY_BODY_BYTES) {
    return {
      status: 413,
      body: {
        ok: false,
        message: "Request payload exceeds the 16 KB size limit.",
      },
    };
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return {
      status: 400,
      body: {
        ok: false,
        message: "Invalid JSON payload.",
      },
    };
  }

  // Honeypot check before rate-limit / validation cost: silently accept bots without sending email
  if (
    parsedJson &&
    typeof parsedJson === "object" &&
    "website" in parsedJson &&
    typeof (parsedJson as { website?: unknown }).website === "string" &&
    (parsedJson as { website: string }).website.trim().length > 0
  ) {
    return {
      status: 200,
      body: {
        ok: true,
        message: "Inquiry received.",
      },
    };
  }

  const rate = checkRateLimit(clientIp, now);
  if (!rate.allowed) {
    return {
      status: 429,
      headers: {
        "Retry-After": String(rate.retryAfterSeconds),
      },
      body: {
        ok: false,
        message:
          "Too many inquiry attempts from this address. Please wait a few minutes and try again.",
      },
    };
  }

  const validation = inquirySchema.safeParse(parsedJson);
  if (!validation.success) {
    const flattened = validation.error.flatten();
    return {
      status: 400,
      body: {
        ok: false,
        message: "Please correct the highlighted form fields.",
        fieldErrors: flattened.fieldErrors,
      },
    };
  }

  const inquiry: ValidatedInquiry = validation.data;

  const apiKey = env.RESEND_API_KEY?.trim();
  const toEmail = env.INQUIRY_TO_EMAIL?.trim() || "sanesh7644@gmail.com";
  const fromEmail = env.INQUIRY_FROM_EMAIL?.trim();

  if (!apiKey || !fromEmail) {
    return {
      status: 503,
      body: {
        ok: false,
        message:
          "Email delivery is not configured yet. Please reach out directly via email.",
      },
    };
  }

  const submittedAtIso = new Date(now).toISOString();
  const subject = `Project Inquiry: ${inquiry.projectType} — ${inquiry.name}`;

  try {
    const result = await sendEmail({
      from: fromEmail,
      to: toEmail,
      replyTo: inquiry.email || undefined,
      subject,
      html: buildInquiryEmailHtml(inquiry, submittedAtIso),
      text: buildInquiryEmailText(inquiry, submittedAtIso),
    });

    if (result.error) {
      return {
        status: 502,
        body: {
          ok: false,
          message:
            "Unable to deliver your inquiry right now. Please try again or email directly.",
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        messageId: result.id,
        message:
          "Thank you! Your project inquiry has been sent. I will get back to you shortly.",
      },
    };
  } catch {
    return {
      status: 502,
      body: {
        ok: false,
        message:
          "Unable to deliver your inquiry right now. Please try again or email directly.",
      },
    };
  }
}
