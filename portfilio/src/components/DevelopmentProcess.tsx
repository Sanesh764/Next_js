import { ArrowRight } from "lucide-react";
import { processSteps } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function DevelopmentProcess() {
  return (
    <section
      id="process"
      className="border-b border-taupe/45 bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          label="Process"
          title="A clear, five-step path from idea to launch."
          description="Every stage is structured so you always know what is being built and when it will be ready."
        />

        <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => (
            <article
              key={step.number}
              className="flex flex-col justify-between rounded-xl border border-taupe/45 bg-cream/45 p-6 transition-colors duration-200 hover:bg-champagne/30"
            >
              <div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-champagne font-mono text-xs font-medium text-espresso">
                  {step.number}
                </span>
                <h3 className="mt-4 font-serif text-xl text-espresso">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-brown">
                  {step.summary}
                </p>
              </div>
            </article>
          ))}
        </Reveal>

        <div className="mt-10 flex justify-end">
          <a
            href="#contact"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-md border border-taupe bg-ivory px-5 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
          >
            <span>Start With Discovery</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
