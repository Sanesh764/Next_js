"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { serviceOfferings } from "@/data/services";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function ServicesLedger() {
  const [activeId, setActiveId] = useState<string>(serviceOfferings[0].id);

  function handleDiscussService(label: string) {
    window.dispatchEvent(
      new CustomEvent("select-inquiry-service", { detail: label })
    );
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="services"
      className="border-b border-taupe/45 bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          label="Services"
          title="Practical software solutions tailored to your goals."
          description="Select a service below to see who it helps, what is included, and real project proof."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="rounded-xl border border-taupe/50 bg-cream/60 p-6 sm:p-7 lg:sticky lg:top-24">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-muted-brown">
                How I Work With Clients
              </p>
              <h3 className="mt-3 font-serif text-2xl leading-snug text-espresso">
                From school portals to custom AI-enabled web applications.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-brown">
                Every project starts with a clear written scope, milestone
                reviews, and full ownership of your deployed code and data.
              </p>
              <a
                href="#contact"
                className="group mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-espresso px-5 py-3 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-espresso-hover"
              >
                <span>Discuss Your Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          <Reveal className="divide-y divide-taupe/40 rounded-xl border border-taupe/50 bg-ivory lg:col-span-8">
            {serviceOfferings.map((service) => {
              const isOpen = activeId === service.id;
              return (
                <div key={service.id} className="transition-colors">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveId((prev) =>
                        prev === service.id ? "" : service.id
                      )
                    }
                    className={`flex w-full items-start justify-between gap-4 p-6 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso sm:p-7 ${
                      isOpen ? "bg-cream/40" : "hover:bg-cream/25"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-brown">
                        <span className="font-mono">{service.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.audience}</span>
                      </div>

                      <h3 className="mt-2 font-serif text-2xl text-espresso">
                        {service.title}
                      </h3>

                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-brown sm:text-base">
                        {service.summary}
                      </p>
                    </div>

                    <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-taupe/60 bg-ivory text-espresso">
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen ? (
                    <div className="border-t border-taupe/30 px-6 pt-5 pb-7 sm:px-7">
                      <p className="text-sm leading-relaxed text-espresso/90">
                        <span className="font-medium text-espresso">
                          Problem it solves:{" "}
                        </span>
                        {service.problemSolved}
                      </p>

                      <div className="mt-5">
                        <p className="text-xs font-medium tracking-wider uppercase text-muted-brown">
                          What You Receive
                        </p>
                        <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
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
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-taupe/30 pt-4">
                        <Link
                          href={`/projects/${service.proofSlug}`}
                          className="text-sm font-medium text-espresso underline decoration-taupe underline-offset-4 transition-colors hover:decoration-espresso"
                        >
                          See related project: {service.proofTitle}
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            handleDiscussService(service.inquiryLabel)
                          }
                          className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-espresso px-4 py-2.5 text-xs font-medium text-ivory transition-colors duration-200 hover:bg-espresso-hover sm:text-sm"
                        >
                          <span>Discuss This Service</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
