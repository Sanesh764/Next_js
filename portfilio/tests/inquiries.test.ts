import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import {
  processInquirySubmission,
  type EmailPayload,
} from "../src/lib/inquiry-service.ts";
import { resetRateLimitStore } from "../src/lib/rate-limit.ts";

const validEnv = {
  RESEND_API_KEY: "re_test_mock_key",
  INQUIRY_TO_EMAIL: "sanesh7644@gmail.com",
  INQUIRY_FROM_EMAIL: "Sanesh Portfolio <onboarding@resend.dev>",
};

const basePayload = {
  name: "Rohan Verma",
  company: "Verma Academy",
  projectType: "Business / Educational Website",
  budget: "₹15,000 – ₹40,000 / $200 – $500",
  timeline: "Standard (1 month)",
  description:
    "We need a school website with an administrative noticeboard and gallery CMS.",
  website: "",
};

describe("POST /api/inquiries — processInquirySubmission", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it("Test A (Email only): accepts valid email without phone and sets replyTo", async () => {
    const sentPayloads: EmailPayload[] = [];

    const res = await processInquirySubmission({
      rawBody: JSON.stringify({
        ...basePayload,
        email: "ROHAN@Example.com",
        phone: "",
      }),
      contentType: "application/json",
      clientIp: "203.0.113.10",
      env: validEnv,
      now: Date.UTC(2026, 10, 29, 12, 0, 0),
      sendEmail: async (payload) => {
        sentPayloads.push(payload);
        return { id: "email_123" };
      },
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.equal(res.body.messageId, "email_123");
    assert.equal(sentPayloads.length, 1);
    const sent = sentPayloads[0];
    assert.equal(sent.to, "sanesh7644@gmail.com");
    assert.equal(sent.replyTo, "rohan@example.com");
    assert.match(sent.html, /Rohan Verma/);
    assert.match(sent.text, /2026-11-29T12:00:00\.000Z/);
  });

  it("Test B (Phone only): accepts valid phone without email and highlights phone", async () => {
    const sentPayloads: EmailPayload[] = [];

    const res = await processInquirySubmission({
      rawBody: JSON.stringify({
        ...basePayload,
        email: "",
        phone: "+91 98765 43210",
      }),
      contentType: "application/json",
      clientIp: "203.0.113.11",
      env: validEnv,
      sendEmail: async (payload) => {
        sentPayloads.push(payload);
        return { id: "email_phone_123" };
      },
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.equal(sentPayloads.length, 1);
    const sent = sentPayloads[0];
    assert.equal(sent.replyTo, undefined);
    assert.match(sent.html, /Phone-Only Inquiry/);
    assert.match(sent.html, /\+91 98765 43210/);
  });

  it("Test C (Email and phone): accepts both contact methods", async () => {
    const sentPayloads: EmailPayload[] = [];

    const res = await processInquirySubmission({
      rawBody: JSON.stringify({
        ...basePayload,
        email: "rohan@example.com",
        phone: "+91 98765 43210",
      }),
      contentType: "application/json",
      clientIp: "203.0.113.12",
      env: validEnv,
      sendEmail: async (payload) => {
        sentPayloads.push(payload);
        return { id: "email_both_123" };
      },
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.equal(sentPayloads[0].replyTo, "rohan@example.com");
    assert.match(sentPayloads[0].html, /\+91 98765 43210/);
    assert.match(sentPayloads[0].html, /rohan@example\.com/);
  });

  it("Test D (No contact info): rejects when both email and phone are missing", async () => {
    const res = await processInquirySubmission({
      rawBody: JSON.stringify({
        ...basePayload,
        email: "",
        phone: "",
      }),
      contentType: "application/json",
      clientIp: "203.0.113.13",
      env: validEnv,
      sendEmail: async () => ({ id: "unused" }),
    });

    assert.equal(res.status, 400);
    assert.equal(res.body.ok, false);
    assert.ok(res.body.fieldErrors?.email);
    assert.ok(res.body.fieldErrors?.phone);
  });

  it("Test E (Invalid email): rejects an invalid email address", async () => {
    const res = await processInquirySubmission({
      rawBody: JSON.stringify({
        ...basePayload,
        email: "not-an-email",
        phone: "",
      }),
      contentType: "application/json",
      clientIp: "203.0.113.14",
      env: validEnv,
      sendEmail: async () => ({ id: "unused" }),
    });

    assert.equal(res.status, 400);
    assert.ok(res.body.fieldErrors?.email);
  });

  it("Test F (Resend API failure): returns 502 and does not report false success", async () => {
    const res = await processInquirySubmission({
      rawBody: JSON.stringify({
        ...basePayload,
        email: "rohan@example.com",
      }),
      contentType: "application/json",
      clientIp: "203.0.113.15",
      env: validEnv,
      sendEmail: async () => ({ error: "Domain not verified" }),
    });

    assert.equal(res.status, 502);
    assert.equal(res.body.ok, false);
  });

  it("rejects missing name and description with 400", async () => {
    const res = await processInquirySubmission({
      rawBody: JSON.stringify({
        name: "",
        email: "rohan@example.com",
        projectType: "Business / Educational Website",
        description: "",
      }),
      contentType: "application/json",
      clientIp: "203.0.113.16",
      env: validEnv,
      sendEmail: async () => ({ id: "unused" }),
    });

    assert.equal(res.status, 400);
    assert.ok(res.body.fieldErrors?.name);
    assert.ok(res.body.fieldErrors?.description);
  });

  it("rejects excessively long description (> 3000 chars) and oversized body (> 16 KB)", async () => {
    const longRes = await processInquirySubmission({
      rawBody: JSON.stringify({
        ...basePayload,
        email: "rohan@example.com",
        description: "a".repeat(3001),
      }),
      contentType: "application/json",
      clientIp: "203.0.113.17",
      env: validEnv,
      sendEmail: async () => ({ id: "unused" }),
    });
    assert.equal(longRes.status, 400);
    assert.ok(longRes.body.fieldErrors?.description);

    const bigRes = await processInquirySubmission({
      rawBody: JSON.stringify({
        ...basePayload,
        email: "rohan@example.com",
        description: "x".repeat(17 * 1024),
      }),
      contentType: "application/json",
      clientIp: "203.0.113.18",
      env: validEnv,
      sendEmail: async () => ({ id: "unused" }),
    });
    assert.equal(bigRes.status, 413);
  });

  it("silently absorbs honeypot submissions without calling sendEmail", async () => {
    let called = false;
    const res = await processInquirySubmission({
      rawBody: JSON.stringify({
        ...basePayload,
        email: "rohan@example.com",
        website: "https://spam.example.com",
      }),
      contentType: "application/json",
      clientIp: "203.0.113.19",
      env: validEnv,
      sendEmail: async () => {
        called = true;
        return { id: "should_not_send" };
      },
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.equal(called, false);
  });

  it("enforces rate limit (429) and handles missing RESEND_API_KEY (503)", async () => {
    const now = Date.UTC(2026, 10, 29, 12, 0, 0);

    for (let i = 0; i < 5; i++) {
      const okRes = await processInquirySubmission({
        rawBody: JSON.stringify({ ...basePayload, email: "rohan@example.com" }),
        contentType: "application/json",
        clientIp: "203.0.113.20",
        env: validEnv,
        now: now + i * 1000,
        sendEmail: async () => ({ id: `email_${i}` }),
      });
      assert.equal(okRes.status, 200);
    }

    const blockedRes = await processInquirySubmission({
      rawBody: JSON.stringify({ ...basePayload, email: "rohan@example.com" }),
      contentType: "application/json",
      clientIp: "203.0.113.20",
      env: validEnv,
      now: now + 6000,
      sendEmail: async () => ({ id: "blocked" }),
    });
    assert.equal(blockedRes.status, 429);
    assert.ok(blockedRes.headers?.["Retry-After"]);

    const noKeyRes = await processInquirySubmission({
      rawBody: JSON.stringify({ ...basePayload, email: "rohan@example.com" }),
      contentType: "application/json",
      clientIp: "203.0.113.21",
      env: { INQUIRY_TO_EMAIL: "sanesh7644@gmail.com" },
      sendEmail: async () => ({ id: "unused" }),
    });
    assert.equal(noKeyRes.status, 503);
  });
});
