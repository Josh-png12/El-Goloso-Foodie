"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { SITE } from "@/lib/constants";

const PACKAGES = [
  {
    id: "stories",
    label: "Historias",
    price: "$300.000 COP",
    reach: 12700,
    reachLabel: "~12,700",
    note: "59.7% de seguidores activos en Instagram",
    color: "border-white/20 hover:border-cream/40",
    activeColor: "border-cream/60 bg-white/5",
  },
  {
    id: "reel",
    label: "Reel (Video)",
    price: "$600.000 COP",
    reach: 248000,
    reachLabel: "~248,000",
    note: "Alcance total mensual en todas las plataformas",
    color: "border-gold/20 hover:border-gold/50",
    activeColor: "border-gold/60 bg-gold/5",
  },
] as const;

type PackageId = (typeof PACKAGES)[number]["id"];

function useCountUp(target: number, trigger: boolean, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    setCount(0);
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [target, trigger, duration]);

  return count;
}

export default function ReachCalculator() {
  const [selected, setSelected] = useState<PackageId>("reel");
  const [animating, setAnimating] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const pkg = PACKAGES.find((p) => p.id === selected)!;
  const count = useCountUp(pkg.reach, inView || animating, 1400);

  const formatted =
    count >= 1000
      ? count >= 100000
        ? `${(count / 1000).toFixed(0)}K`
        : `${(count / 1000).toFixed(1)}K`
      : count.toLocaleString("es-CO");

  const handleSelect = (id: PackageId) => {
    setSelected(id);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 100);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="mt-16 bg-carbon border border-white/8 rounded-2xl p-8 lg:p-10 max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <span className="text-xs text-cream/40 tracking-widest uppercase font-nunito block mb-2">
          Calculadora de impacto
        </span>
        <h3 className="font-display text-3xl sm:text-4xl text-cream">
          ¿Cuántas personas verán tu negocio?
        </h3>
      </div>

      {/* Package selector */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        {PACKAGES.map((p) => (
          <button
            key={p.id}
            onClick={() => handleSelect(p.id)}
            className={`relative border rounded-xl p-4 text-left transition-all duration-200 ${
              selected === p.id ? p.activeColor : p.color + " bg-transparent"
            }`}
          >
            <div className="font-display text-xl text-cream mb-1">{p.label}</div>
            <div
              className={`text-xs font-nunito ${
                selected === p.id && p.id === "reel" ? "text-gold" : "text-cream/40"
              }`}
            >
              {p.price}
            </div>
            {selected === p.id && (
              <motion.div
                layoutId="selector"
                className={`absolute top-2 right-2 w-2 h-2 rounded-full ${
                  p.id === "reel" ? "bg-gold" : "bg-cream"
                }`}
              />
            )}
          </button>
        ))}
      </div>

      {/* Result display */}
      <div className="bg-obsidian rounded-xl p-6 text-center mb-6 border border-white/5">
        <p className="text-sm text-cream/40 font-nunito mb-2">
          Personas estimadas que verán tu negocio
        </p>
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className={`font-display text-7xl sm:text-8xl leading-none mb-2 ${
              selected === "reel" ? "text-gradient-gold" : "text-cream"
            }`}
          >
            {formatted}
          </motion.div>
        </AnimatePresence>
        <p className="text-xs text-cream/35 font-nunito">{pkg.note}</p>
      </div>

      {/* Price context */}
      <div className="flex items-center justify-between rounded-xl bg-ember/8 border border-ember/15 px-5 py-4 mb-6">
        <div>
          <p className="text-xs text-cream/40 font-nunito mb-0.5">Inversión total</p>
          <p className="font-display text-2xl text-cream">{pkg.price}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-cream/40 font-nunito mb-0.5">Costo por persona</p>
          <p className="font-display text-2xl text-ember">
            {selected === "reel" ? "~$2,4" : "~$23,6"}
          </p>
          <p className="text-[10px] text-cream/30 font-nunito">COP / persona</p>
        </div>
      </div>

      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full text-center bg-ember hover:bg-ember-dark text-cream font-semibold py-3.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 text-sm"
      >
        Contratar {pkg.label} — {pkg.price}
      </a>
    </motion.div>
  );
}
