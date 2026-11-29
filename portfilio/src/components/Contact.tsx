"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { personalInfo, socialLinks } from "@/data/profile";
import {
  BUDGET_OPTIONS,
  inquirySchema,
  PROJECT_TYPES,
  TIMELINE_OPTIONS,
} from "@/lib/inquiry-schema";

interface InquiryApiResponse {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail) {
        setProjectType(custom.detail);
      }
    };
    window.addEventListener("select-inquiry-service", handler);
    return () => window.removeEventListener("select-inquiry-service", handler);
  }, []);

  async function submitInquiry() {
    if (isSubmitting) return;

    setSuccessMessage(null);
    setErrorMessage(null);
    setFieldErrors({});

    const payload = {
      name,
      email,
      phone,
      company,
      projectType,
      budget,
      timeline,
      description,
      website,
    };

    // Client-side validation matching server Zod schema
    const localValidation = inquirySchema.safeParse(payload);
    if (!localValidation.success) {
      setFieldErrors(localValidation.error.flatten().fieldErrors);
      setErrorMessage("Please check the highlighted fields below.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as InquiryApiResponse;

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.message || "Unable to send your inquiry. Please try again."
        );
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setSuccessMessage(data.message);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setBudget("");
      setTimeline("");
      setDescription("");
      setWebsite("");
    } catch {
      setErrorMessage(
        "Network error while sending your inquiry. Please check your connection and retry."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void submitInquiry();
  }

  return (
    <section
      id="contact"
      className="border-b border-taupe/30 bg-espresso py-16 text-cream sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-b border-cream/20 pb-8">
          <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase text-champagne">
            <span className="font-mono text-[11px]">06</span>
            <span aria-hidden="true" className="h-px w-5 bg-champagne/60" />
            <span>Contact</span>
          </div>
          <h2 className="max-w-2xl font-serif text-3xl leading-[1.15] text-ivory sm:text-4xl lg:text-5xl">
            Have a project in mind?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base">
            Share your requirements below to discuss scope, timeline, and a
            practical solution for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 5 cols: Direct contact & profiles */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-cream/20 bg-espresso-hover/40 p-6 sm:p-7">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-champagne">
                Direct Email
              </p>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Prefer writing directly? Send an email anytime and I will reply
                with next steps.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-champagne px-5 py-3 text-sm font-medium text-espresso transition-colors hover:bg-cream"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{personalInfo.email}</span>
                </a>
                <p className="flex items-center gap-2 pt-1 text-xs text-cream/75">
                  <MapPin className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
                  <span>{personalInfo.location}</span>
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-cream/20 bg-espresso-hover/40 p-6 sm:p-7">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-champagne">
                Profiles
              </p>
              <ul className="mt-4 divide-y divide-cream/15 border-t border-b border-cream/15">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3.5 transition-colors hover:text-champagne"
                    >
                      <div>
                        <p className="font-serif text-lg text-ivory group-hover:text-champagne">
                          {link.name}
                        </p>
                        <p className="text-xs text-cream/70">{link.handle}</p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-cream/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-champagne"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 7 cols: Soft Ivory Inquiry Form */}
          <div className="rounded-2xl border border-taupe/50 bg-ivory p-6 text-espresso shadow-xl sm:p-8 lg:col-span-7">
            <div className="mb-6 border-b border-taupe/35 pb-4">
              <h3 className="font-serif text-2xl text-espresso">
                Project Inquiry
              </h3>
              <p className="mt-1 text-xs text-muted-brown">
                Provide either an email address or a phone number so I can reach
                you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Honeypot field hidden from human users */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="inquiry-website">Website</label>
                <input
                  id="inquiry-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-espresso"
                  >
                    Full Name *
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 min-h-[48px] w-full rounded-md border border-taupe/70 bg-cream/30 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted-brown/70 transition-colors focus:border-espresso focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-champagne"
                  />
                  {fieldErrors.name?.[0] ? (
                    <p className="mt-1 text-xs text-red-700">
                      {fieldErrors.name[0]}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-company"
                    className="block text-xs font-medium text-espresso"
                  >
                    Company / Business Name
                  </label>
                  <input
                    id="inquiry-company"
                    name="company"
                    type="text"
                    maxLength={120}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="mt-1.5 min-h-[48px] w-full rounded-md border border-taupe/70 bg-cream/30 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted-brown/70 transition-colors focus:border-espresso focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-champagne"
                  />
                  {fieldErrors.company?.[0] ? (
                    <p className="mt-1 text-xs text-red-700">
                      {fieldErrors.company[0]}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-espresso"
                  >
                    Email Address <span className="text-muted-brown">(Email or Phone)</span>
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 min-h-[48px] w-full rounded-md border border-taupe/70 bg-cream/30 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted-brown/70 transition-colors focus:border-espresso focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-champagne"
                  />
                  {fieldErrors.email?.[0] ? (
                    <p className="mt-1 text-xs text-red-700">
                      {fieldErrors.email[0]}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-medium text-espresso"
                  >
                    Phone Number <span className="text-muted-brown">(Optional)</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    name="phone"
                    type="tel"
                    maxLength={20}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 min-h-[48px] w-full rounded-md border border-taupe/70 bg-cream/30 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted-brown/70 transition-colors focus:border-espresso focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-champagne"
                  />
                  {fieldErrors.phone?.[0] ? (
                    <p className="mt-1 text-xs text-red-700">
                      {fieldErrors.phone[0]}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-type"
                  className="block text-xs font-medium text-espresso"
                >
                  Project Type *
                </label>
                <select
                  id="inquiry-type"
                  name="projectType"
                  required
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-1.5 h-[48px] w-full rounded-md border border-taupe/70 bg-cream/30 px-3.5 py-2.5 text-sm text-espresso transition-colors focus:border-espresso focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-champagne"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {fieldErrors.projectType?.[0] ? (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors.projectType[0]}
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-budget"
                    className="block text-xs font-medium text-espresso"
                  >
                    Estimated Budget <span className="text-muted-brown">(Optional)</span>
                  </label>
                  <select
                    id="inquiry-budget"
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="mt-1.5 h-[48px] w-full rounded-md border border-taupe/70 bg-cream/30 px-3.5 py-2.5 text-sm text-espresso transition-colors focus:border-espresso focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-champagne"
                  >
                    <option value="">Select budget (optional)</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-timeline"
                    className="block text-xs font-medium text-espresso"
                  >
                    Expected Timeline <span className="text-muted-brown">(Optional)</span>
                  </label>
                  <select
                    id="inquiry-timeline"
                    name="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="mt-1.5 h-[48px] w-full rounded-md border border-taupe/70 bg-cream/30 px-3.5 py-2.5 text-sm text-espresso transition-colors focus:border-espresso focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-champagne"
                  >
                    <option value="">Select timeline (optional)</option>
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-description"
                  className="block text-xs font-medium text-espresso"
                >
                  Project Description *
                </label>
                <textarea
                  id="inquiry-description"
                  name="description"
                  rows={4}
                  required
                  maxLength={3000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Briefly describe what you need built, who will use it, and any helpful references..."
                  className="mt-1.5 w-full rounded-md border border-taupe/70 bg-cream/30 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted-brown/70 transition-colors focus:border-espresso focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-champagne"
                />
                {fieldErrors.description?.[0] ? (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors.description[0]}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-espresso px-6 py-3.5 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-espresso-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Send Project Inquiry</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>

              {successMessage ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-lg border border-taupe/60 bg-champagne/40 p-4 text-sm text-espresso"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-espresso"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium">{successMessage}</p>
                    <p className="mt-1 text-xs text-muted-brown">
                      You can also reach me at{" "}
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="font-medium text-espresso underline"
                      >
                        {personalInfo.email}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              ) : null}

              {errorMessage ? (
                <div
                  role="alert"
                  className="flex flex-col gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                      aria-hidden="true"
                    />
                    <p className="font-medium">{errorMessage}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => void submitInquiry()}
                      disabled={isSubmitting}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-taupe bg-ivory px-3.5 py-2 text-xs font-medium text-espresso hover:bg-cream"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Retry Submission</span>
                    </button>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-xs font-medium text-espresso underline"
                    >
                      Email directly instead
                    </a>
                  </div>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
