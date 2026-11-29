"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import type { VerifiedCertificate } from "@/data/certificates";

export function CertificatePreviewGrid({
  certificates,
}: {
  certificates: VerifiedCertificate[];
}) {
  const [selected, setSelected] = useState<VerifiedCertificate | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {certificates.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setSelected(cert)}
            aria-label={`Preview ${cert.title} from ${cert.org}`}
            className="group flex flex-col overflow-hidden rounded-lg border border-taupe/50 bg-cream/40 text-left transition-colors duration-200 hover:bg-champagne/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-taupe/35 bg-ivory">
              <Image
                src={cert.imageUrl}
                alt={`${cert.title} (${cert.category}) issued by ${cert.org} on ${cert.date}`}
                fill
                sizes="(max-width: 640px) 100vw, 240px"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-taupe/60 bg-ivory/95 text-espresso transition-colors group-hover:bg-champagne">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <div className="p-3">
              <span className="text-[11px] font-medium text-muted-brown">
                {cert.category}
              </span>
              <p className="mt-0.5 line-clamp-2 font-serif text-sm leading-snug text-espresso">
                {cert.title}
              </p>
              <p className="mt-1 text-[11px] text-muted-brown">
                {cert.org} · {cert.date}
              </p>
            </div>
          </button>
        ))}
      </div>

      {selected && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} preview`}
              className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/75 p-4 backdrop-blur-xs"
              onClick={() => setSelected(null)}
            >
              <div
                className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-taupe bg-ivory p-5 shadow-2xl sm:p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-4 flex items-start justify-between gap-4 border-b border-taupe/40 pb-3">
                  <div>
                    <span className="inline-block rounded-full bg-champagne px-2.5 py-0.5 text-[11px] font-medium text-espresso">
                      {selected.category}
                    </span>
                    <h4 className="mt-2 font-serif text-xl text-espresso sm:text-2xl">
                      {selected.title}
                    </h4>
                    <p className="text-xs text-muted-brown">
                      {selected.org} · {selected.date}
                      {selected.credentialId
                        ? ` · ID: ${selected.credentialId}`
                        : ""}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-taupe/60 bg-cream/60 text-espresso transition-colors hover:bg-champagne"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-taupe/40 bg-cream/40">
                  <Image
                    src={selected.imageUrl}
                    alt={`${selected.title} issued by ${selected.org}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-contain"
                  />
                </div>

                {selected.verifyUrl ? (
                  <div className="mt-4 flex justify-end">
                    <a
                      href={selected.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-espresso px-4 py-2 text-xs font-medium text-ivory transition-colors hover:bg-espresso-hover"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
