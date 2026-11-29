import { NextResponse } from "next/server";
import { Resend } from "resend";
import { MAX_INQUIRY_BODY_BYTES } from "@/lib/inquiry-schema";
import { processInquirySubmission } from "@/lib/inquiry-service";

function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

async function readBodyWithLimit(
  request: Request,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false }> {
  if (!request.body) {
    return { ok: true, text: "" };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        return { ok: false };
      }
      chunks.push(value);
    }
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, text: new TextDecoder().decode(combined) };
}

export async function POST(request: Request) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (
      Number.isFinite(declaredLength) &&
      declaredLength > MAX_INQUIRY_BODY_BYTES
    ) {
      return NextResponse.json(
        {
          ok: false,
          message: "Request payload exceeds the 16 KB size limit.",
        },
        { status: 413 }
      );
    }
  }

  const bodyResult = await readBodyWithLimit(request, MAX_INQUIRY_BODY_BYTES);
  if (!bodyResult.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: "Request payload exceeds the 16 KB size limit.",
      },
      { status: 413 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();

  const result = await processInquirySubmission({
    rawBody: bodyResult.text,
    contentType: request.headers.get("content-type"),
    clientIp: getClientIp(request),
    env: {
      RESEND_API_KEY: apiKey,
      INQUIRY_TO_EMAIL: process.env.INQUIRY_TO_EMAIL,
      INQUIRY_FROM_EMAIL: process.env.INQUIRY_FROM_EMAIL,
    },
    sendEmail: async (payload) => {
      const resend = new Resend(apiKey);
      const response = await resend.emails.send({
        from: payload.from,
        to: [payload.to],
        ...(payload.replyTo ? { replyTo: payload.replyTo } : {}),
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
      });

      if (response.error) {
        return { error: response.error.message };
      }
      return { id: response.data?.id };
    },
  });

  return NextResponse.json(result.body, {
    status: result.status,
    headers: result.headers,
  });
}
