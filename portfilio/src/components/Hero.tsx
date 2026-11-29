import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { personalInfo, socialLinks } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  const github = socialLinks.find((s) => s.name === "GitHub");
  const linkedin = socialLinks.find((s) => s.name === "LinkedIn");

  return (
    <section
      id="home"
      className="border-b border-taupe/45 bg-cream pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left 7 columns: Editorial introduction */}
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown sm:text-sm">
              {personalInfo.positioning}
            </p>

            <h1 className="mt-5 font-serif text-[clamp(2.35rem,5.2vw,4rem)] leading-[1.08] tracking-tight text-espresso">
              Engineering ideas into{" "}
              <span className="underline decoration-champagne decoration-4 underline-offset-8">
                meaningful digital experiences.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-brown sm:text-lg">
              {personalInfo.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-md bg-espresso px-6 py-3 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-espresso-hover"
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#projects"
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-md border border-taupe bg-ivory px-6 py-3 text-sm font-medium text-espresso transition-colors duration-200 hover:bg-champagne/40"
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-taupe/40 pt-6 text-sm text-muted-brown">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-espresso"
                />
                {personalInfo.availability}
              </span>

              <div className="flex items-center gap-4">
                {github ? (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-espresso transition-colors hover:text-muted-brown"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                ) : null}
                {linkedin ? (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-espresso transition-colors hover:text-muted-brown"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>

          {/* Right 5 columns: Refined Editorial Portrait */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 h-full w-full rounded-xl bg-rose-taupe/60 sm:-bottom-4 sm:-left-4"
              />

              <div className="editorial-card relative overflow-hidden rounded-xl p-3">
                <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-lg bg-cream">
                  <Image
                    src="/sanesh-editorial.png"
                    alt="Sanesh Kumar — Full Stack Developer"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between px-1 pt-1 text-xs text-muted-brown">
                  <span className="font-medium text-espresso">
                    {personalInfo.name}
                  </span>
                  <span>{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
