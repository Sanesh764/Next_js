import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ImageIcon,
  Layers,
  Server,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GitHubIcon } from "@/components/BrandIcons";

function publicAssetExists(assetPath: string): boolean {
  const relative = assetPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", relative));
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.subtitle,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;

  if (!project) {
    notFound();
  }

  const nextProject = projects[(currentIndex + 1) % projects.length];
  const slots = project.screenshotSlots ?? [];

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-cream py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-taupe/70 bg-ivory px-4 py-2 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <header className="editorial-card mt-8 rounded-2xl p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-brown">
              <span className="font-mono">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="rounded-full bg-champagne/60 px-2.5 py-0.5 font-medium text-espresso">
                {project.status}
              </span>
              {project.clientContext ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-espresso">
                    {project.clientContext}
                  </span>
                </>
              ) : null}
            </div>

            <h1 className="mt-4 font-serif text-3xl tracking-tight text-espresso sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-brown sm:text-lg">
              {project.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-taupe/35 pt-6">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-espresso px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-espresso-hover"
                >
                  <span>Open Live Website</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : null}

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-taupe bg-ivory px-5 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>
            </div>
          </header>

          {/* Screenshot Gallery */}
          {slots.length > 0 ? (
            <section
              className={`mt-8 grid grid-cols-1 gap-4 ${
                slots.length === 1 ? "md:grid-cols-1" : "md:grid-cols-3"
              }`}
            >
              {slots.map((slot) => {
                const exists = publicAssetExists(slot.filename);
                return (
                  <div
                    key={slot.filename}
                    className="editorial-card rounded-xl p-3"
                  >
                    {exists ? (
                      <>
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-taupe/35 bg-cream">
                          <Image
                            src={slot.filename}
                            alt={`${project.title} — ${slot.label}`}
                            fill
                            sizes={
                              slots.length === 1
                                ? "(max-width: 1024px) 100vw, 960px"
                                : "(max-width: 768px) 100vw, 320px"
                            }
                            className="object-cover object-top"
                          />
                        </div>
                        <p className="mt-2.5 text-xs font-medium text-espresso">
                          {slot.label}
                        </p>
                      </>
                    ) : (
                      <div className="flex aspect-[16/10] flex-col justify-between rounded-lg border border-taupe/45 bg-cream/60 p-4">
                        <span className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-espresso">
                          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          Screenshot Pending
                        </span>
                        <p className="text-xs text-muted-brown">{slot.label}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          ) : (
            <div className="mt-8 flex min-h-[140px] flex-col justify-between rounded-xl border border-taupe/50 bg-ivory p-6">
              <div className="flex items-center justify-between text-xs text-muted-brown">
                <span className="inline-flex items-center gap-2 font-medium text-espresso">
                  <ImageIcon className="h-4 w-4" aria-hidden="true" />
                  Project Overview
                </span>
                <span className="font-mono text-[11px]">{project.repoName}</span>
              </div>
              <p className="mt-4 text-sm text-muted-brown">
                {project.screenshotPlaceholder}
              </p>
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <section className="editorial-card rounded-2xl p-6 sm:p-8">
                <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
                  Problem Being Addressed
                </h2>
                <p className="mt-3 text-base leading-relaxed text-espresso/90">
                  {project.problem}
                </p>

                <h2 className="mt-7 text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
                  Intended Users
                </h2>
                <p className="mt-3 text-base leading-relaxed text-espresso/90">
                  {project.intendedUsers}
                </p>

                <h2 className="mt-7 text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
                  Solution &amp; My Implementation
                </h2>
                <p className="mt-3 text-base leading-relaxed text-espresso/90">
                  {project.solution}
                </p>
                <p className="mt-3 border-l-2 border-rose-taupe pl-4 text-sm leading-relaxed text-muted-brown">
                  {project.personalImplementation}
                </p>
              </section>

              <section className="rounded-2xl border border-taupe/45 bg-espresso p-6 text-cream sm:p-8">
                <h2 className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-champagne">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Architecture</span>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-cream/85">
                  {project.architecture}
                </p>

                <h3 className="mt-7 text-xs font-medium tracking-[0.14em] uppercase text-champagne">
                  Important Engineering Decisions
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.decisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-cream/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
                      />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="editorial-card rounded-2xl p-6 sm:p-8">
                <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
                  Challenges &amp; Verified Outcomes
                </h2>
                <p className="mt-3 text-base leading-relaxed text-espresso/90">
                  {project.challenges}
                </p>

                <ul className="mt-5 space-y-2 border-t border-taupe/35 pt-4">
                  {project.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm font-medium text-espresso"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-taupe"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="editorial-card rounded-2xl p-6">
                <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
                  Main Features
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-espresso/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-taupe"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="editorial-card rounded-2xl p-6">
                <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
                  Technology Stack
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-taupe/50 bg-cream/60 px-2.5 py-1 text-xs font-medium text-espresso"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-taupe/35 pt-4">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-espresso">
                    <Server className="h-3.5 w-3.5 text-muted-brown" aria-hidden="true" />
                    <span>Deployment</span>
                  </p>
                  <p className="mt-1.5 text-xs text-muted-brown">
                    {project.deployment}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-espresso p-6 text-cream">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-champagne">
                  Have a similar project?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-cream/85">
                  Share your requirements and let&apos;s discuss a tailored
                  solution.
                </p>
                <Link
                  href="/#contact"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-champagne px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-cream"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Next Project Navigation */}
          <div className="mt-14 border-t border-taupe/45 pt-8">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-taupe/50 bg-ivory p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
                  Next Project
                </p>
                <h2 className="mt-1 font-serif text-2xl text-espresso">
                  {nextProject.title}
                </h2>
                <p className="mt-1 text-sm text-muted-brown">
                  {nextProject.category}
                </p>
              </div>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-espresso px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-espresso-hover"
              >
                <span>View Case Study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
