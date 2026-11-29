import { aboutContent, personalInfo } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-taupe/45 bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          label="About"
          title="Reliable engineering backed by clear communication."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="editorial-card rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
                Background
              </p>

              <dl className="mt-5 space-y-5 divide-y divide-taupe/35 text-sm">
                <div className="pt-1">
                  <dt className="text-xs text-muted-brown">Degree</dt>
                  <dd className="mt-1 font-serif text-lg text-espresso">
                    {personalInfo.education}
                  </dd>
                </div>
                <div className="pt-4">
                  <dt className="text-xs text-muted-brown">Institution</dt>
                  <dd className="mt-1 font-medium text-espresso">
                    {personalInfo.college}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div>
                    <dt className="text-xs text-muted-brown">Session</dt>
                    <dd className="mt-1 font-medium text-espresso">
                      {personalInfo.academicSession}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-brown">CGPA</dt>
                    <dd className="mt-1 font-medium text-espresso">
                      {personalInfo.cgpa}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <p className="font-serif text-2xl leading-snug text-espresso sm:text-[1.65rem]">
              {aboutContent.lead}
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-brown">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-taupe/45 pt-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
                Core Capabilities
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {aboutContent.coreCapabilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-lg border border-taupe/45 bg-ivory px-4 py-2.5 text-sm font-medium text-espresso"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-rose-taupe"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Restrained Technical Capabilities Index */}
        <Reveal className="mt-14 border-t border-taupe/45 pt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
              Technologies &amp; Tools
            </h3>
            <span className="text-xs text-muted-brown">
              Frontend, Backend, Cloud &amp; AI
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-taupe/45 bg-ivory p-5"
              >
                <h4 className="font-serif text-lg text-espresso">
                  {group.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-brown">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
