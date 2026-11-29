# Project Inquiry System — Setup & Deployment Guide

This portfolio uses a Next.js App Router Route Handler (`POST /api/inquiries`) with **Zod** validation and **Resend** for email notifications.

---

## 1. Create a Resend Account
1. Go to [https://resend.com](https://resend.com) and sign up or log in.

## 2. Obtain Your API Key
1. In the Resend dashboard, open **API Keys** → **Create API Key**.
2. Choose **Sending access** (scoped to your verified domain) and copy the key (`re_...`).
3. Never commit this key to Git or expose it in `NEXT_PUBLIC_*` variables.

## 3. Verify a Sending Domain
- Resend requires a **verified sending domain** (or an eligible Resend testing sender such as `onboarding@resend.dev` when sending only to your own Resend account email during testing).
- To receive inquiries from any client in production:
  1. Open **Domains** → **Add Domain** in Resend.
  2. Add the DNS records (`TXT`, `MX`, `CNAME` for DKIM/SPF) at your domain registrar.
  3. Wait for status **Verified**, then set `INQUIRY_FROM_EMAIL` to an address on that domain (e.g. `Sanesh Portfolio <inquiries@yourdomain.com>`).

## 4. Configure Local Environment Variables
1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Fill in `.env.local`:
   ```env
   RESEND_API_KEY=re_your_actual_key
   INQUIRY_TO_EMAIL=sanesh7644@gmail.com
   INQUIRY_FROM_EMAIL=Sanesh Portfolio <inquiries@yourdomain.com>
   ```

## 5. Configure Environment Variables in AWS Amplify
1. Open your app in the **AWS Amplify Console**.
2. Go to **Hosting** → **Environment variables** → **Manage variables**.
3. Add `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, and `INQUIRY_FROM_EMAIL` for your production branch.
4. Trigger a redeploy so the Next.js SSR/Route Handler runtime picks up the variables.

## 6. Test the Inquiry Form
1. Run `npm run dev` and open `http://localhost:3000/#contact`.
2. Submit a valid inquiry and confirm you receive the formatted HTML email at `sanesh7644@gmail.com` with `Reply-To` set to the client's email.
3. Run automated backend tests (Resend is mocked):
   ```bash
   npm test
   ```

## 7. Troubleshooting Email Delivery
- **`503 Email delivery is not configured yet`**: `RESEND_API_KEY` or `INQUIRY_FROM_EMAIL` is missing in `.env.local` or Amplify environment variables.
- **`502 Unable to deliver your inquiry`**: Check Resend Logs in the Resend dashboard—common causes are an unverified `INQUIRY_FROM_EMAIL` domain or an invalid/revoked API key.
- **`429 Too many inquiry attempts`**: In-memory rate limit (`5` requests per `15 minutes` per IP) was triggered. Wait for `Retry-After` seconds.
- **Production Rate-Limiting Note**: The built-in rate limiter uses in-memory storage per server instance. For strict distributed rate limiting across serverless/multi-instance deployments, swap `src/lib/rate-limit.ts` with a shared Redis / Upstash Redis store.
