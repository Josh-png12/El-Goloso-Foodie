"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ABOUT, SITE } from "@/lib/constants";

const SocialIcon = ({ platform }: { platform: string }) => {
  const icons: Record<string, React.ReactElement> = {
    Instagram: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    Facebook: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    TikTok: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
    YouTube: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  };
  return icons[platform] || null;
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const socialLinks: Record<string, string> = {
    Instagram: SITE.instagram,
    Facebook: SITE.facebook,
    TikTok: SITE.tiktok,
    YouTube: SITE.youtube,
  };

  return (
    <section id="sobre-mi" className="bg-carbon py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="text-xs text-cream/40 tracking-widest uppercase font-nunito mb-4 block">
              ¿Quién soy?
            </span>
            <h2 className="font-display text-5xl sm:text-6xl text-cream mb-6">
              {ABOUT.name}
            </h2>
            <div className="w-16 h-0.5 bg-ember mb-8" />

            <blockquote className="border-l-2 border-ember pl-6 mb-8">
              <p className="text-cream/70 font-nunito text-lg italic leading-relaxed">
                &ldquo;{ABOUT.quote}&rdquo;
              </p>
            </blockquote>

            <div className="flex flex-wrap gap-2">
              {ABOUT.categories.map((cat) => (
                <span
                  key={cat}
                  className="text-xs font-nunito px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-cream/60 hover:border-ember/40 hover:text-cream transition-colors"
                >
                  {cat}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            <div className="bg-obsidian border border-white/8 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-ember/5 rounded-full blur-3xl" />

              {/* Avatar — real photo */}
              <div className="flex items-center gap-4 mb-8">
                <div
                  className="relative w-16 h-16 rounded-full flex-shrink-0 overflow-hidden ring-2 ring-ember/40"
                  style={{ boxShadow: "0 0 20px rgba(204,34,34,0.35)" }}
                >
                  <Image
                    src="/assets/miguel-bebiendo-que-meke.png"
                    alt="Miguel Ospino — El Goloso Foodie"
                    fill
                    className="object-cover object-top"
                    sizes="64px"
                  />
                </div>
                <div>
                  <div className="font-display text-xl text-cream">{ABOUT.name}</div>
                  <div className="text-sm text-cream/50 font-nunito">{ABOUT.badge}</div>
                </div>
              </div>

              {/* Mini metrics */}
              <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-white/8">
                {[
                  { val: "21.2K", label: "Seguidores" },
                  { val: "248K", label: "Views/mes" },
                  { val: "723", label: "Posts" },
                ].map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="font-display text-2xl text-gradient-gold">{m.val}</div>
                    <div className="text-xs text-cream/40 font-nunito">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Socials */}
              <div className="space-y-3">
                {ABOUT.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={socialLinks[s.platform]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-cream/40 group-hover:text-ember transition-colors">
                        <SocialIcon platform={s.platform} />
                      </span>
                      <span className="text-sm font-nunito text-cream/60 group-hover:text-cream transition-colors">
                        {s.handle}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {s.verified && (
                        <span className="text-xs text-gold font-nunito">✓ Verificado</span>
                      )}
                      <svg
                        className="w-3 h-3 text-cream/20 group-hover:text-cream/60 transition-colors"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
