"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { HERO_STATS, SITE } from "@/lib/constants";

function AnimatedCounter({
  target,
  display,
  duration = 1500,
}: {
  target: number;
  display: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);
  const suffix = display.includes("K") ? "K" : "";

  useEffect(() => {
    if (!inView) return;
    const finalVal = target;
    const step = finalVal / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= finalVal) {
        clearInterval(timer);
        setCount(finalVal);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  const formatted =
    suffix === "K"
      ? (count / 1000).toFixed(count >= target ? 1 : 0) + "K"
      : count.toLocaleString("es-CO");

  return <span ref={ref}>{inView ? formatted : "0"}</span>;
}

const tagline = "¡Que Meke!".split("");

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-obsidian"
    >
      {/* Background radial + decorative rings */}
      <div className="absolute inset-0 bg-radial-dark" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(204,34,34,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Wayuu geometric pattern — rombos costeños */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.07]">
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="wayuu"
              x="0"
              y="0"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              {/* Main diamond */}
              <polygon
                points="24,4 44,24 24,44 4,24"
                fill="none"
                stroke="#CC2222"
                strokeWidth="1"
              />
              {/* Inner diamond */}
              <polygon
                points="24,12 36,24 24,36 12,24"
                fill="none"
                stroke="#CC2222"
                strokeWidth="0.6"
              />
              {/* Center dot */}
              <circle cx="24" cy="24" r="1.5" fill="#CC2222" />
              {/* Corner ticks */}
              <line x1="24" y1="0" x2="24" y2="4" stroke="#CC2222" strokeWidth="0.5" />
              <line x1="24" y1="44" x2="24" y2="48" stroke="#CC2222" strokeWidth="0.5" />
              <line x1="0" y1="24" x2="4" y2="24" stroke="#CC2222" strokeWidth="0.5" />
              <line x1="44" y1="24" x2="48" y2="24" stroke="#CC2222" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#wayuu)" />
        </svg>
        {/* Fade edges so pattern dissolves naturally */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/40 via-transparent to-obsidian/40" />
      </div>

      {/* Decorative rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {[400, 600, 800, 1000].map((size, i) => (
          <div
            key={size}
            className={`absolute rounded-full border border-ember/10 ${i % 2 === 0 ? "ring-pulse" : "ring-pulse-delay"}`}
            style={{
              width: size,
              height: size,
              top: -size / 2,
              left: -size / 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-16 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-ember animate-pulse" />
          <span className="text-sm font-nunito text-cream/70 tracking-widest uppercase">
            Food Blogger · Riohacha, La Guajira
          </span>
        </motion.div>

        {/* Animated tagline — letter stagger */}
        <div className="overflow-hidden mb-4">
          <div className="flex justify-center flex-wrap">
            {tagline.map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`font-display text-[clamp(4rem,14vw,10rem)] leading-none ${
                  char === "M" || char === "e" || char === "k"
                    ? "text-ember"
                    : "text-cream"
                }`}
              >
                {char === " " ? " " : char}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="text-lg sm:text-xl text-cream/60 font-nunito max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          El influencer gastronómico que mueve negocios en La Guajira.
          Contenido auténtico, audiencia local, resultados reales.
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-8 sm:gap-16 mb-12"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl sm:text-5xl text-gradient-gold">
                <AnimatedCounter
                  target={stat.value}
                  display={stat.display}
                  duration={1500}
                />
              </div>
              <div className="text-sm text-cream/50 font-nunito mt-1 tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="#servicios"
            className="inline-flex items-center gap-2 bg-ember hover:bg-ember-dark text-cream font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 ring-glow-ember"
          >
            Ver paquetes
          </a>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-cream/20 hover:border-cream/50 text-cream font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:bg-white/5"
          >
            Contactarme
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-cream/30 tracking-widest uppercase font-nunito">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-cream/20 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
