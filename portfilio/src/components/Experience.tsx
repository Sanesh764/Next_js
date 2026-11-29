import { Award } from "lucide-react";
import { experienceEntries } from "@/data/experience";
import { verifiedCertificates } from "@/data/certificates";
import { SectionHeader } from "@/components/SectionHeader";
import { CertificatePreviewGrid } from "@/components/CertificatePreviewGrid";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-taupe/45 bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          label="Experience & Credentials"
          title="Practical experience, education & selected coursework."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 7 cols: Experience & Education */}
          <Reveal className="space-y-5 lg:col-span-7">
            {experienceEntries.map((entry) => (
              <article
                key={entry.id}
                className="rounded-xl border border-taupe/45 bg-cream/40 p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-brown">
                  <span className="font-medium text-espresso">{entry.kind}</span>
                  <span>
                    {entry.location} · {entry.period}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl text-espresso">
                  {entry.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-brown">
                  {entry.organization}
                  {entry.badge ? ` · ${entry.badge}` : ""}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-espresso/85">
                  {entry.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-taupe/30 pt-3">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-espresso/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-taupe"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </Reveal>

          {/* Right 5 cols: Secondary Coursework & Simulations */}
          <Reveal className="lg:col-span-5">
            <aside className="rounded-xl border border-taupe/45 bg-ivory p-6">
              <div className="flex items-center justify-between border-b border-taupe/35 pb-3">
                <h3 className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-espresso">
                  <Award className="h-4 w-4 text-muted-brown" aria-hidden="true" />
                  <span>Coursework &amp; Simulations</span>
                </h3>
                <span className="text-xs text-muted-brown">
                  {verifiedCertificates.length} items
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-muted-brown">
                Selected course completions, job simulations, and competition
                records. Click any card to view the full image.
              </p>

              <CertificatePreviewGrid certificates={verifiedCertificates} />
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
