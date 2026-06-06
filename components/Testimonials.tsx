"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="testimonios"
      className="bg-carbon py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs text-cream/40 tracking-widest uppercase font-nunito mb-4 block">
            Resultados reales
          </span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-cream mb-4">
            Resultados
          </h2>
          <div className="w-16 h-0.5 bg-ember mx-auto mb-4" />
          <p className="text-cream/50 font-nunito text-sm">
            Mensajes reales de clientes vía WhatsApp
          </p>
        </motion.div>

        {/* Screenshot real de WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-14"
        >
          <div className="relative max-w-sm w-full">
            {/* Glow */}
            <div className="absolute -inset-4 bg-green-500/5 blur-2xl rounded-3xl pointer-events-none" />
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                boxShadow:
                  "0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)",
              }}
            >
              <Image
                src="/assets/testimonios-whatsapp.png"
                alt="Mensajes reales de clientes por WhatsApp"
                width={480}
                height={640}
                className="w-full h-auto"
              />
              {/* Subtle overlay gradient at bottom for continuity */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-carbon to-transparent pointer-events-none" />
            </div>
            {/* "Real" badge */}
            <div className="absolute -top-3 -right-3 bg-[#25D366] text-white text-xs font-nunito font-bold px-3 py-1 rounded-full shadow-lg">
              Real ✓
            </div>
          </div>
        </motion.div>

        {/* Testimony cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="relative bg-obsidian border border-white/8 hover:border-ember/20 rounded-2xl p-8 flex flex-col transition-all duration-300"
            >
              {/* WhatsApp icon bg */}
              <div className="absolute top-6 right-6 opacity-10">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-green-500">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </div>

              <div className="font-display text-6xl text-ember/20 leading-none mb-4 select-none">
                &ldquo;
              </div>

              <blockquote className="flex-grow mb-6">
                <p className="text-cream/75 font-nunito text-base leading-relaxed italic">
                  {t.quote}
                </p>
              </blockquote>

              <div className="space-y-3">
                <div className="w-full h-px bg-white/8" />
                <p className="text-xs text-cream/30 font-nunito">{t.author}</p>
                <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-3 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span className="text-xs font-nunito font-semibold text-gold">
                    {t.result}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
