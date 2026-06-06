"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SERVICES, PAYMENT_NOTE, SITE, Service } from "@/lib/constants";
import ReachCalculator from "@/components/ReachCalculator";

const tierStyles: Record<
  Service["tier"],
  { card: string; badge?: string; button: string }
> = {
  standard: {
    card: "bg-carbon border border-white/8 hover:border-ember/30",
    button: "bg-white/8 hover:bg-ember text-cream border border-white/10 hover:border-ember",
  },
  featured: {
    card: "bg-carbon border border-gold/30 hover:border-gold/60 ring-glow-gold",
    badge: "DESTACADO",
    button: "bg-gold hover:bg-gold-muted text-obsidian",
  },
  special: {
    card: "bg-[#0a1a0a] border border-white/8 hover:border-green-800/50",
    badge: "ESPECIAL",
    button: "bg-white/8 hover:bg-green-900/50 text-cream border border-white/10",
  },
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="servicios" className="bg-obsidian py-24 lg:py-32 overflow-hidden">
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
            Paquetes de publicidad
          </span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-cream mb-4">
            Servicios
          </h2>
          <div className="w-16 h-0.5 bg-ember mx-auto" />
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, i) => {
            const styles = tierStyles[service.tier];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 cursor-default ${styles.card}`}
              >
                {/* Badge */}
                {styles.badge && (
                  <div
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-nunito font-bold tracking-widest ${
                      service.tier === "featured"
                        ? "bg-gold text-obsidian"
                        : "bg-green-900 text-green-300"
                    }`}
                  >
                    {styles.badge}
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-display text-3xl text-cream mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-cream/50 font-nunito">
                    {service.description}
                  </p>
                </div>

                <div
                  className={`font-display text-4xl mb-8 ${
                    service.tier === "featured"
                      ? "text-gradient-gold"
                      : "text-cream"
                  }`}
                >
                  {service.price}
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-xs ${
                          service.tier === "featured"
                            ? "bg-gold/20 text-gold"
                            : "bg-ember/20 text-ember"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="text-sm text-cream/70 font-nunito">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center font-semibold py-3 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 text-sm ${styles.button}`}
                >
                  {service.cta}
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Payment note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-xs text-cream/30 font-nunito mt-10 max-w-lg mx-auto"
        >
          * {PAYMENT_NOTE}
        </motion.p>

        {/* Reach calculator */}
        <ReachCalculator />
      </div>
    </section>
  );
}
