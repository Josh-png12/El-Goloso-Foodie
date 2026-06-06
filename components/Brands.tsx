"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BRANDS } from "@/lib/constants";

export default function Brands() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="marcas" className="bg-obsidian py-24 lg:py-32 overflow-hidden">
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
              whileHover={{ borderColor: "rgba(204,34,34,0.5)", y: -2 }}
              className="group bg-carbon border border-white/8 rounded-xl p-5 flex items-center justify-center min-h-[80px] transition-all duration-300 cursor-default"
            >
              <span className="text-center text-sm font-nunito font-medium text-cream/50 group-hover:text-cream transition-colors duration-200 leading-tight">
                {brand}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
