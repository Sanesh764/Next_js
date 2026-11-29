import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { SectionHeader } from "@/components/SectionHeader";
import { GitHubIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";

function ProjectVisual({
  project,
  sizes,
}: {
  project: ProjectItem;
  sizes: string;
}) {
  if (project.image) {
    return (
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-taupe/45 bg-cream">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-[210px] flex-col justify-between rounded-lg border border-taupe/55 bg-cream/60 p-5">
      <div className="flex items-center justify-between text-xs text-muted-brown">
        <span className="inline-flex items-center gap-1.5 font-medium text-espresso">
          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
          Screenshot Placeholder
        </span>
        <span className="font-mono text-[11px]">{project.repoName}</span>
      </div>
      <p className="mt-6 text-xs leading-relaxed text-muted-brown">
        {project.screenshotPlaceholder}
      </p>
    </div>
  );
}

function SchoolSpotlight({ project }: { project: ProjectItem }) {
  return (
    <Reveal>
      <article className="editorial-card overflow-hidden rounded-2xl">
        <div className="border-b border-taupe/40 bg-champagne/35 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-brown">
                <span className="font-mono">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                {project.clientContext ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-espresso">
                      {project.clientContext}
                    </span>
                  </>
                ) : null}
              </div>

              <h3 className="mt-3 font-serif text-3xl text-espresso sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-brown sm:text-base">
                {project.subtitle}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href={`/projects/${project.slug}`}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-espresso px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-espresso-hover"
              >
                <span>Read Case Study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-taupe bg-ivory px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
                >
                  <span>Live Website</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-taupe/70 bg-ivory px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-cream"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="space-y-5 lg:col-span-7">
            <ProjectVisual
              project={project}
              sizes="(max-width: 1024px) 100vw, 660px"
            />

            {project.screenshotSlots && project.screenshotSlots.length > 1 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.screenshotSlots.slice(1).map((slot) => (
                  <div
                    key={slot.filename}
                    className="rounded-lg border border-taupe/45 bg-cream/40 p-2.5"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-taupe/35 bg-ivory">
                      <Image
                        src={slot.filename}
                        alt={`${project.title} — ${slot.label}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 320px"
                        className="object-cover object-top"
                      />
                    </div>
                    <p className="mt-2 text-xs font-medium text-espresso">
                      {slot.label}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <h4 className="text-xs font-medium tracking-wider uppercase text-muted-brown">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-espresso/85">
                  {project.solution}
                </p>
              </div>

              <div className="border-t border-taupe/35 pt-5">
                <h4 className="text-xs font-medium tracking-wider uppercase text-muted-brown">
                  Real-World Usage
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-espresso/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-taupe"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-taupe/35 pt-5">
              <p className="text-xs font-medium tracking-wider uppercase text-muted-brown">
                Technologies
              </p>
              <p className="mt-2 text-sm leading-relaxed text-espresso/85">
                {project.stack.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function AsymmetricFlagshipRow({
  project,
  reversed,
}: {
  project: ProjectItem;
  reversed: boolean;
}) {
  return (
    <Reveal>
      <article className="editorial-card grid grid-cols-1 overflow-hidden rounded-2xl lg:grid-cols-12">
        <div
          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 ${
            reversed ? "lg:order-2" : ""
          }`}
        >
          <ProjectVisual
            project={project}
            sizes="(max-width: 1024px) 100vw, 540px"
          />
        </div>

        <div
          className={`flex flex-col justify-between border-t border-taupe/35 p-6 sm:p-8 lg:col-span-6 lg:border-t-0 ${
            reversed
              ? "lg:order-1 lg:border-r lg:border-taupe/35"
              : "lg:border-l lg:border-taupe/35"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-brown">
              <span className="font-mono">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
            </div>

            <h3 className="mt-3 font-serif text-3xl text-espresso">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-brown sm:text-base">
              {project.subtitle}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-espresso/85">
              {project.solution}
            </p>

            <p className="mt-4 border-t border-taupe/30 pt-4 text-xs leading-relaxed text-muted-brown">
              <span className="font-medium text-espresso">Technologies: </span>
              {project.stack.join(" · ")}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-espresso px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-espresso-hover"
            >
              <span>Case Study</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-taupe bg-ivory px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
              >
                <span>Live App</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-taupe/70 bg-ivory px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-cream"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function PairedFlagshipCard({ project }: { project: ProjectItem }) {
  return (
    <Reveal className="h-full">
      <article className="editorial-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between text-xs text-muted-brown">
            <span className="font-mono">{project.index}</span>
            <span>{project.category}</span>
          </div>

          <h3 className="mt-3 font-serif text-2xl text-espresso sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-brown">
            {project.subtitle}
          </p>

          <div className="mt-5">
            <ProjectVisual
              project={project}
              sizes="(max-width: 1024px) 100vw, 520px"
            />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-espresso/85">
            {project.solution}
          </p>

          <p className="mt-4 border-t border-taupe/30 pt-4 text-xs leading-relaxed text-muted-brown">
            <span className="font-medium text-espresso">Technologies: </span>
            {project.stack.join(" · ")}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-taupe/35 pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-espresso px-4 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-espresso-hover"
          >
            <span>Case Study</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-taupe bg-ivory px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
            >
              <span>Live</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-taupe/70 bg-ivory px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-cream"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const flagship = projects.filter((p) => p.tier === "flagship");
  const secondary = projects.filter((p) => p.tier === "other");

  const [school, amburoute, applyhub, ewaste, interviewCoach] = flagship;

  return (
    <section
      id="projects"
      className="border-b border-taupe/45 bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          label="Featured Work"
          title="Five flagship projects built for real users."
          description="Each project includes a live deployment, source repository, and a detailed case study."
        />

        <div className="space-y-10">
          {school ? <SchoolSpotlight project={school} /> : null}
          {amburoute ? (
            <AsymmetricFlagshipRow project={amburoute} reversed={false} />
          ) : null}
          {applyhub ? (
            <AsymmetricFlagshipRow project={applyhub} reversed={true} />
          ) : null}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {ewaste ? <PairedFlagshipCard project={ewaste} /> : null}
            {interviewCoach ? (
              <PairedFlagshipCard project={interviewCoach} />
            ) : null}
          </div>
        </div>

        {/* Supporting Projects Index */}
        <Reveal className="mt-16">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-taupe/45 pb-3">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
              Additional Systems &amp; Builds
            </h3>
            <span className="text-xs text-muted-brown">
              Backend, CLI &amp; Full-Stack
            </span>
          </div>

          <div className="divide-y divide-taupe/35 overflow-hidden rounded-xl border border-taupe/50 bg-ivory">
            {secondary.map((item) => (
              <div
                key={item.slug}
                className="grid grid-cols-1 items-center gap-3 px-6 py-4 transition-colors hover:bg-cream/35 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <Link
                    href={`/projects/${item.slug}`}
                    className="font-serif text-lg text-espresso transition-colors hover:text-muted-brown"
                  >
                    {item.title}
                  </Link>
                  <p className="text-xs text-muted-brown">{item.category}</p>
                </div>

                <p className="text-sm text-muted-brown md:col-span-5">
                  {item.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm md:col-span-3 md:justify-end">
                  <Link
                    href={`/projects/${item.slug}`}
                    className="font-medium text-espresso underline decoration-taupe underline-offset-4 hover:decoration-espresso"
                  >
                    Details
                  </Link>
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-espresso hover:text-muted-brown"
                    >
                      Live
                    </a>
                  ) : null}
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-muted-brown hover:text-espresso"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
