"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BRANDS } from "@/lib/constants";

const MARQUEE_TEXT =
  "Asaderos Cali Broaster · Terry's Fast Food · Expo Guajira · Cámara de Comercio de La Guajira · Rio Fest · Maxim · Subway · Storiies Lab · Guillero Tomasado · ";

export default function Brands() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hoveredBrand, setHoveredBrand] = useState<string | null>(null);

  return (
    <section id="marcas" className="bg-obsidian py-24 lg:py-32 overflow-hidden">
      {/* Marquee ticker */}
      <div className="border-y border-white/5 py-3 mb-20 overflow-hidden group">
        <div className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
          {[...Array(3)].map((_, i) => (
            <span
              key={i}
              className="inline-block text-xs font-nunito font-medium tracking-widest text-cream/25 uppercase mr-0"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>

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
            Confianza ganada
          </span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-cream mb-4">
            Marcas que han confiado
          </h2>
          <div className="w-16 h-0.5 bg-ember mx-auto" />
        </motion.div>

        {/* Brand grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {BRANDS.map((brand, i) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              onHoverStart={() => setHoveredBrand(brand)}
              onHoverEnd={() => setHoveredBrand(null)}
              className="relative group"
            >
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-carbon border border-white/8 rounded-xl p-5 flex flex-col items-center justify-center min-h-[90px] gap-2 cursor-default transition-all duration-300 group-hover:border-ember/40 group-hover:bg-[#1a0a0a]"
              >
                {/* Brand number pill */}
                <span className="text-[10px] font-nunito text-cream/20 group-hover:text-ember/60 transition-colors tabular-nums">
                  #{String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-center text-sm font-nunito font-medium text-cream/50 group-hover:text-cream transition-colors duration-200 leading-tight">
                  {brand}
                </span>
              </motion.div>

              {/* Tooltip on hover */}
              {hoveredBrand === brand && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute -top-12 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                >
                  <div className="bg-ember text-cream text-xs font-nunito font-semibold px-3 py-1.5 rounded-full whitespace-nowrap shadow-lg">
                    ✓ Trabajaron con Miguel
                  </div>
                  <div className="w-2 h-2 bg-ember rotate-45 mx-auto -mt-1" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-xs text-cream/25 font-nunito mt-12"
        >
          Negocios de Riohacha y La Guajira que confiaron su publicidad a El Goloso Foodie
        </motion.p>
      </div>
    </section>
  );
}
