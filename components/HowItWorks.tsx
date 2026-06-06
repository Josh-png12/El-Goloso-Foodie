"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SITE } from "@/lib/constants";

const STEPS = [
  {
    number: "01",
    title: "Me contactas",
    description: "Por WhatsApp o Instagram. Me cuentas de tu negocio, qué vendes y qué quieres lograr.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    cta: { label: "Escribir ahora", href: SITE.whatsapp },
  },
  {
    number: "02",
    title: "Miguel visita y prueba",
    description: "Voy a tu local, pruebo el producto, grabo el contenido con autenticidad real. Sin libretos falsos.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    cta: null,
  },
  {
    number: "03",
    title: "El contenido sale",
    description: "Reel, Stories y videos en Instagram, TikTok y Facebook. Tu negocio frente a miles de personas en Riohacha.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
      </svg>
    ),
    cta: null,
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-obsidian py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-xs text-cream/40 tracking-widest uppercase font-nunito mb-4 block">
            Simple y transparente
          </span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-cream mb-4">
            Así funciona
          </h2>
          <div className="w-16 h-0.5 bg-ember mx-auto" />
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="absolute top-14 left-0 right-0 hidden lg:block pointer-events-none">
            <div
              className="mx-auto h-px"
              style={{
                width: "66%",
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(204,34,34,0.3) 20%, rgba(204,34,34,0.3) 80%, transparent 100%)",
              }}
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.18, ease: "easeOut" }}
                className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                {/* Number circle */}
                <div className="relative mb-8">
                  <div className="w-28 h-28 rounded-full border border-ember/20 bg-[#1a0505] flex items-center justify-center relative z-10">
                    <span className="font-display text-5xl text-ember leading-none">{step.number}</span>
                  </div>
                  {/* Icon badge */}
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-carbon border border-white/10 flex items-center justify-center text-cream/50">
                    {step.icon}
                  </div>
                  {/* Pulse ring */}
                  {i === 0 && (
                    <div className="absolute inset-0 rounded-full border border-ember/20 scale-110 ring-pulse" />
                  )}
                </div>

                <h3 className="font-display text-3xl text-cream mb-3">{step.title}</h3>
                <p className="text-cream/55 font-nunito text-base leading-relaxed mb-6">
                  {step.description}
                </p>

                {step.cta && (
                  <a
                    href={step.cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-ember hover:text-cream transition-colors group"
                  >
                    {step.cta.label}
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
